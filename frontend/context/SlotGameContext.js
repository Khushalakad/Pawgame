'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  STRIP,
  ALLOWED_BETS,
  executeSpin,
  GAME_VERSIONS,
  DEFAULT_GAME_VERSION,
  computeTable,
  calculateBankrollReserve
} from '@/lib/slotMath';
import { slotAudio } from '@/lib/slotAudio';

const SlotGameContext = createContext(null);

export function SlotGameProvider({ children }) {
  const auth = useAuth();
  const user = auth?.user;

  // 1. Certified Game Version Engine
  const [gameVersion, setGameVersion] = useState(DEFAULT_GAME_VERSION);

  // 2. Core Wallet & Bet State
  const [balance, setBalance] = useState(245500);
  const [bet, setBet] = useState(100);
  const [lastWin, setLastWin] = useState(0);
  const [lastSpinId, setLastSpinId] = useState('#8F2A-91C');
  const [lastSpinResult, setLastSpinResult] = useState(null);

  // 3. Reel Stops: Starting default indices [14, 17, 10]
  // Stop 14: B (BAR), Stop 17: 7 (Seven), Stop 10: D (Diamond)
  const [stops, setStops] = useState([14, 17, 10]);
  const [isSpinning, setIsSpinning] = useState(false);

  // 4. Session Statistics (User spec: spins, wagered, won, hits, biggest)
  const [stats, setStats] = useState({
    spins: 0,
    wagered: 0,
    won: 0,
    hits: 0,
    biggest: 0
  });

  // 5. Auto-spin Configuration
  const [autoSpin, setAutoSpin] = useState({
    active: false,
    spinsRemaining: 0,
    stopOnWinLimit: 0,
    stopOnLossLimit: 0,
    startBalance: 245500,
    totalWon: 0
  });

  // 6. Spin History Audit Log
  const [spinHistory, setSpinHistory] = useState([
    {
      spinId: '#8F2A-91C',
      timestamp: '11:20:00 AM',
      bet: 100,
      stops: [17, 17, 17],
      line: ['7', '7', '7'],
      multiplier: 150,
      win: 15000,
      balance: 245500,
      winPattern: 'Three Sevens (150×)',
      version: DEFAULT_GAME_VERSION
    }
  ]);

  // 7. Append-only Financial Ledger
  const [ledger, setLedger] = useState([
    {
      id: 'tx_init_01',
      type: 'DEPOSIT',
      amount: 245500,
      balanceAfter: 245500,
      ref: 'GATEWAY_DEP_1001',
      timestamp: '10:30:00 AM'
    }
  ]);

  // 8. Responsible Gaming Limits
  const [limits, setLimits] = useState({
    dailyDepositLimit: 50000,
    dailyLossLimit: 25000,
    sessionLimitMinutes: 60,
    sessionStartTime: 0,
    selfExcluded: false,
    coolOffUntil: null
  });

  // 9. KYC State (18+ Verification)
  const [kyc, setKyc] = useState({
    status: 'Verified',
    dob: '2000-01-15',
    country: 'International (Licensed)',
    verifiedAt: '2026-11-20'
  });

  // 10. Social Rooms / Lobbies
  const [currentRoom, setCurrentRoom] = useState('Pool A');

  // 11. Admin GGR & RTP Metrics
  const [adminMetrics, setAdminMetrics] = useState({
    totalBets: 100,
    totalWins: 15000,
    spinsCount: 1,
    ggr: -14900,
    actualRtp: 150.0,
    bankroll: 5500000
  });

  // 12. Active Modal Navigation
  const [activeModal, setActiveModal] = useState(null);

  // Sound toggle
  const [soundMuted, setSoundMuted] = useState(false);
  const toggleSound = () => {
    const muted = slotAudio.toggleMute();
    setSoundMuted(muted);
  };

  // Bet step adjustments
  const changeBet = (delta) => {
    if (isSpinning) return;
    const currentIndex = ALLOWED_BETS.indexOf(bet);
    let nextIndex = currentIndex + delta;
    if (nextIndex < 0) nextIndex = 0;
    if (nextIndex >= ALLOWED_BETS.length) nextIndex = ALLOWED_BETS.length - 1;
    setBet(ALLOWED_BETS[nextIndex]);
    slotAudio.playSpinClick();
  };

  const setMaxBet = () => {
    if (isSpinning) return;
    setBet(ALLOWED_BETS[ALLOWED_BETS.length - 1]);
    slotAudio.playSpinClick();
  };

  // Refill balance when depleted
  const refillBalance = useCallback((amount = 10000) => {
    setBalance((prev) => {
      const newBal = prev + amount;
      setLedger((l) => [
        {
          id: `tx_${Date.now()}_refill`,
          type: 'DEPOSIT',
          amount,
          balanceAfter: newBal,
          ref: 'FREE_REFILL_DEMO',
          timestamp: new Date().toLocaleTimeString()
        },
        ...l
      ]);
      return newBal;
    });
  }, []);

  /**
   * 1. Start Spin: Validates limits & balance, debits bet, determines server CSPRNG outcome.
   * Returns the server result object for animation synchronization.
   */
  const startSpin = useCallback(() => {
    if (!user) {
      setActiveModal('auth_prompt');
      return null;
    }

    if (isSpinning) return null;

    if (limits.selfExcluded) {
      alert('Your account is in Self-Exclusion mode. Play is suspended.');
      return null;
    }
    if (limits.coolOffUntil && Date.now() < limits.coolOffUntil) {
      alert('Account in cool-off period until ' + new Date(limits.coolOffUntil).toLocaleTimeString());
      return null;
    }

    if (balance < bet) {
      if (balance < ALLOWED_BETS[0]) {
        refillBalance(10000);
      } else {
        setActiveModal('wallet');
      }
      return null;
    }

    // Deduct bet from balance (BET_DEBIT)
    const balAfterBet = balance - bet;
    setBalance(balAfterBet);
    setIsSpinning(true);

    // Cryptographic server-authoritative outcome before animation starts
    const result = executeSpin(bet, gameVersion);
    setLastSpinId(result.spinId);
    setLastSpinResult(result);

    const timestampStr = new Date().toLocaleTimeString();
    const debitTx = {
      id: `tx_${Date.now()}_debit`,
      type: 'BET_DEBIT',
      amount: bet,
      balanceAfter: balAfterBet,
      ref: `SPIN_${result.spinId}`,
      timestamp: timestampStr
    };

    return { result, debitTx, balAfterBet };
  }, [user, balance, bet, isSpinning, limits, gameVersion, refillBalance]);

  /**
   * 2. Complete Spin: Called when reel animation finishes.
   * Credits winnings, updates ledger, statistics, history, and auto-spin tracker.
   */
  const completeSpin = useCallback((result, debitTx, balAfterBet) => {
    let finalBalance = balAfterBet;
    let winTx = null;
    const timestampStr = new Date().toLocaleTimeString();

    if (result.isWin && result.win > 0) {
      finalBalance = balAfterBet + result.win;
      setBalance(finalBalance);
      setLastWin(result.win);
      slotAudio.playWinSound(result.multiplier);

      winTx = {
        id: `tx_${Date.now()}_win`,
        type: 'WIN_CREDIT',
        amount: result.win,
        balanceAfter: finalBalance,
        ref: `WIN_${result.spinId} (${result.multiplier}×)`,
        timestamp: timestampStr
      };
    } else {
      setLastWin(0);
    }

    setStops(result.stops);
    setIsSpinning(false);

    // Append to Financial Ledger
    setLedger(prev => [winTx, debitTx, ...prev].filter(Boolean));

    // Update Session Statistics
    setStats(prev => ({
      spins: prev.spins + 1,
      wagered: prev.wagered + bet,
      won: prev.won + result.win,
      hits: prev.hits + (result.isWin ? 1 : 0),
      biggest: Math.max(prev.biggest, result.win)
    }));

    // Append to Spin History Audit Log
    setSpinHistory(prev => [
      {
        ...result,
        balance: finalBalance
      },
      ...prev.slice(0, 99)
    ]);

    // Update Admin Real-time GGR & RTP Metrics
    setAdminMetrics(prev => {
      const newTotalBets = prev.totalBets + bet;
      const newTotalWins = prev.totalWins + result.win;
      const newSpinsCount = prev.spinsCount + 1;
      const newGgr = newTotalBets - newTotalWins;
      const newActualRtp = (newTotalWins / newTotalBets) * 100;
      return {
        totalBets: newTotalBets,
        totalWins: newTotalWins,
        spinsCount: newSpinsCount,
        ggr: newGgr,
        actualRtp: parseFloat(newActualRtp.toFixed(2)),
        bankroll: prev.bankroll
      };
    });

    // Auto-spin Progression
    setAutoSpin(curr => {
      if (!curr.active) return curr;

      if (curr.stopOnWinLimit > 0 && result.win >= curr.stopOnWinLimit) {
        return { ...curr, active: false };
      }

      if (curr.stopOnLossLimit > 0) {
        const totalDrop = curr.startBalance - finalBalance;
        if (totalDrop >= curr.stopOnLossLimit) {
          return { ...curr, active: false };
        }
      }

      const nextCount = curr.spinsRemaining - 1;
      if (nextCount <= 0 || finalBalance < bet) {
        return { ...curr, active: false, spinsRemaining: 0 };
      }

      return { ...curr, spinsRemaining: nextCount };
    });

    return finalBalance;
  }, [bet]);

  // Start auto-spin with limits
  const startAutoSpin = (count, stopOnWin = 0, stopOnLoss = 0) => {
    setAutoSpin({
      active: true,
      spinsRemaining: count,
      stopOnWinLimit: stopOnWin,
      stopOnLossLimit: stopOnLoss,
      startBalance: balance,
      totalWon: 0
    });
    setActiveModal(null);
  };

  const stopAutoSpin = () => {
    setAutoSpin(curr => ({ ...curr, active: false }));
  };

  // Wallet operations
  const deposit = (amount) => {
    const num = Number(amount);
    if (num <= 0) return;
    const newBal = balance + num;
    setBalance(newBal);
    setLedger(prev => [
      {
        id: `tx_${Date.now()}_dep`,
        type: 'DEPOSIT',
        amount: num,
        balanceAfter: newBal,
        ref: `DEP_GATEWAY_${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);
  };

  const withdraw = (amount) => {
    const num = Number(amount);
    if (num <= 0) return { success: false, msg: 'Invalid amount' };
    if (kyc.status !== 'Verified') {
      return { success: false, msg: 'Withdrawal requires 18+ Verified KYC status (Spec Section 8)' };
    }
    if (balance < num) {
      return { success: false, msg: 'Insufficient wallet balance' };
    }
    const newBal = balance - num;
    setBalance(newBal);
    setLedger(prev => [
      {
        id: `tx_${Date.now()}_wd`,
        type: 'WITHDRAW',
        amount: num,
        balanceAfter: newBal,
        ref: `WD_APPROVED_KYC_${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);
    return { success: true, msg: 'Withdrawal processed to verified player bank account.' };
  };

  // Compute 3 visible rows on each reel
  const getVisibleReels = () => {
    return stops.map(stopIndex => {
      const top = (stopIndex - 1 + 32) % 32;
      const center = stopIndex;
      const bottom = (stopIndex + 1) % 32;
      return [STRIP[top], STRIP[center], STRIP[bottom]];
    });
  };

  return (
    <SlotGameContext.Provider
      value={{
        balance,
        bet,
        lastWin,
        lastSpinId,
        lastSpinResult,
        stops,
        isSpinning,
        stats,
        gameVersion,
        setGameVersion,
        visibleReels: getVisibleReels(),
        autoSpin,
        spinHistory,
        ledger,
        limits,
        setLimits,
        kyc,
        setKyc,
        currentRoom,
        setCurrentRoom,
        adminMetrics,
        setAdminMetrics,
        activeModal,
        setActiveModal,
        soundMuted,
        toggleSound,
        changeBet,
        setMaxBet,
        startSpin,
        completeSpin,
        startAutoSpin,
        stopAutoSpin,
        refillBalance,
        deposit,
        withdraw,
        allowedBets: ALLOWED_BETS
      }}
    >
      {children}
    </SlotGameContext.Provider>
  );
}

export function useSlotGame() {
  const context = useContext(SlotGameContext);
  if (!context) {
    throw new Error('useSlotGame must be used within a SlotGameProvider');
  }
  return context;
}
