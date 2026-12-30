const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const SpinHistory = require('../models/SpinHistory');
const LedgerTransaction = require('../models/LedgerTransaction');
const WithdrawalRequest = require('../models/WithdrawalRequest');
const DepositRequest = require('../models/DepositRequest');
const GameTable = require('../models/GameTable');
const PlatformState = require('../models/PlatformState');
const { protect, getJwtSecret } = require('../middleware/auth');
const {
  getGameConfig,
  getEffectiveFeasibility,
  isNoWinDateActive,
  extractGrid,
  evaluateGrid,
  pickFeasibilityStops,
  splitBetForOwnerAndPool
} = require('../utils/slotEngine');
const {
  createShuffledDeck,
  signState,
  verifyState,
  evaluatePoker5Hand,
  blackjackTotal,
  pickFeasibleCardRound,
  pickNoWinPokerDeal,
  pickNoWinPokerDraw,
  pickNoWinBlackjackDeal,
  pickSafeHitCardForNoWin,
  resolveNoWinBlackjack
} = require('../utils/cardEngine');

const router = express.Router();
const usedCardNonces = new Set();

async function settleRoundInDb({
  user,
  platform,
  gameCfg,
  tableCode,
  bet,
  winAmount,
  multiplier,
  isFreeSpin = false,
  stops = [],
  line = [],
  winPattern = 'No Win'
}) {
  if (!isFreeSpin) {
    user.points -= bet;
    user.totalSpun += bet;
    user.totalWagered += bet;

    const { ownerCut, poolCut } = splitBetForOwnerAndPool(bet);
    platform.ownerVault.balance += ownerCut;
    platform.ownerVault.totalCutEarned += ownerCut;
    platform.revolvingPool.balance += poolCut;
  }

  if (!isFreeSpin && winAmount > 0) {
    user.points += winAmount;
    user.totalWon += winAmount;
    user.hitsCount += 1;
    user.biggestWin = Math.max(user.biggestWin || 0, winAmount);

    platform.revolvingPool.balance = Math.max(0, platform.revolvingPool.balance - winAmount);
    platform.revolvingPool.totalWinsDistributed += winAmount;
  }

  user.spinsCount += 1;
  user.currentGame = gameCfg.displayName;
  user.lastActive = 'Online Now';
  await user.save();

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

  await GameTable.findOneAndUpdate(
    { tableCode },
    { $inc: { totalSpins: 1, totalWagered: betCounted, totalPaid: winCounted } }
  );

  const spinId = `#${crypto.randomBytes(2).toString('hex').toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
  const timestamp = new Date().toLocaleTimeString();

  const spinRecord = await SpinHistory.create({
    spinId,
    userId: user._id,
    playerName: user.gamerTag,
    gameName: gameCfg.displayName,
    tableCode,
    bet: betCounted,
    win: winAmount,
    multiplier,
    stops,
    line,
    balanceAfter: user.points,
    winPattern,
    isFreeSpin,
    timestamp
  });

  if (!isFreeSpin) {
    await LedgerTransaction.create({
      txId: `tx_${Date.now()}_${crypto.randomBytes(2).toString('hex')}_bet`,
      userId: user._id,
      playerName: user.gamerTag,
      type: 'BET_DEBIT',
      amount: bet,
      balanceAfter: user.points - winAmount,
      ref: `ROUND_${spinId}`,
      timestamp
    });

    if (winAmount > 0) {
      await LedgerTransaction.create({
        txId: `tx_${Date.now()}_${crypto.randomBytes(2).toString('hex')}_win`,
        userId: user._id,
        playerName: user.gamerTag,
        type: 'WIN_CREDIT',
        amount: winAmount,
        balanceAfter: user.points,
        ref: `WIN_${spinId} (${multiplier}x)`,
        timestamp
      });
    }
  }

  return { spinId, spinRecord };
}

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
      depositQr: platform.depositQr || {
        imageDataUrl: '',
        upiId: '365slots@upi',
        note: 'Scan QR & pay via any UPI app, then submit payment reference for manual Admin credit.',
        updatedAt: null
      },
      gameTables
    };

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    if (token) {
      try {
        const decoded = jwt.verify(token, getJwtSecret());
        const user = await User.findById(decoded.id);
        if (user) {
          const [spins, ledger, withdrawals, depositRequests] = await Promise.all([
            SpinHistory.find({ userId: user._id }).sort({ createdAt: -1 }).limit(100),
            LedgerTransaction.find({ userId: user._id }).sort({ createdAt: -1 }).limit(100),
            WithdrawalRequest.find({ userId: user._id }).sort({ createdAt: -1 }).limit(50),
            DepositRequest.find({ userId: user._id }).sort({ createdAt: -1 }).limit(50)
          ]);
          payload.user = user.toSafeObject();
          payload.spins = spins;
          payload.ledger = ledger;
          payload.withdrawals = withdrawals;
          payload.depositRequests = depositRequests;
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
    const noWinToday = Boolean(feasibility.isNoWinToday);
    const activeBetForEval = bet > 0 ? bet : 100;
    const gridSize = gameCfg.gridSize || 3;
    const stops = pickFeasibilityStops(
      feasibility.effectiveRtp,
      activeBetForEval,
      gameCfg.reelStrips,
      gameCfg.payTable,
      gridSize,
      noWinToday
    );
    const grid = extractGrid(stops, gameCfg.reelStrips, gridSize);
    const evalRes = evaluateGrid(grid, activeBetForEval, gameCfg.payTable, gridSize);
    const wins = noWinToday ? [] : evalRes.wins;
    const winAmount = !noWinToday && evalRes.spinPayout > 0 ? Math.round(evalRes.spinPayout * multiplier) : 0;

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
      line: grid[Math.floor(gridSize / 2)] || [],
      balanceAfter: req.user.points,
      winPattern: winAmount > 0 ? (isFreeSpin ? 'Free Spins Hit' : `${gridSize}x${gridSize} Payline Win`) : 'No Win',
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
      gridSize,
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

    if (isNoWinDateActive(platform)) {
      return res.json({
        success: true,
        balance: req.user.points,
        noWinToday: true
      });
    }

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

// POST /api/game/card-play (Server-authoritative 52-card table engine with 70/30 split & feasibility)
router.post('/card-play', protect, async (req, res) => {
  try {
    if (req.user.status === 'Blocked') {
      return res.status(403).json({ success: false, message: 'Account is blocked.' });
    }

    const gameCfg = getGameConfig(req.body.gameId);
    const kind = gameCfg.cardGameKind || 'teen-patti';
    const tableCode = req.body.tableCode || gameCfg.tableCode || 'TBL-36';
    const action = String(req.body.action || 'play').toLowerCase();
    const bet = Math.max(0, Number(req.body.bet) || 0);

    let platform = await PlatformState.findOne({ key: 'global' });
    if (!platform) platform = await PlatformState.create({ key: 'global' });
    const feasibility = getEffectiveFeasibility(platform);
    const noWinToday = Boolean(feasibility.isNoWinToday);

    // 2-step Interactive Poker Kingdom (Deal -> Hold & Draw)
    if (kind === 'poker-kingdom' && action === 'deal') {
      if (bet <= 0 || req.user.points < bet) {
        return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
      }
      let hand;
      let replacements;
      if (noWinToday) {
        const pickedDeal = pickNoWinPokerDeal();
        hand = pickedDeal.hand;
        replacements = pickedDeal.replacements;
      } else {
        const deck = createShuffledDeck();
        hand = deck.slice(0, 5);
        replacements = deck.slice(5, 10);
      }
      const nonce = crypto.randomBytes(8).toString('hex');
      const handToken = signState({
        nonce,
        userId: String(req.user._id),
        gameId: gameCfg.id,
        kind,
        bet,
        hand,
        replacements,
        exp: Date.now() + 10 * 60 * 1000
      });
      return res.json({ success: true, phase: 'hold', hand, handToken });
    }

    if (kind === 'poker-kingdom' && action === 'draw') {
      const state = verifyState(req.body.handToken);
      if (!state || state.userId !== String(req.user._id) || state.exp < Date.now() || usedCardNonces.has(state.nonce)) {
        return res.status(400).json({ success: false, message: 'Invalid or expired poker hand.' });
      }
      usedCardNonces.add(state.nonce);
      const holds = Array.isArray(req.body.holds) ? req.body.holds : [];
      const finalHand = noWinToday
        ? pickNoWinPokerDraw(state.hand, state.replacements, holds)
        : state.hand.map((c, idx) => (holds[idx] ? c : state.replacements[idx]));
      const evalRes = evaluatePoker5Hand(finalHand);
      const activeBet = state.bet;
      if (req.user.points < activeBet) {
        return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
      }
      const winAmount = !noWinToday && evalRes.mult > 0 ? Math.round(activeBet * evalRes.mult) : 0;
      const effMult = noWinToday ? 1 : (evalRes.mult || 1);
      const handLabel = winAmount > 0 ? evalRes.label : 'No Win';
      const { spinId, spinRecord } = await settleRoundInDb({
        user: req.user,
        platform,
        gameCfg,
        tableCode,
        bet: activeBet,
        winAmount,
        multiplier: effMult,
        line: finalHand.map((c) => `${c.rank}${c.suit}`),
        winPattern: winAmount > 0 ? `Poker ${evalRes.label}` : 'No Win'
      });
      return res.json({
        success: true,
        phase: 'settled',
        spinId,
        finalHand,
        handLabel,
        winAmount,
        multiplier: effMult,
        balanceAfter: req.user.points,
        turnover: {
          initialDeposit: req.user.initialDeposit,
          totalSpun: req.user.totalSpun,
          isTurnoverMet: req.user.totalSpun >= req.user.initialDeposit
        },
        spinRecord
      });
    }

    // 2-step Interactive Blackjack 21 (Deal -> Hit / Stand / Double)
    if (kind === 'blackjack-21' && action === 'deal') {
      if (bet <= 0 || req.user.points < bet) {
        return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
      }
      let player;
      let dealer;
      let restDeck;
      if (noWinToday) {
        const pickedDeal = pickNoWinBlackjackDeal();
        player = pickedDeal.player;
        dealer = pickedDeal.dealer;
        restDeck = pickedDeal.restDeck;
      } else {
        const deck = createShuffledDeck();
        player = [deck[0], deck[2]];
        dealer = [deck[1], deck[3]];
        restDeck = deck.slice(4, 20);
      }
      const pTotal = blackjackTotal(player);
      const nonce = crypto.randomBytes(8).toString('hex');

      if (!noWinToday && pTotal === 21) {
        const dTotal = blackjackTotal(dealer);
        const mult = dTotal === 21 ? 1 : 2.5;
        const winAmount = Math.round(bet * mult);
        const { spinId, spinRecord } = await settleRoundInDb({
          user: req.user,
          platform,
          gameCfg,
          tableCode,
          bet,
          winAmount,
          multiplier: mult,
          line: player.map((c) => `${c.rank}${c.suit}`),
          winPattern: dTotal === 21 ? 'Push 21' : 'Natural Blackjack!'
        });
        return res.json({
          success: true,
          phase: 'settled',
          spinId,
          player,
          dealer,
          pTotal,
          dTotal,
          outcomeLabel: dTotal === 21 ? 'Push (21)' : 'Blackjack 21!',
          winAmount,
          multiplier: mult,
          balanceAfter: req.user.points,
          turnover: {
            initialDeposit: req.user.initialDeposit,
            totalSpun: req.user.totalSpun,
            isTurnoverMet: req.user.totalSpun >= req.user.initialDeposit
          },
          spinRecord
        });
      }

      const handToken = signState({
        nonce,
        userId: String(req.user._id),
        gameId: gameCfg.id,
        kind,
        bet,
        player,
        dealer,
        restDeck,
        exp: Date.now() + 10 * 60 * 1000
      });
      return res.json({
        success: true,
        phase: 'playing',
        player,
        dealerVisible: [dealer[0]],
        pTotal,
        handToken
      });
    }

    if (kind === 'blackjack-21' && ['hit', 'stand', 'double'].includes(action)) {
      const state = verifyState(req.body.handToken);
      if (!state || state.userId !== String(req.user._id) || state.exp < Date.now() || usedCardNonces.has(state.nonce)) {
        return res.status(400).json({ success: false, message: 'Invalid or expired Blackjack hand.' });
      }
      const player = [...state.player];
      let dealer = [...state.dealer];
      let restDeck = [...state.restDeck];
      let activeBet = state.bet;

      if (action === 'hit' || action === 'double') {
        if (action === 'double') {
          if (req.user.points < activeBet * 2) {
            return res.status(400).json({ success: false, message: 'Insufficient balance to Double.' });
          }
          activeBet *= 2;
        }
        if (noWinToday) {
          const safe = pickSafeHitCardForNoWin(player, restDeck);
          player.push(safe.hitCard);
          restDeck = safe.nextRestDeck;
        } else {
          player.push(restDeck.shift());
        }
        const pTotal = blackjackTotal(player);

        if (action === 'hit' && pTotal < 21) {
          usedCardNonces.add(state.nonce);
          const nextNonce = crypto.randomBytes(8).toString('hex');
          const handToken = signState({
            nonce: nextNonce,
            userId: String(req.user._id),
            gameId: gameCfg.id,
            kind,
            bet: activeBet,
            player,
            dealer,
            restDeck,
            exp: Date.now() + 10 * 60 * 1000
          });
          return res.json({
            success: true,
            phase: 'playing',
            player,
            dealerVisible: [dealer[0]],
            pTotal,
            handToken
          });
        }
      }

      usedCardNonces.add(state.nonce);
      const pTotal = blackjackTotal(player);
      let dTotal = blackjackTotal(dealer);
      if (noWinToday) {
        const resolved = resolveNoWinBlackjack(player, dealer, restDeck);
        dealer = resolved.dealer;
        dTotal = resolved.dTotal;
      } else if (pTotal <= 21) {
        while (dTotal < 17 && restDeck.length > 0) {
          dealer.push(restDeck.shift());
          dTotal = blackjackTotal(dealer);
        }
      }

      let mult = 0;
      let outcomeLabel = 'Dealer Wins';
      if (pTotal > 21) {
        outcomeLabel = `Bust (${pTotal})`;
      } else if (noWinToday) {
        mult = 0;
        outcomeLabel = `Dealer ${dTotal} vs ${pTotal}`;
      } else if (dTotal > 21 || pTotal > dTotal) {
        mult = 2;
        outcomeLabel = dTotal > 21 ? `Dealer Bust (${dTotal})! You Win` : `You Win (${pTotal} vs ${dTotal})`;
      } else if (pTotal === dTotal) {
        mult = 1;
        outcomeLabel = `Push (${pTotal})`;
      } else {
        outcomeLabel = `Dealer ${dTotal} vs ${pTotal}`;
      }

      if (req.user.points < activeBet) {
        return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
      }
      const winAmount = !noWinToday && mult > 0 ? Math.round(activeBet * mult) : 0;
      const { spinId, spinRecord } = await settleRoundInDb({
        user: req.user,
        platform,
        gameCfg,
        tableCode,
        bet: activeBet,
        winAmount,
        multiplier: mult || 1,
        line: player.map((c) => `${c.rank}${c.suit}`),
        winPattern: outcomeLabel
      });

      return res.json({
        success: true,
        phase: 'settled',
        spinId,
        player,
        dealer,
        pTotal,
        dTotal,
        outcomeLabel,
        betUsed: activeBet,
        winAmount,
        multiplier: mult || 1,
        balanceAfter: req.user.points,
        turnover: {
          initialDeposit: req.user.initialDeposit,
          totalSpun: req.user.totalSpun,
          isTurnoverMet: req.user.totalSpun >= req.user.initialDeposit
        },
        spinRecord
      });
    }

    // Instant 1-step Card Table Games (Andar Bahar, Teen Patti, Dragon Tiger, 7 Up Down, Baccarat)
    if (bet <= 0 || req.user.points < bet) {
      return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
    }

    const round = pickFeasibleCardRound(kind, req.body.choice, feasibility.effectiveRtp, noWinToday);
    const winAmount = !noWinToday && round.mult > 0 ? Math.round(bet * round.mult) : 0;
    const { spinId, spinRecord } = await settleRoundInDb({
      user: req.user,
      platform,
      gameCfg,
      tableCode,
      bet,
      winAmount,
      multiplier: round.mult || 1,
      line: [round.winPattern],
      winPattern: round.winPattern
    });

    return res.json({
      success: true,
      phase: 'settled',
      spinId,
      kind,
      payload: round.payload,
      winAmount,
      multiplier: round.mult || 1,
      winPattern: round.winPattern,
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

module.exports = router;
