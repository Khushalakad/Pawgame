const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const GameTable = require('../models/GameTable');
const SpinHistory = require('../models/SpinHistory');
const LedgerTransaction = require('../models/LedgerTransaction');
const WithdrawalRequest = require('../models/WithdrawalRequest');
const DepositRequest = require('../models/DepositRequest');
const PlatformState = require('../models/PlatformState');
const { protect, requireAdmin } = require('../middleware/auth');
const { getEffectiveFeasibility, getTodayDayName, normalizeDateList, normalizePhone, splitBetForOwnerAndPool } = require('../utils/slotEngine');
const { dispatchSmsOtp, getConfiguredSmsProvider, setRuntimeOtpGateway } = require('../utils/smsService');

const router = express.Router();

router.use(protect, requireAdmin);

// GET /api/admin/overview
router.get('/overview', async (req, res) => {
  try {
    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const [users, gameTables, recentSpins, ledger, withdrawals, depositRequests] = await Promise.all([
      User.find({ role: 'Gamer' }).sort({ createdAt: -1 }),
      GameTable.find().sort({ tableCode: 1 }),
      SpinHistory.find().sort({ createdAt: -1 }).limit(100),
      LedgerTransaction.find().sort({ createdAt: -1 }).limit(150),
      WithdrawalRequest.find().sort({ createdAt: -1 }).limit(100),
      DepositRequest.find().sort({ createdAt: -1 }).limit(100)
    ]);

    return res.json({
      success: true,
      users: users.map((u) => u.toSafeObject()),
      gameTables,
      recentSpins,
      ledger,
      withdrawals,
      depositRequests,
      platformState: {
        ownerVault: platform.ownerVault,
        revolvingPool: platform.revolvingPool,
        freeSpinsQuantity: platform.freeSpinsQuantity,
        dailySchedule: platform.dailySchedule,
        noWinDates: normalizeDateList(platform.noWinDates),
        depositQr: platform.depositQr || {
          imageDataUrl: '',
          upiId: '365slots@upi',
          note: 'Scan QR & pay via any UPI app, then submit payment reference for manual Admin credit.',
          updatedAt: null
        },
        otpGateway: {
          ...(platform.otpGateway || { activeProvider: 'auto' }),
          effectiveProvider: getConfiguredSmsProvider(platform.otpGateway)
        },
        dailyFeasibility: getEffectiveFeasibility(platform),
        adminMetrics: platform.adminMetrics
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/users
router.post('/users', async (req, res) => {
  try {
    const { gamerTag, email, points = 10000, avatar = '🐾', password = 'PawUser123!' } = req.body;
    if (!gamerTag || !email) {
      return res.status(400).json({ success: false, message: 'GamerTag and email are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const startPts = Math.max(0, Number(points) || 0);
    const user = await User.create({
      gamerTag: gamerTag.trim(),
      email: normalizedEmail,
      passwordHash,
      avatar,
      points: startPts,
      initialDeposit: startPts,
      role: 'Gamer',
      kycStatus: 'Verified',
      lastActive: 'Just Added'
    });

    return res.status(201).json({
      success: true,
      message: `Created player ${user.gamerTag} with ${startPts.toLocaleString()} points.`,
      user: user.toSafeObject()
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/users/:id/points
router.patch('/users/:id/points', async (req, res) => {
  try {
    const delta = Number(req.body.delta) || 0;
    const reason = req.body.reason || 'Admin Adjustment';
    if (delta === 0) {
      return res.status(400).json({ success: false, message: 'Delta must be non-zero.' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Player not found.' });
    }

    user.points = Math.max(0, user.points + delta);
    await user.save();

    const tx = await LedgerTransaction.create({
      txId: `tx_${Date.now()}_admin`,
      userId: user._id,
      playerName: user.gamerTag,
      type: delta > 0 ? 'ADMIN_CREDIT' : 'ADMIN_DEBIT',
      amount: Math.abs(delta),
      balanceAfter: user.points,
      ref: reason,
      timestamp: new Date().toLocaleTimeString()
    });

    return res.json({
      success: true,
      message: `${delta > 0 ? 'Added' : 'Deducted'} ${Math.abs(delta).toLocaleString()} points ${delta > 0 ? 'to' : 'from'} ${user.gamerTag}.`,
      user: user.toSafeObject(),
      transaction: tx
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/users/:id/status
router.patch('/users/:id/status', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Player not found.' });

    user.status = user.status === 'Active' ? 'Blocked' : 'Active';
    await user.save();
    return res.json({ success: true, user: user.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/users/:id/kyc
router.patch('/users/:id/kyc', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Player not found.' });

    user.kycStatus = user.kycStatus === 'Verified' ? 'Pending' : 'Verified';
    await user.save();
    return res.json({ success: true, user: user.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/tables/:id/status
router.patch('/tables/:id/status', async (req, res) => {
  try {
    const table = await GameTable.findOne({ tableId: req.params.id });
    if (!table) return res.status(404).json({ success: false, message: 'Game table not found.' });

    table.status = table.status === 'Active' ? 'Paused' : 'Active';
    await table.save();
    return res.json({ success: true, table });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/settings/deposit-qr (Upload / update Admin Payment QR Code image & UPI details)
router.patch('/settings/deposit-qr', async (req, res) => {
  try {
    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const { imageDataUrl, upiId, note } = req.body || {};
    if (typeof imageDataUrl === 'string' && imageDataUrl.trim() !== '') {
      if (!imageDataUrl.startsWith('data:image/')) {
        return res.status(400).json({ success: false, message: 'Invalid image format. Please upload a valid QR image.' });
      }
    }

    const prev = platform.depositQr || {};
    platform.depositQr = {
      imageDataUrl: typeof imageDataUrl === 'string' ? imageDataUrl : (prev.imageDataUrl || ''),
      upiId: typeof upiId === 'string' ? upiId.trim() : (prev.upiId || '365slots@upi'),
      note: typeof note === 'string' ? note.trim() : (prev.note || ''),
      updatedAt: new Date().toLocaleString()
    };

    await platform.save();
    return res.json({
      success: true,
      message: 'Payment QR Code settings updated.',
      depositQr: platform.depositQr
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/deposits/:requestId/credit (Verify QR Deposit & Manually Credit Points)
router.post('/deposits/:requestId/credit', async (req, res) => {
  try {
    const depReq = await DepositRequest.findOne({ requestId: req.params.requestId });
    if (!depReq) {
      return res.status(404).json({ success: false, message: 'Deposit request not found.' });
    }
    if (depReq.status !== 'PENDING_ADMIN_CREDIT') {
      return res.status(400).json({ success: false, message: `Deposit request is already ${depReq.status}.` });
    }

    const creditNum = Number(req.body?.amount);
    const creditedAmount = !isNaN(creditNum) && creditNum > 0 ? Math.round(creditNum) : depReq.amount;
    const adminNote = String(req.body?.adminNote || '').trim() || 'QR Payment Verified & Credited by Admin';

    const user = await User.findById(depReq.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User account not found.' });
    }

    user.points += creditedAmount;
    user.initialDeposit += creditedAmount;
    await user.save();

    depReq.status = 'CREDITED';
    depReq.creditedAmount = creditedAmount;
    depReq.reviewedAt = new Date().toLocaleTimeString();
    depReq.adminNote = adminNote;
    await depReq.save();

    const refSuffix = depReq.transactionRef ? ` / ${depReq.transactionRef}` : '';
    const tx = await LedgerTransaction.create({
      txId: `tx_${Date.now()}_qr_dep`,
      userId: user._id,
      playerName: user.gamerTag,
      type: 'DEPOSIT',
      amount: creditedAmount,
      balanceAfter: user.points,
      ref: `QR_CREDITED (${depReq.requestId}${refSuffix})`,
      timestamp: new Date().toLocaleTimeString()
    });

    return res.json({
      success: true,
      message: `Credited ${creditedAmount.toLocaleString()} points to ${user.gamerTag}.`,
      depositRequest: depReq,
      user: user.toSafeObject(),
      transaction: tx
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/deposits/:requestId/reject
router.post('/deposits/:requestId/reject', async (req, res) => {
  try {
    const depReq = await DepositRequest.findOne({ requestId: req.params.requestId });
    if (!depReq) {
      return res.status(404).json({ success: false, message: 'Deposit request not found.' });
    }
    if (depReq.status !== 'PENDING_ADMIN_CREDIT') {
      return res.status(400).json({ success: false, message: `Deposit request is already ${depReq.status}.` });
    }

    depReq.status = 'REJECTED';
    depReq.reviewedAt = new Date().toLocaleTimeString();
    depReq.adminNote = String(req.body?.reason || '').trim() || 'QR Payment Not Verified / Rejected by Admin';
    await depReq.save();

    return res.json({
      success: true,
      message: `Deposit request ${depReq.requestId} rejected.`,
      depositRequest: depReq
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/withdrawals/:requestId/approve
router.post('/withdrawals/:requestId/approve', async (req, res) => {
  try {
    const wd = await WithdrawalRequest.findOne({ requestId: req.params.requestId });
    if (!wd) return res.status(404).json({ success: false, message: 'Withdrawal request not found.' });
    if (wd.status !== 'PENDING_OWNER_APPROVAL') {
      return res.status(400).json({ success: false, message: `Request is already ${wd.status}.` });
    }

    wd.status = 'APPROVED';
    wd.reviewedAt = new Date().toLocaleTimeString();
    wd.ownerNote = 'Approved by Owner';
    await wd.save();

    const user = await User.findById(wd.userId);
    if (user) {
      user.withdrawn += wd.amount;
      await user.save();
    }

    await LedgerTransaction.create({
      txId: `tx_${Date.now()}_wd_app`,
      userId: wd.userId,
      playerName: wd.gamerTag,
      type: 'WITHDRAW',
      amount: wd.amount,
      balanceAfter: user ? user.points : 0,
      ref: `OWNER_APPROVED_DISPATCHED (${wd.requestId})`,
      timestamp: new Date().toLocaleTimeString()
    });

    return res.json({
      success: true,
      message: `Withdrawal ${wd.requestId} for ${wd.amount.toLocaleString()} points APPROVED.`,
      withdrawal: wd
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/withdrawals/:requestId/reject
router.post('/withdrawals/:requestId/reject', async (req, res) => {
  try {
    const reason = req.body.reason || 'Rejected by Owner';
    const wd = await WithdrawalRequest.findOne({ requestId: req.params.requestId });
    if (!wd) return res.status(404).json({ success: false, message: 'Withdrawal request not found.' });
    if (wd.status !== 'PENDING_OWNER_APPROVAL') {
      return res.status(400).json({ success: false, message: `Request is already ${wd.status}.` });
    }

    wd.status = 'REJECTED';
    wd.reviewedAt = new Date().toLocaleTimeString();
    wd.ownerNote = reason;
    await wd.save();

    const user = await User.findById(wd.userId);
    if (user) {
      user.points += wd.amount;
      await user.save();
    }

    await LedgerTransaction.create({
      txId: `tx_${Date.now()}_wd_ref`,
      userId: wd.userId,
      playerName: wd.gamerTag,
      type: 'DEPOSIT',
      amount: wd.amount,
      balanceAfter: user ? user.points : wd.amount,
      ref: `OWNER_REJECTED_REFUND (${wd.requestId})`,
      timestamp: new Date().toLocaleTimeString()
    });

    return res.json({
      success: true,
      message: `Withdrawal ${wd.requestId} rejected and ${wd.amount.toLocaleString()} points refunded.`,
      withdrawal: wd
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/settings/feasibility
router.patch('/settings/feasibility', async (req, res) => {
  try {
    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const { dayName, rtp, freeSpinsQuantity } = req.body;

    if (typeof rtp !== 'undefined') {
      const rtpNum = Math.min(99, Math.max(50, Number(rtp) || 85));
      if (dayName && platform.dailySchedule[dayName]) {
        platform.dailySchedule = {
          ...platform.dailySchedule,
          [dayName]: { ...platform.dailySchedule[dayName], baseRtp: rtpNum }
        };
        if (dayName === getTodayDayName()) {
          platform.dailyFeasibilityOverride = { day: dayName, effectiveRtp: rtpNum };
        }
      } else {
        platform.dailyFeasibilityOverride = { day: getTodayDayName(), effectiveRtp: rtpNum };
      }
    }

    if (typeof freeSpinsQuantity !== 'undefined') {
      platform.freeSpinsQuantity = Math.min(100, Math.max(1, Math.round(Number(freeSpinsQuantity) || 15)));
    }

    if (Array.isArray(req.body.noWinDates)) {
      platform.noWinDates = normalizeDateList(req.body.noWinDates);
    }

    await platform.save();

    return res.json({
      success: true,
      dailyFeasibility: getEffectiveFeasibility(platform),
      dailySchedule: platform.dailySchedule,
      noWinDates: normalizeDateList(platform.noWinDates),
      freeSpinsQuantity: platform.freeSpinsQuantity
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/settings/otp-gateway (Configure Free Mobile OTP Tool: TextBee, httpSMS, ntfy, Textbelt, Telegram)
router.patch('/settings/otp-gateway', async (req, res) => {
  try {
    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const prev = platform.otpGateway || {};
    const body = req.body || {};
    const nextGateway = {
      activeProvider: String(body.activeProvider ?? prev.activeProvider ?? 'auto').trim().toLowerCase(),
      textbeeApiKey: String(body.textbeeApiKey ?? prev.textbeeApiKey ?? '').trim(),
      textbeeDeviceId: String(body.textbeeDeviceId ?? prev.textbeeDeviceId ?? '').trim(),
      httpsmsApiKey: String(body.httpsmsApiKey ?? prev.httpsmsApiKey ?? '').trim(),
      httpsmsFrom: String(body.httpsmsFrom ?? prev.httpsmsFrom ?? '').trim(),
      ntfyTopic: String(body.ntfyTopic ?? prev.ntfyTopic ?? '').trim(),
      telegramBotToken: String(body.telegramBotToken ?? prev.telegramBotToken ?? '').trim(),
      telegramChatId: String(body.telegramChatId ?? prev.telegramChatId ?? '').trim(),
      fast2smsApiKey: String(body.fast2smsApiKey ?? prev.fast2smsApiKey ?? '').trim(),
      textbeltKey: String(body.textbeltKey ?? prev.textbeltKey ?? '').trim(),
      updatedAt: new Date().toLocaleString()
    };

    platform.otpGateway = nextGateway;
    await platform.save();
    setRuntimeOtpGateway(nextGateway);

    return res.json({
      success: true,
      message: `Free OTP tool saved (${nextGateway.activeProvider}).`,
      otpGateway: {
        ...platform.otpGateway,
        effectiveProvider: getConfiguredSmsProvider(platform.otpGateway)
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/settings/otp-gateway/test (Send Test OTP to a Mobile Number)
router.post('/settings/otp-gateway/test', async (req, res) => {
  try {
    const rawPhone = String(req.body?.phone || '').trim();
    const normPhone = normalizePhone(rawPhone);
    if (!normPhone || normPhone.length < 7) {
      return res.status(400).json({ success: false, message: 'Enter a valid mobile number (at least 7 digits) to test.' });
    }

    let platform = await PlatformState.findOne({ key: 'global' }).lean();
    const gatewayConfig = platform?.otpGateway || {};
    const testCode = String(crypto.randomInt(100000, 1000000));
    const delivery = await dispatchSmsOtp(rawPhone, normPhone, testCode, { gatewayConfig });

    return res.json({
      success: true,
      smsSent: delivery.smsSent,
      provider: delivery.provider,
      to: delivery.to,
      fallbackUsed: Boolean(delivery.fallbackUsed),
      fallbackReason: delivery.fallbackReason || null,
      ...(delivery.ntfyUrl ? { ntfyUrl: delivery.ntfyUrl, ntfyTopic: delivery.ntfyTopic } : {}),
      testOtp: testCode,
      message: delivery.provider === 'ntfy'
        ? `Free Mobile Push OTP (${testCode}) sent via ntfy.sh/${delivery.ntfyTopic}!`
        : delivery.smsSent
        ? `Free SMS OTP (${testCode}) sent to ${delivery.to} via ${delivery.provider}!`
        : delivery.fallbackReason
        ? `Gateway note: ${delivery.fallbackReason}. Instant OTP fallback ready: ${testCode}`
        : `Instant Test OTP generated: ${testCode}`
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/admin/settings/no-win-dates (Add / remove / clear / set No-Win Dates across all games)
router.patch('/settings/no-win-dates', async (req, res) => {
  try {
    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const { action = 'set', date, noWinDates } = req.body || {};
    let current = normalizeDateList(platform.noWinDates);

    if (action === 'add' && date) {
      current = normalizeDateList([...current, date]);
    } else if (action === 'remove' && date) {
      const target = String(date).trim();
      current = current.filter((d) => d !== target);
    } else if (action === 'clear') {
      current = [];
    } else if (Array.isArray(noWinDates)) {
      current = normalizeDateList(noWinDates);
    }

    platform.noWinDates = current;
    await platform.save();

    return res.json({
      success: true,
      noWinDates: current,
      dailyFeasibility: getEffectiveFeasibility(platform)
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/pool/simulate-round (5 users playing -> 30% Owner, 70% Player Payout Pool)
router.post('/pool/simulate-round', async (req, res) => {
  try {
    const betAmt = Math.max(10, Number(req.body.betPerUser) || 500);
    const activeFive = await User.find({ role: 'Gamer', status: 'Active' }).limit(5);
    if (activeFive.length === 0) {
      return res.status(400).json({ success: false, message: 'No active players found.' });
    }

    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const feasibility = getEffectiveFeasibility(platform);
    const noWinToday = Boolean(feasibility.isNoWinToday);
    const winChance = noWinToday ? 0 : Math.max(0.15, Math.min(0.65, (feasibility.effectiveRtp || 85) / 170));

    let totalOwnerAdd = 0;
    let totalPoolAdd = 0;
    let totalWinsAdd = 0;

    for (const player of activeFive) {
      const { ownerCut, poolCut } = splitBetForOwnerAndPool(betAmt);
      totalOwnerAdd += ownerCut;
      totalPoolAdd += poolCut;

      const didWin = !noWinToday && Math.random() < winChance;
      const winAmt = didWin ? Math.round(betAmt * (1 + Math.random() * 1.6)) : 0;
      totalWinsAdd += winAmt;

      player.points = Math.max(0, player.points - betAmt + winAmt);
      player.totalWagered += betAmt;
      player.totalSpun += betAmt;
      player.totalWon += winAmt;
      player.spinsCount += 1;
      await player.save();
    }

    platform.ownerVault.balance += totalOwnerAdd;
    platform.ownerVault.totalCutEarned += totalOwnerAdd;
    platform.revolvingPool.activePlayersCount = activeFive.length;
    platform.revolvingPool.balance = Math.max(0, platform.revolvingPool.balance + totalPoolAdd - totalWinsAdd);
    platform.revolvingPool.totalWinsDistributed += totalWinsAdd;
    await platform.save();

    return res.json({
      success: true,
      message: `5-user round: +${totalOwnerAdd.toLocaleString()} (30%) to Owner Vault, +${totalPoolAdd.toLocaleString()} (70%) to Revolving Pool, ${totalWinsAdd.toLocaleString()} paid in wins.`,
      ownerVault: platform.ownerVault,
      revolvingPool: platform.revolvingPool
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
