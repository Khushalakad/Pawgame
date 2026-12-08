const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const SpinHistory = require('../models/SpinHistory');
const LedgerTransaction = require('../models/LedgerTransaction');
const WithdrawalRequest = require('../models/WithdrawalRequest');
const GameTable = require('../models/GameTable');
const PlatformState = require('../models/PlatformState');
const { protect, getJwtSecret } = require('../middleware/auth');
const {
  getGameConfig,
  getEffectiveFeasibility,
  extractGrid3x3,
  evaluateGrid3x3,
  pickFeasibilityStops,
  splitBetForOwnerAndPool
} = require('../utils/slotEngine');

const router = express.Router();

// GET /api/game/state (Public game config + authenticated user state if Bearer token present)
router.get('/state', async (req, res) => {
  try {
    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });
    const gameTables = await GameTable.find().sort({ tableCode: 1 });
    const dailyFeasibility = getEffectiveFeasibility(platform);

    const payload = {
      success: true,
      freeSpinsQuantity: platform.freeSpinsQuantity,
      dailyFeasibility,
      gameTables
    };

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    if (token) {
      try {
        const decoded = jwt.verify(token, getJwtSecret());
        const user = await User.findById(decoded.id);
        if (user) {
          const [spins, ledger, withdrawals] = await Promise.all([
            SpinHistory.find({ userId: user._id }).sort({ createdAt: -1 }).limit(100),
            LedgerTransaction.find({ userId: user._id }).sort({ createdAt: -1 }).limit(100),
            WithdrawalRequest.find({ userId: user._id }).sort({ createdAt: -1 }).limit(50)
          ]);
          payload.user = user.toSafeObject();
          payload.spins = spins;
          payload.ledger = ledger;
          payload.withdrawals = withdrawals;
        }
      } catch {
        // Ignore invalid optional token
      }
    }

    return res.json(payload);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/game/spin (Server-authoritative 3x3 spin with 20%/80% split & daily feasibility)
router.post('/spin', protect, async (req, res) => {
  try {
    if (req.user.status === 'Blocked') {
      return res.status(403).json({ success: false, message: 'Account is blocked.' });
    }

    const bet = Math.max(0, Number(req.body.bet) || 0);
    const isFreeSpin = Boolean(req.body.isFreeSpin);
    const multiplier = Math.max(1, Number(req.body.multiplier) || 1);
    const gameCfg = getGameConfig(req.body.gameId);
    const tableCode = req.body.tableCode || gameCfg.tableCode || 'TBL-01';

    if (!isFreeSpin && bet <= 0) {
      return res.status(400).json({ success: false, message: 'Bet must be greater than 0.' });
    }

    if (!isFreeSpin && req.user.points < bet) {
      return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
    }

    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    const feasibility = getEffectiveFeasibility(platform);
    const activeBetForEval = bet > 0 ? bet : 100;
    const stops = pickFeasibilityStops(feasibility.effectiveRtp, activeBetForEval, gameCfg.reelStrips, gameCfg.payTable);
    const grid = extractGrid3x3(stops, gameCfg.reelStrips);
    const { wins, spinPayout } = evaluateGrid3x3(grid, activeBetForEval, gameCfg.payTable);
    const winAmount = spinPayout > 0 ? Math.round(spinPayout * multiplier) : 0;

    // Update balance, turnover, and 20% Owner / 80% Revolving Pool
    if (!isFreeSpin) {
      req.user.points -= bet;
      req.user.totalSpun += bet;
      req.user.totalWagered += bet;

      const { ownerCut, poolCut } = splitBetForOwnerAndPool(bet);
      platform.ownerVault.balance += ownerCut;
      platform.ownerVault.totalCutEarned += ownerCut;
      platform.revolvingPool.balance += poolCut;
    }

    if (!isFreeSpin && winAmount > 0) {
      req.user.points += winAmount;
      req.user.totalWon += winAmount;
      req.user.hitsCount += 1;
      req.user.biggestWin = Math.max(req.user.biggestWin || 0, winAmount);

      platform.revolvingPool.balance = Math.max(0, platform.revolvingPool.balance - winAmount);
      platform.revolvingPool.totalWinsDistributed += winAmount;
    }

    req.user.spinsCount += 1;
    req.user.currentGame = gameCfg.displayName;
    req.user.lastActive = 'Online Now';
    await req.user.save();

    // Update platform metrics
    const betCounted = isFreeSpin ? 0 : bet;
    const winCounted = isFreeSpin ? 0 : winAmount;
    platform.adminMetrics.totalBets += betCounted;
    platform.adminMetrics.totalWins += winCounted;
    platform.adminMetrics.spinsCount += 1;
    platform.adminMetrics.ggr = platform.adminMetrics.totalBets - platform.adminMetrics.totalWins;
    platform.adminMetrics.actualRtp =
      platform.adminMetrics.totalBets > 0
        ? parseFloat(((platform.adminMetrics.totalWins / platform.adminMetrics.totalBets) * 100).toFixed(2))
        : 0;
    await platform.save();

    // Update GameTable stats
    await GameTable.findOneAndUpdate(
      { tableCode },
      {
        $inc: {
          totalSpins: 1,
          totalWagered: betCounted,
          totalPaid: winCounted
        }
      }
    );

    const spinId = `#${crypto.randomBytes(2).toString('hex').toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const timestamp = new Date().toLocaleTimeString();

    const spinRecord = await SpinHistory.create({
      spinId,
      userId: req.user._id,
      playerName: req.user.gamerTag,
      gameName: gameCfg.displayName,
      tableCode,
      bet: betCounted,
      win: winAmount,
      multiplier,
      stops,
      line: grid[1] || [],
      balanceAfter: req.user.points,
      winPattern: winAmount > 0 ? (isFreeSpin ? 'Free Spins Hit' : '3x3 Payline Win') : 'No Win',
      isFreeSpin,
      timestamp
    });

    if (!isFreeSpin) {
      await LedgerTransaction.create({
        txId: `tx_${Date.now()}_${crypto.randomBytes(2).toString('hex')}_bet`,
        userId: req.user._id,
        playerName: req.user.gamerTag,
        type: 'BET_DEBIT',
        amount: bet,
        balanceAfter: req.user.points - winAmount,
        ref: `SPIN_${spinId}`,
        timestamp
      });

      if (winAmount > 0) {
        await LedgerTransaction.create({
          txId: `tx_${Date.now()}_${crypto.randomBytes(2).toString('hex')}_win`,
          userId: req.user._id,
          playerName: req.user.gamerTag,
          type: 'WIN_CREDIT',
          amount: winAmount,
          balanceAfter: req.user.points,
          ref: `WIN_${spinId} (${multiplier}x)`,
          timestamp
        });
      }
    }

    return res.json({
      success: true,
      spinId,
      stops,
      grid,
      wins,
      winAmount,
      multiplier,
      balanceAfter: req.user.points,
      turnover: {
        initialDeposit: req.user.initialDeposit,
        totalSpun: req.user.totalSpun,
        isTurnoverMet: req.user.totalSpun >= req.user.initialDeposit
      },
      spinRecord
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/game/free-spins/collect
router.post('/free-spins/collect', protect, async (req, res) => {
  try {
    const totalWon = Math.max(0, Number(req.body.totalWon) || 0);
    if (totalWon <= 0) {
      return res.json({ success: true, balance: req.user.points });
    }

    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });

    req.user.points += totalWon;
    req.user.totalWon += totalWon;
    req.user.hitsCount += 1;
    req.user.biggestWin = Math.max(req.user.biggestWin || 0, totalWon);
    await req.user.save();

    platform.revolvingPool.balance = Math.max(0, platform.revolvingPool.balance - totalWon);
    platform.revolvingPool.totalWinsDistributed += totalWon;
    platform.adminMetrics.totalWins += totalWon;
    platform.adminMetrics.ggr = platform.adminMetrics.totalBets - platform.adminMetrics.totalWins;
    await platform.save();

    await LedgerTransaction.create({
      txId: `tx_${Date.now()}_fs_collect`,
      userId: req.user._id,
      playerName: req.user.gamerTag,
      type: 'WIN_CREDIT',
      amount: totalWon,
      balanceAfter: req.user.points,
      ref: 'FREE_SPINS_BONUS_COLLECT',
      timestamp: new Date().toLocaleTimeString()
    });

    return res.json({
      success: true,
      balance: req.user.points
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/game/free-spins-qty
router.patch('/free-spins-qty', protect, async (req, res) => {
  try {
    const qty = Math.min(100, Math.max(1, Math.round(Number(req.body.quantity) || 15)));
    const platform = await PlatformState.findOneAndUpdate(
      { key: 'global' },
      { $set: { freeSpinsQuantity: qty } },
      { new: true, upsert: true }
    );
    return res.json({
      success: true,
      freeSpinsQuantity: platform.freeSpinsQuantity
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
