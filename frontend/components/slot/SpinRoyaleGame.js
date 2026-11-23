'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import {
  STRIP,
  formatCoins
} from '@/lib/slotMath';
import { slotAudio } from '@/lib/slotAudio';
import SymbolIcon from './SymbolIcon';
import RoyalLionCelebration from './RoyalLionCelebration';

// 7 loops of the 32-stop strip (224 cells total) guarantees continuous non-wrapping reel spin
const REEL_CELLS = Array.from({ length: 224 }, (_, i) => STRIP[i % 32]);

export default function SpinRoyaleGame() {
  const {
    balance,
    bet,
    lastWin,
    lastSpinId,
    lastSpinResult,
    isSpinning,
    stats,
    autoSpin,
    soundMuted,
    toggleSound,
    changeBet,
    setMaxBet,
    startSpin,
    completeSpin,
    startAutoSpin,
    stopAutoSpin,
    refillBalance,
    setActiveModal,
    allowedBets
  } = useSlotGame();

  const { user } = useAuth();

  // Internal visual reel positions (center payline stop indices [0..31])
  const [currentPos, setCurrentPos] = useState([14, 17, 10]);
  const [cellHeight, setCellHeight] = useState(88);
  const [reelSpinning, setReelSpinning] = useState([false, false, false]);
  const [hitReels, setHitReels] = useState([false, false, false]);
  const [customStatus, setCustomStatus] = useState(null);
  const statusMessage =
    customStatus ||
    (user ? 'Press SPIN or Spacebar to Play' : '👀 Guest Mode — Explore paytables & stats, or Sign In to Spin!');
  const [statusIsWin, setStatusIsWin] = useState(false);
  const [displayedWin, setDisplayedWin] = useState(0);

  // Royal Lion Win Celebration & Card Shake states
  const [showLionRoar, setShowLionRoar] = useState(false);
  const [lionData, setLionData] = useState(null);
  const [isCardShaking, setIsCardShaking] = useState(false);

  // Direct DOM refs for hardware-accelerated 60fps GPU translation
  const colRefs = useRef([null, null, null]);
  const machineRef = useRef(null);
  const reelsWindowRef = useRef(null);

  // ResizeObserver to ensure exact pixel alignment on all devices (mobile, tablet, laptop)
  useEffect(() => {
    const updateSize = () => {
      if (reelsWindowRef.current) {
        const height = reelsWindowRef.current.clientHeight;
        if (height > 60) {
          const h = Math.round(height / 3);
          setCellHeight(h);
        }
      }
    };

    updateSize();
    let ro = null;
    if (typeof window !== 'undefined' && 'ResizeObserver' in window && reelsWindowRef.current) {
      ro = new ResizeObserver(updateSize);
      ro.observe(reelsWindowRef.current);
    }
    window.addEventListener('resize', updateSize);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Initial alignment and alignment on resize
  useEffect(() => {
    [0, 1, 2].forEach((i) => {
      const col = colRefs.current[i];
      if (col) {
        const translateY = -(32 + currentPos[i] - 1) * cellHeight;
        col.style.transform = `translate3d(0, ${translateY}px, 0)`;
      }
    });
  }, [cellHeight, currentPos]);

  // Animate count-up for coin win counter
  const animateWinCount = (targetAmount) => {
    if (targetAmount <= 0) {
      setDisplayedWin(0);
      return;
    }
    const startTime = performance.now();
    const duration = 750;
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const step = (now) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      setDisplayedWin(Math.round(targetAmount * easeOut(elapsed)));
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayedWin(targetAmount);
      }
    };
    requestAnimationFrame(step);
  };

  /**
   * Continuous Multi-Rotation Reel Animation Physics
   * Uses cubic ease-out deceleration with staggered reel stops
   */
  const animateReelsToStops = useCallback((targetStops) => {
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return Promise.all(
      targetStops.map((targetStop, i) => {
        return new Promise((resolve) => {
          const col = colRefs.current[i];
          if (!col) {
            resolve();
            return;
          }

          const startStop = currentPos[i];
          const extraRotations = reduceMotion ? 0 : 32 * (2 + i);
          const delta = ((targetStop - startStop + 32) % 32) + extraRotations;
          const duration = reduceMotion ? 280 : 1000 + i * 450;
          const t0 = performance.now();

          // Base starting cell is (32 + startStop - 1)
          const startCell = 32 + startStop - 1;
          const endCell = startCell + delta;

          setReelSpinning((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });

          const frame = (now) => {
            const t = Math.min(1, (now - t0) / duration);
            const currentCellPos = startCell + delta * ease(t);
            const translateY = -currentCellPos * cellHeight;
            col.style.transform = `translate3d(0, ${translateY}px, 0)`;

            if (t < 1) {
              requestAnimationFrame(frame);
            } else {
              // Seamlessly snap to the normalized resting base without jump
              const finalTranslateY = -(32 + targetStop - 1) * cellHeight;
              col.style.transform = `translate3d(0, ${finalTranslateY}px, 0)`;

              setReelSpinning((prev) => {
                const next = [...prev];
                next[i] = false;
                return next;
              });

              slotAudio.playReelStop(i);
              resolve();
            }
          };

          requestAnimationFrame(frame);
        });
      })
    );
  }, [currentPos, cellHeight]);

  /**
   * Main Interactive Spin Handler
   */
  const handleSpin = useCallback(async () => {
    if (!user) {
      setActiveModal('auth_prompt');
      return;
    }

    if (isSpinning) return;

    // Reset previous win visuals
    setHitReels([false, false, false]);
    setStatusIsWin(false);
    setShowLionRoar(false);
    setCustomStatus('Spinning…');
    setDisplayedWin(0);

    const spinContext = startSpin();
    if (!spinContext) return;

    const { result, debitTx, balAfterBet } = spinContext;
    slotAudio.playSpinClick();

    // Run continuous multi-rotation physical reel deceleration
    await animateReelsToStops(result.stops);

    // Update current resting positions
    setCurrentPos(result.stops);

    // Complete transaction and calculate final wallet balance
    const finalBal = completeSpin(result, debitTx, balAfterBet);

    // Handle Win Celebrations & Hit Marking
    if (result.isWin && result.win > 0) {
      setStatusIsWin(true);
      setCustomStatus(
        result.type === 'THREE_OF_A_KIND'
          ? `${result.winPattern} · +${formatCoins(result.win)} Coins!`
          : `${result.winPattern} · +${formatCoins(result.win)} Coins`
      );
      animateWinCount(result.win);

      // 1. Pounce Impact: Shake the Spin Royale card
      setIsCardShaking(true);
      setTimeout(() => setIsCardShaking(false), 650);

      // 2. Summon Royal Lion: Jump on card & Roar
      setLionData({
        win: result.win,
        multiplier: result.multiplier,
        winPattern: result.winPattern
      });
      setShowLionRoar(true);

      // 3. Play synthesized Royal Lion Roar sound
      slotAudio.playLionRoar(result.multiplier);

      // Determine which reels won
      if (result.type === 'THREE_OF_A_KIND') {
        setHitReels([true, true, true]);
      } else if (result.type === 'PAIR') {
        setHitReels(result.line.map((sym) => sym === result.winningSymbol));
      } else if (result.type === 'TWO_CHERRIES') {
        setHitReels(result.line.map((sym) => sym === 'C'));
      }
    } else {
      setStatusIsWin(false);
      setShowLionRoar(false);
      setCustomStatus('No win this time. Try again!');
    }

    return { result, finalBal };
  }, [user, isSpinning, startSpin, animateReelsToStops, completeSpin, setActiveModal]);

  // Spacebar keyboard listener to trigger spin
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        if (!user) {
          setActiveModal('auth_prompt');
          return;
        }
        if (!isSpinning && !autoSpin.active) {
          handleSpin();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [user, isSpinning, autoSpin, handleSpin, setActiveModal]);

  // Auto-spin engine loop
  useEffect(() => {
    let timer;
    if (
      autoSpin.active &&
      !isSpinning &&
      !showLionRoar &&
      autoSpin.spinsRemaining > 0 &&
      balance >= bet
    ) {
      timer = setTimeout(async () => {
        await handleSpin();
      }, 700);
    }
    return () => clearTimeout(timer);
  }, [autoSpin, isSpinning, showLionRoar, balance, bet, handleSpin]);

  return (
    <div
      ref={machineRef}
      id="machine"
      className={`relative w-full max-w-4xl mx-auto rounded-3xl border transition-all duration-500 backdrop-blur-2xl p-3 sm:p-6 shadow-2xl overflow-hidden ${
        isCardShaking ? 'animate-card-shake' : ''
      } ${
        statusIsWin
          ? lastSpinResult?.multiplier >= 40
            ? 'border-amber-400 bg-slate-950/95 shadow-[0_0_50px_rgba(251,191,36,0.35)]'
            : 'border-cyan-400/60 bg-slate-950/95 shadow-[0_0_35px_rgba(34,211,238,0.25)]'
          : 'border-white/15 bg-slate-950/90'
      }`}
    >
      {/* Royal Lion Win Celebration Overlay */}
      {showLionRoar && lionData && (
        <RoyalLionCelebration
          win={lionData.win}
          multiplier={lionData.multiplier}
          winPattern={lionData.winPattern}
          onComplete={() => setShowLionRoar(false)}
        />
      )}
      {/* Top Header & Quick Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4 sm:mb-6">
        <div className="flex items-center gap-2.5">
          <div
            className={`h-3 w-3 rounded-full ${
              isSpinning
                ? 'bg-amber-400 animate-ping'
                : statusIsWin
                ? 'bg-emerald-400 animate-pulse'
                : 'bg-cyan-400'
            }`}
          />
          <h2 className="text-lg sm:text-2xl font-black tracking-widest text-white uppercase flex items-center gap-1.5">
            <span>SPIN</span>
            <span className="bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 bg-clip-text text-transparent">
              ROYALE
            </span>
          </h2>
        </div>

        {/* Quick Controls: Sound & Paytable */}
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 hover:text-white transition"
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>

          {/* Paytable Modal Quick Open */}
          <button
            onClick={() => setActiveModal('paytable')}
            aria-label="Game Paytable & Math Spec"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 hover:text-cyan-400 transition"
          >
            📜
          </button>
        </div>
      </div>

      {/* 3-Reel x 3-Row Physical Arcade Slot Viewport */}
      <div className="relative rounded-2xl border-2 border-purple-500/30 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-2 sm:p-4 shadow-inner mb-4">
        {/* Horizontal Payline Guide Indicators & Beam */}
        <div className="pointer-events-none absolute inset-x-0 top-1/3 bottom-1/3 border-y-2 border-cyan-400/80 bg-cyan-500/[0.08] shadow-[0_0_20px_rgba(34,211,238,0.25)] z-20 flex items-center justify-between px-1 sm:px-2">
          <div className="text-[8px] sm:text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-1 py-0.5 rounded bg-cyan-950/90 border border-cyan-400/60 shadow">
            PAYLINE ▶
          </div>
          <div className="text-[8px] sm:text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-1 py-0.5 rounded bg-cyan-950/90 border border-cyan-400/60 shadow">
            ◀ PAYLINE
          </div>
        </div>

        {/* 3 Reels Columns Container with 3D Cylindrical Perspective */}
        <div
          ref={reelsWindowRef}
          style={{ perspective: '900px' }}
          className="grid grid-cols-3 gap-2 sm:gap-4 relative z-10 h-64 sm:h-72 select-none overflow-hidden rounded-xl"
        >
          {[0, 1, 2].map((reelIndex) => {
            const isSpinningThis = reelSpinning[reelIndex];
            const isHit = hitReels[reelIndex];

            return (
              <div
                key={reelIndex}
                className="relative h-full w-full rounded-xl border border-white/10 bg-slate-950/95 overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.95)]"
              >
                {/* 3D Curved Cylindrical Drum Glass Overlay */}
                <div className="pointer-events-none absolute inset-0 z-20 rounded-xl reel-3d-cylinder" />

                {/* 3D Cylindrical Reflection Glare Arc */}
                <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 bg-gradient-to-b from-white/[0.02] via-white/[0.08] to-transparent z-20" />

                {/* Continuous Reel Strip Column */}
                <div
                  ref={(el) => {
                    colRefs.current[reelIndex] = el;
                  }}
                  className={`w-full will-change-transform ${
                    isSpinningThis ? 'blur-[1px]' : ''
                  }`}
                  style={{
                    transform: `translate3d(0, ${-(32 + currentPos[reelIndex] - 1) * cellHeight}px, 0)`,
                    transition: 'none'
                  }}
                >
                  {REEL_CELLS.map((symbol, cellIdx) => {
                    const isCenterCellInRest =
                      !isSpinningThis && cellIdx === 32 + currentPos[reelIndex];
                    const isCellHit = isCenterCellInRest && isHit;

                    return (
                      <div
                        key={cellIdx}
                        style={{ height: `${cellHeight}px` }}
                        className={`flex items-center justify-center p-2.5 transition-all duration-300 ${
                          isCellHit
                            ? 'scale-110 drop-shadow-[0_0_15px_rgba(251,191,36,0.9)] bg-amber-500/20 rounded-xl'
                            : ''
                        }`}
                      >
                        <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                          <SymbolIcon symbol={symbol} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Status Banner */}
      <div
        className={`mb-4 py-2 px-3 rounded-xl text-center text-xs sm:text-sm font-semibold transition-all duration-300 ${
          statusIsWin
            ? 'bg-amber-500/20 border border-amber-400/40 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)]'
            : isSpinning
            ? 'bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 animate-pulse'
            : 'bg-white/5 border border-white/10 text-slate-300'
        }`}
      >
        <span>{statusMessage}</span>
      </div>

      {/* Metrics Bar: WIN (COINS) & BALANCE (Page 2 Wireframe) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5">
        {/* Win Box */}
        <div className="rounded-xl sm:rounded-2xl border border-rose-500/30 bg-rose-950/20 p-3 text-center backdrop-blur-md">
          <div className="text-[10px] sm:text-xs uppercase tracking-wider text-rose-300/80 font-mono">
            WIN (COINS)
          </div>
          <div
            suppressHydrationWarning
            className={`text-xl sm:text-3xl font-black font-mono tracking-tight mt-0.5 transition-all ${
              statusIsWin ? 'text-amber-400 scale-105' : 'text-rose-400'
            }`}
          >
            {formatCoins(displayedWin > 0 ? displayedWin : lastWin)}
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5">
            ID: {lastSpinId}
          </div>
        </div>

        {/* Balance Box */}
        <div className="rounded-xl sm:rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-3 text-center backdrop-blur-md">
          <div className="text-[10px] sm:text-xs uppercase tracking-wider text-cyan-300/80 font-mono">
            WALLET BALANCE
          </div>
          <div
            suppressHydrationWarning
            className="text-xl sm:text-3xl font-black text-cyan-300 font-mono tracking-tight mt-0.5"
          >
            {formatCoins(balance)}
          </div>
          <div className="text-[10px] font-mono text-cyan-400 mt-0.5">
            {!user ? (
              <button
                onClick={() => setActiveModal('auth_prompt')}
                className="underline hover:text-cyan-200 font-bold"
              >
                Sign In to Activate Wallet
              </button>
            ) : balance < bet ? (
              <button
                onClick={() => refillBalance(10000)}
                className="underline hover:text-cyan-200 font-bold"
              >
                Refill 10,000 Coins
              </button>
            ) : (
              'Verified Demo Wallet'
            )}
          </div>
        </div>
      </div>

      {/* Primary Action Controls Hub: BET Selector, SPIN Button, MAX BET, AUTO */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md">
        {/* Bet Adjuster */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          <span className="text-xs uppercase font-mono text-slate-400 font-bold">
            BET:
          </span>
          <div className="flex items-center gap-1 bg-slate-950 border border-white/15 rounded-xl p-1">
            <button
              onClick={() => changeBet(-1)}
              disabled={isSpinning || autoSpin.active || allowedBets.indexOf(bet) <= 0}
              aria-label="Decrease Bet"
              className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 font-bold disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              −
            </button>
            <span
              suppressHydrationWarning
              className="px-3 min-w-[70px] text-center font-mono font-black text-white text-sm sm:text-base"
            >
              {formatCoins(bet)}
            </span>
            <button
              onClick={() => changeBet(1)}
              disabled={isSpinning || autoSpin.active || allowedBets.indexOf(bet) >= allowedBets.length - 1}
              aria-label="Increase Bet"
              className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 font-bold disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              +
            </button>
          </div>

          {/* Max Bet Button */}
          <button
            onClick={setMaxBet}
            disabled={isSpinning || autoSpin.active || bet === allowedBets[allowedBets.length - 1]}
            className="px-3 py-2 rounded-xl text-xs font-mono font-bold border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 disabled:opacity-30 transition"
          >
            MAX
          </button>
        </div>

        {/* Center SPIN Button (Prominent Arcade Tactile Action or Sign In Trigger) */}
        <div className="w-full sm:w-auto flex-1 max-w-xs flex justify-center">
          {!user ? (
            <button
              onClick={() => setActiveModal('auth_prompt')}
              className="btn-3d-spin w-full py-3.5 sm:py-4 px-6 rounded-2xl font-black text-sm sm:text-base tracking-widest uppercase transition-all duration-150 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 hover:from-amber-400 hover:via-rose-500 hover:to-cyan-400 text-white cursor-pointer shadow-lg shadow-rose-600/30"
            >
              <span>🔒</span>
              <span>SIGN IN TO PLAY</span>
            </button>
          ) : (
            <button
              onClick={handleSpin}
              disabled={isSpinning || autoSpin.active || balance < bet}
              className={`w-full py-3.5 sm:py-4 px-6 rounded-2xl font-black text-base sm:text-lg tracking-widest uppercase transition-all duration-150 flex items-center justify-center gap-2 ${
                isSpinning
                  ? 'bg-slate-800 text-slate-400 border border-white/10 cursor-not-allowed'
                  : balance < bet
                  ? 'bg-rose-900/60 border border-rose-500/40 text-rose-300 cursor-not-allowed'
                  : 'btn-3d-spin bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 hover:from-amber-400 hover:via-rose-500 hover:to-cyan-400 text-white cursor-pointer'
              }`}
            >
              {isSpinning ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  SPINNING…
                </span>
              ) : balance < bet ? (
                'INSUFFICIENT COINS'
              ) : (
                <span>SPIN</span>
              )}
            </button>
          )}
        </div>

        {/* Auto Spin Trigger */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {autoSpin.active ? (
            <button
              onClick={stopAutoSpin}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-mono text-xs font-bold border border-rose-500 bg-rose-600/30 text-rose-200 animate-pulse hover:bg-rose-600/40 transition"
            >
              STOP ({autoSpin.spinsRemaining})
            </button>
          ) : (
            <button
              onClick={() => {
                if (!user) {
                  setActiveModal('auth_prompt');
                  return;
                }
                setActiveModal('auto');
              }}
              disabled={isSpinning || (user && balance < bet)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-mono text-xs font-bold border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-500/10 disabled:opacity-30 transition"
            >
              AUTO SPINS
            </button>
          )}
        </div>
      </div>

      {/* Mini Session Tracker Footer */}
      <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
        <div>
          Spins: <span className="text-white font-bold">{stats.spins}</span> · Hits:{' '}
          <span className="text-emerald-400 font-bold">{stats.hits}</span> (
          {stats.spins > 0 ? ((stats.hits / stats.spins) * 100).toFixed(1) : '0.0'}%)
        </div>
        <div>
          Designed RTP:{' '}
          <span className="text-cyan-400 font-bold">85.00%</span>
          {stats.spins > 0 && (
            <span>
              {' '}
              · Your RTP:{' '}
              <span
                className={`font-bold ${
                  stats.wagered > 0 && stats.won >= stats.wagered
                    ? 'text-emerald-400'
                    : 'text-rose-400'
                }`}
              >
                {stats.wagered > 0 ? ((stats.won / stats.wagered) * 100).toFixed(1) : '0.0'}%
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
