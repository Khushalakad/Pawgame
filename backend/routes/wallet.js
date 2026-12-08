const express = require('express');
const LedgerTransaction = require('../models/LedgerTransaction');
const WithdrawalRequest = require('../models/WithdrawalRequest');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/wallet
router.get('/', protect, async (req, res) => {
  try {
    const [ledger, withdrawals] = await Promise.all([
      LedgerTransaction.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(100),
      WithdrawalRequest.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(50)
    ]);

    return res.json({
      success: true,
      balance: req.user.points,
      turnover: {
        initialDeposit: req.user.initialDeposit,
        totalSpun: req.user.totalSpun,
        isTurnoverMet: req.user.totalSpun >= req.user.initialDeposit
      },
      ledger,
      withdrawals
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/wallet/deposit (Requirement 11 & 14)
router.post('/deposit', protect, async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    const paymentMethod = (req.body.paymentMethod || 'INSTANT').toUpperCase();
    const transactionRef = req.body.transactionRef || `TXN_${Date.now().toString().slice(-6)}`;

    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid deposit amount.' });
    }

    req.user.points += amount;
    req.user.initialDeposit += amount;
    await req.user.save();

    const tx = await LedgerTransaction.create({
      txId: `tx_${Date.now()}_dep`,
      userId: req.user._id,
      playerName: req.user.gamerTag,
      type: 'DEPOSIT',
      amount,
      balanceAfter: req.user.points,
      ref: `${paymentMethod} (${transactionRef})`,
      timestamp: new Date().toLocaleTimeString()
    });

    return res.json({
      success: true,
      message: `${amount.toLocaleString()} points credited to your wallet.`,
      balance: req.user.points,
      turnover: {
        initialDeposit: req.user.initialDeposit,
        totalSpun: req.user.totalSpun,
        isTurnoverMet: req.user.totalSpun >= req.user.initialDeposit
      },
      transaction: tx
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/wallet/withdraw (Requirements 14 & 15)
router.post('/withdraw', protect, async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Enter a valid withdrawal amount.' });
    }

    if (req.user.kycStatus !== 'Verified') {
      return res.status(403).json({ success: false, message: '18+ KYC verification is required to withdraw.' });
    }

    if (req.user.points < amount) {
      return res.status(400).json({ success: false, message: 'Insufficient wallet balance.' });
    }

    // Step 1: Check spin amount >= initially inserted amount
    if (req.user.totalSpun < req.user.initialDeposit) {
      const remaining = req.user.initialDeposit - req.user.totalSpun;
      return res.status(400).json({
        success: false,
        message: `You must spin all your inserted points (${req.user.initialDeposit.toLocaleString()}) before withdrawing. Spin ${remaining.toLocaleString()} more points.`
      });
    }

    // Step 2: Escrow deduction awaiting Owner Approval
    req.user.points -= amount;
    await req.user.save();

    const requestId = `wd_req_${Date.now()}`;
    const withdrawal = await WithdrawalRequest.create({
      requestId,
      userId: req.user._id,
      gamerTag: req.user.gamerTag,
      amount,
      initialDeposit: req.user.initialDeposit,
      totalSpun: req.user.totalSpun,
      status: 'PENDING_OWNER_APPROVAL',
      requestedAt: new Date().toLocaleTimeString()
    });

    const tx = await LedgerTransaction.create({
      txId: `tx_${Date.now()}_wd_req`,
      userId: req.user._id,
      playerName: req.user.gamerTag,
      type: 'WITHDRAW',
      amount,
      balanceAfter: req.user.points,
      ref: `WITHDRAW_PENDING_APPROVAL (${requestId})`,
      timestamp: new Date().toLocaleTimeString()
    });

    return res.status(201).json({
      success: true,
      message: `Withdrawal request for ${amount.toLocaleString()} points submitted for owner approval.`,
      balance: req.user.points,
      withdrawal,
      transaction: tx
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
