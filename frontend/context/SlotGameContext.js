'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  REEL_STRIP,
  ALLOWED_BETS,
  executeSpin,
  REEL_CONFIG,
  PAYTABLE,
  calculateBankrollReserve
} from '@/lib/slotMath';
import { slotAudio } from '@/lib/slotAudio';

const SlotGameContext = createContext(null);

export function SlotGameProvider({ children }) {
  // 1. Core Wallet & Bet State (Page 2 wireframe: Initial balance 2,45,500, Bet 100)
  const [balance, setBalance] = useState(245500);
  const [bet, setBet] = useState(100);
  const [lastWin, setLastWin] = useState(100000); // Wireframe initial state
  const [lastSpinId, setLastSpinId] = useState('#8F2A-91C');
  const [lastSpinResult, setLastSpinResult] = useState(null);

  // 2. Reel stops and visual grid
  // In the wireframe, payline shows 7 - 7 - 7 (Stop 0 on all 3 reels)
  const [stops, setStops] = useState([0, 0, 0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [reelSpinning, setReelSpinning] = useState([false, false, false]);

  // 3. Auto-spin Configuration
  const [autoSpin, setAutoSpin] = useState({
    active: false,
    spinsRemaining: 0,
    stopOnWinLimit: 0,
    stopOnLossLimit: 0,
    startBalance: 245500,
    totalWon: 0
  });

  // 4. Spin History Log (Page 2 & Page 8)
  const [spinHistory, setSpinHistory] = useState([
    {
      spinId: '#8F2A-91C',
      timestamp: '11:20:00 AM',
      bet: 100,
      stops: [0, 0, 0],
      line: ['7', '7', '7'],
      multiplier: 1000,
      win: 100000,
      balance: 245500,
      winPattern: '7 7 7 (1000×)'
    }
  ]);

  // 5. Append-only Financial Ledger (Page 8 Specification)
  const [ledger, setLedger] = useState([
    {
      id: 'tx_init_01',
      type: 'DEPOSIT',
      amount: 145500,
      balanceAfter: 145500,
      ref: 'GATEWAY_DEP_1001',
      timestamp: '10:30:00 AM'
    },
    {
      id: 'tx_spin_01',
      type: 'BET_DEBIT',
      amount: 100,
      balanceAfter: 145400,
      ref: 'SPIN_#8F2A-91C',
      timestamp: '11:19:00 AM'
    },
    {
      id: 'tx_spin_02',
      type: 'WIN_CREDIT',
      amount: 100000,
      balanceAfter: 245400,
      ref: 'WIN_#8F2A-91C (1000×)',
      timestamp: '11:19:00 AM'
    }
  ]);

  // 6. Responsible Gaming Limits (Page 2 & 8)
  const [limits, setLimits] = useState({
    dailyDepositLimit: 50000,
    dailyLossLimit: 25000,
    sessionLimitMinutes: 60,
    sessionStartTime: 0,
    selfExcluded: false,
    coolOffUntil: null
  });

  // 7. KYC State (18+ Verification, Page 2 & 8)
  const [kyc, setKyc] = useState({
    status: 'Verified', // Verified by default for smooth demo play
    dob: '2000-01-15',
    country: 'International (Licensed)',
    verifiedAt: '2026-11-20'
  });

  // 8. Social Rooms / Lobbies (Pool A vs Pool B, Page 2 & 5)
  const [currentRoom, setCurrentRoom] = useState('Pool A');

  // 9. Admin GGR & RTP Metrics (Page 8)
  const [adminMetrics, setAdminMetrics] = useState({
    totalBets: 100,
    totalWins: 100000,
    spinsCount: 1,
    ggr: -99900,
    actualRtp: 1000.0,
    bankroll: 5500000
  });

  // 10. Active Modal Navigation
  const [activeModal, setActiveModal] = useState(null);

  // Sound toggle
  const [soundMuted, setSoundMuted] = useState(false);
  const toggleSound = () => {
    const muted = slotAudio.toggleMute();
    setSoundMuted(muted);
  };

  // Helper to adjust bet by steps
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

  // Execute Core Server-Authoritative Spin Cycle
  const spin = useCallback(() => {
    if (isSpinning) return false;

    // Responsible Gaming check
    if (limits.selfExcluded) {
      alert('Your account is in Self-Exclusion mode. Play is suspended.');
      return false;
    }
    if (limits.coolOffUntil && Date.now() < limits.coolOffUntil) {
      alert('Account in cool-off period until ' + new Date(limits.coolOffUntil).toLocaleTimeString());
      return false;
    }

    // Balance check
    if (balance < bet) {
      setActiveModal('wallet');
      return false;
    }

    // 1. Deduct Bet from balance (LEDGER: BET_DEBIT)
    const newBalAfterBet = balance - bet;
    setBalance(newBalAfterBet);

    // 2. CSPRNG calculates server outcome before animation starts (Spec Page 4)
    const result = executeSpin(bet);
    setLastSpinId(result.spinId);
    setLastSpinResult(result);

    // 3. Start Reel Animation with staggered stopping
    setIsSpinning(true);
    setReelSpinning([true, true, true]);
    slotAudio.playSpinClick();

    const timestampStr = new Date().toLocaleTimeString();

    // Ledger Debit entry
    const debitTx = {
      id: `tx_${Date.now()}_debit`,
      type: 'BET_DEBIT',
      amount: bet,
      balanceAfter: newBalAfterBet,
      ref: `SPIN_${result.spinId}`,
      timestamp: timestampStr
    };

    // Staggered Reel Stopping (Reel 1 at 900ms, Reel 2 at 1400ms, Reel 3 at 1900ms)
    setTimeout(() => {
      setReelSpinning(prev => [false, prev[1], prev[2]]);
      setStops(s => [result.stops[0], s[1], s[2]]);
      slotAudio.playReelStop(0);
    }, 900);

    setTimeout(() => {
      setReelSpinning(prev => [prev[0], false, prev[2]]);
      setStops(s => [s[0], result.stops[1], s[2]]);
      slotAudio.playReelStop(1);
    }, 1400);

    setTimeout(() => {
      setReelSpinning([false, false, false]);
      setStops(result.stops);
      setIsSpinning(false);
      slotAudio.playReelStop(2);

      // Handle Win Credit
      let finalBalance = newBalAfterBet;
      let winTx = null;

      if (result.isWin) {
        finalBalance = newBalAfterBet + result.win;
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

      // Update Ledger
      setLedger(prev => [winTx, debitTx, ...prev].filter(Boolean));

      // Append to Spin History Log
      setSpinHistory(prev => [
        {
          ...result,
          balance: finalBalance
        },
        ...prev.slice(0, 99) // keep recent 100 spins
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

      // Handle Auto-spin Progression
      setAutoSpin(curr => {
        if (!curr.active) return curr;

        // Check stop on win condition
        if (curr.stopOnWinLimit > 0 && result.win >= curr.stopOnWinLimit) {
          return { ...curr, active: false };
        }

        // Check stop on loss condition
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

    }, 1900);

    return true;
  }, [balance, bet, isSpinning, limits]);

  // Auto-spin ticker effect
  useEffect(() => {
    let timer;
    if (autoSpin.active && !isSpinning && autoSpin.spinsRemaining > 0 && balance >= bet) {
      timer = setTimeout(() => {
        spin();
      }, 700);
    }
    return () => clearTimeout(timer);
  }, [autoSpin, isSpinning, balance, bet, spin]);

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
  // Top row (-1), Centre payline (0), Bottom row (+1)
  const getVisibleReels = () => {
    return stops.map(stopIndex => {
      const top = (stopIndex - 1 + 32) % 32;
      const center = stopIndex;
      const bottom = (stopIndex + 1) % 32;
      return [REEL_STRIP[top], REEL_STRIP[center], REEL_STRIP[bottom]];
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
        reelSpinning,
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
        spin,
        startAutoSpin,
        stopAutoSpin,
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
