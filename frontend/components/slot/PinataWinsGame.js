'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import PinataSymbolIcon from './PinataSymbols';
import { pinataAudio } from './PinataAudio';
import BigWinCelebrationModal from './BigWinCelebrationModal';
import { FreeSpinsIntroModal, FreeSpinsCollectModal } from './FreeSpinsModals';
import JackpotTickerStrip from './JackpotTickerStrip';
import Lion3DCharacter from './Lion3DCharacter';
import LionWinRoarOverlay from './LionWinRoarOverlay';
import { getGameById } from '@/lib/gamesCatalog';

// 5 Active Paylines on the 3x3 Grid
const PAYLINES_3X3 = [
  [[0, 0], [0, 1], [0, 2]], // Top Row
  [[1, 0], [1, 1], [1, 2]], // Middle Row
  [[2, 0], [2, 1], [2, 2]], // Bottom Row
  [[0, 0], [1, 1], [2, 2]], // Diagonal Top-Left -> Bottom-Right
  [[2, 0], [1, 1], [0, 2]]  // Diagonal Bottom-Left -> Top-Right
];

function extractGrid3x3(stops, reelStrips) {
  const grid = [];
  for (let r = 0; r < 3; r++) {
    const row = [];
    for (let c = 0; c < 3; c++) {
      row.push(reelStrips[c][(stops[c] + r) % 24]);
    }
    grid.push(row);
  }
  return grid;
}

function evaluateGrid3x3(grid, bet, payTable) {
  const wins = [];
  let spinPayout = 0;
  const topSym = Object.keys(payTable)[0] || 'SKULL';

  for (const line of PAYLINES_3X3) {
    const syms = line.map(([r, c]) => grid[r][c]);
    if (syms.includes('SCATTER')) continue;

    const nonWilds = syms.filter((s) => s !== 'WILD');
    const targetSym = nonWilds.length > 0 ? nonWilds[0] : topSym;
    const isMatch = nonWilds.every((s) => s === targetSym);

    if (isMatch && payTable[targetSym]) {
      const mult = payTable[targetSym];
      spinPayout += (bet / 3) * mult;
      for (const [r, c] of line) {
        wins.push({ row: r, col: c });
      }
    }
  }

  return { wins, spinPayout };
}

function cryptoRandomBytes(count) {
  const buf = new Uint8Array(count);
  if (typeof window !== 'undefined' && window.crypto) {
    window.crypto.getRandomValues(buf);
  } else {
    for (let i = 0; i < count; i++) buf[i] = Math.floor(Math.random() * 256);
  }
  return buf;
}

/**
 * Selects 3x3 reel stops respecting today's Win Feasibility percentage (Requirement 12)
 */
function pickFeasibilityStops(effectiveRtp, bet, reelStrips, payTable) {
  const rtp = Math.min(99, Math.max(50, Number(effectiveRtp) || 85));
  const targetHitProb = Math.max(0.16, Math.min(0.46, rtp / 220));
  const roll = cryptoRandomBytes(1)[0] / 256;
  const wantWin = roll < targetHitProb;

  let fallbackStops = null;
  for (let attempt = 0; attempt < 45; attempt++) {
    const bytes = cryptoRandomBytes(3);
    const stops = [bytes[0] % 24, bytes[1] % 24, bytes[2] % 24];
    if (!fallbackStops) fallbackStops = stops;

    const grid = extractGrid3x3(stops, reelStrips);
    const { spinPayout } = evaluateGrid3x3(grid, bet, payTable);
    if (wantWin && spinPayout > 0) return stops;
    if (!wantWin && spinPayout === 0) return stops;
  }

  return fallbackStops;
}

export default function PinataWinsGame() {
  const {
    activeGameId,
    balance,
    bet,
    changeBet,
    adjustBalance,
    processBetHouseSplit,
    recordSpinPayout,
    recordPinataSpin,
    executeServerSpin,
    applyServerSpinResult,
    collectServerFreeSpins,
    dailyFeasibility,
    autoSpin,
    setAutoSpin,
    stopAutoSpin,
    freeSpinsQuantity,
    updateFreeSpinsQuantity,
    setActiveModal
  } = useSlotGame();

  const currentGame = getGameById(activeGameId);
  const { reelStrips, payTable } = currentGame;

  const { user } = useAuth();

  // 3 Columns Reel Position Indices [0..23]
  const [currentStops, setCurrentStops] = useState([0, 6, 12]);
  const [cellHeight, setCellHeight] = useState(82);
  const [reelsSpinning, setReelsSpinning] = useState([false, false, false]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [turboMode, setTurboMode] = useState(false);

  // Free Spins auto-play toggle
  const [freeSpinsAutoPlaying, setFreeSpinsAutoPlaying] = useState(false);

  // Gold-Framed 3x3 Cells [row][col] with Multipliers
  const [goldFramed, setGoldFramed] = useState([
    [false, true, false],
    [false, false, false],
    [true, false, true]
  ]);
  const [goldMultipliers, setGoldMultipliers] = useState({
    '0-1': 2,
    '2-0': 5,
    '2-2': 8
  });

  // Winning Line Cells [{row, col}]
  const [winningCells, setWinningCells] = useState([]);
  const [displayedWin, setDisplayedWin] = useState(0);
  const [lastWin, setLastWin] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [floatingWin, setFloatingWin] = useState(null);

  // Configurable Free Spins Feature State
  const [freeSpins, setFreeSpins] = useState({
    active: false,
    remaining: 0,
    totalWon: 0,
    multiplier: 1,
    totalQuantity: 15
  });
  const [showFreeSpinsIntro, setShowFreeSpinsIntro] = useState(false);
  const [showFreeSpinsCollect, setShowFreeSpinsCollect] = useState(false);
  const [showBigWin, setShowBigWin] = useState(false);
  const [bigWinAmount, setBigWinAmount] = useState(0);

  // Synchronization refs to avoid stale closures in timeouts and async loops
  const freeSpinsRef = useRef(freeSpins);
  useEffect(() => {
    freeSpinsRef.current = freeSpins;
  }, [freeSpins]);

  const freeSpinsAutoRef = useRef(freeSpinsAutoPlaying);
  useEffect(() => {
    freeSpinsAutoRef.current = freeSpinsAutoPlaying;
  }, [freeSpinsAutoPlaying]);

  const autoSpinRef = useRef(autoSpin);
  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  const isSpinningRef = useRef(isSpinning);
  useEffect(() => {
    isSpinningRef.current = isSpinning;
  }, [isSpinning]);

  const turboModeRef = useRef(turboMode);
  useEffect(() => {
    turboModeRef.current = turboMode;
  }, [turboMode]);

  const autoSpinTimerRef = useRef(null);
  const handleSpinRef = useRef(null);

  // Kick off base auto-spin when started from AutoSpinModal
  useEffect(() => {
    if (autoSpin.active && autoSpin.spinsRemaining > 0 && !freeSpinsRef.current.active && !isSpinningRef.current) {
      clearTimeout(autoSpinTimerRef.current);
      autoSpinTimerRef.current = setTimeout(() => {
        if (autoSpinRef.current.active && !isSpinningRef.current && !freeSpinsRef.current.active) {
          handleSpinRef.current?.();
        }
      }, 150);
    }
  }, [autoSpin.active, autoSpin.spinsRemaining]);

  // Hardware-accelerated GPU translation refs (3 columns)
  const colRefs = useRef([null, null, null]);
  const reelsWindowRef = useRef(null);
  const earlyStopRef = useRef(false);

  // Responsive Cell Height calculation for 3 rows
  useEffect(() => {
    const updateSize = () => {
      if (reelsWindowRef.current) {
        const height = reelsWindowRef.current.clientHeight;
        if (height > 90) {
          setCellHeight(Math.round(height / 3));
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

  // Sync column positions when idle (never overwrite active spin animation)
  useEffect(() => {
    if (isSpinningRef.current) return;
    [0, 1, 2].forEach((colIdx) => {
      const col = colRefs.current[colIdx];
      if (col) {
        const translateY = -(24 + currentStops[colIdx]) * cellHeight;
        col.style.transform = `translate3d(0, ${translateY}px, 0)`;
      }
    });
  }, [cellHeight, currentStops]);

  // Clean unmount audio stop & auto-spin timer cleanup
  useEffect(() => {
    return () => {
      if (autoSpinTimerRef.current) {
        clearTimeout(autoSpinTimerRef.current);
      }
      pinataAudio.stopBgMusic();
    };
  }, []);

  // Immediate Early Stop when user taps STOP button
  const handleEarlyStop = useCallback(() => {
    earlyStopRef.current = true;
    pinataAudio.playStop();
  }, []);

  /**
   * Continuous 3-Column Reel Spinning Physics Animation (2–3 Seconds Spin)
   * Hardware-accelerated 60fps GPU translation with staggered stops:
   * Normal mode: 1900ms, 2250ms, 2600ms (2–3 seconds total)
   * Turbo mode: 1000ms, 1200ms, 1400ms
   */
  const animate3ColumnsToStops = useCallback((targetStops) => {
    earlyStopRef.current = false;
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    return Promise.all(
      targetStops.map((targetStop, colIdx) => {
        return new Promise((resolve) => {
          const col = colRefs.current[colIdx];
          if (!col) {
            resolve();
            return;
          }

          const startStop = currentStops[colIdx];
          // Must be an exact multiple of 24 so modulo-24 wrapping lands seamlessly on targetStop
          const extraRotations = turboMode ? (2 + colIdx) * 24 : (4 + colIdx) * 24;
          const delta = ((targetStop - startStop + 24) % 24) + extraRotations;
          const duration = turboMode ? 1000 + colIdx * 200 : 1900 + colIdx * 350;
          const t0 = performance.now();
          const startCell = 24 + startStop;

          setReelsSpinning((prev) => {
            const next = [...prev];
            next[colIdx] = true;
            return next;
          });

          const frame = (now) => {
            if (earlyStopRef.current) {
              const finalTranslateY = -(24 + targetStop) * cellHeight;
              col.style.transform = `translate3d(0, ${finalTranslateY}px, 0)`;
              setReelsSpinning((prev) => {
                const next = [...prev];
                next[colIdx] = false;
                return next;
              });
              pinataAudio.playStop();
              resolve();
              return;
            }

            const t = Math.min(1, (now - t0) / duration);
            const currentCellPos = startCell + delta * ease(t);
            // Wrap continuously inside Copy 2 (indices 24..47) so symbols are NEVER out of bounds
            const wrappedCellPos = 24 + (currentCellPos % 24);
            const translateY = -wrappedCellPos * cellHeight;
            col.style.transform = `translate3d(0, ${translateY}px, 0)`;

            if (t < 1) {
              requestAnimationFrame(frame);
            } else {
              const finalTranslateY = -(24 + targetStop) * cellHeight;
              col.style.transform = `translate3d(0, ${finalTranslateY}px, 0)`;

              setReelsSpinning((prev) => {
                const next = [...prev];
                next[colIdx] = false;
                return next;
              });

              pinataAudio.playStop();
              resolve();
            }
          };

          requestAnimationFrame(frame);
        });
      })
    );
  }, [currentStops, cellHeight, turboMode]);

  // Fast animated count-up for coin win counter
  const animateWinCount = useCallback((targetAmount) => {
    if (targetAmount <= 0) {
      setDisplayedWin(0);
      return;
    }
    if (turboMode) {
      setDisplayedWin(targetAmount);
      return;
    }
    const startTime = performance.now();
    const duration = 180;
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
  }, [turboMode]);

  /**
   * Main Spin Execution (3x3 Grid, 2–3s Physical Deceleration, Daily Feasibility Applied)
   */
  const handleSpin = useCallback(async () => {
    if (!user) {
      setActiveModal('auth_prompt');
      return;
    }

    if (isSpinningRef.current) return;
    const isFree = freeSpinsRef.current.active;
    if (!isFree && balance < bet) {
      stopAutoSpin();
      return;
    }

    setIsSpinning(true);
    isSpinningRef.current = true;
    earlyStopRef.current = false;
    setWinningCells([]);
    setFloatingWin(null);

    const activeMultForSpin = isFree ? freeSpinsRef.current.multiplier : (multiplier || 1);
    const serverData = await executeServerSpin({
      betAmount: isFree ? 0 : bet,
      isFreeSpin: isFree,
      multiplier: activeMultForSpin,
      gameId: currentGame.id,
      tableCode: currentGame.tableCode
    });

    // If offline/local mode: debit bet locally and split 20% to Owner / 80% to Pool
    if (!serverData && !isFree) {
      adjustBalance(-bet);
      processBetHouseSplit(bet);
    }

    pinataAudio.playSpin();

    // Use server-authoritative MongoDB stops if online, else local feasibility stops
    const targetStops = serverData?.stops || pickFeasibilityStops(dailyFeasibility?.effectiveRtp, bet, reelStrips, payTable);

    // Run continuous 3-column physical reel spinning deceleration (2–3s)
    await animate3ColumnsToStops(targetStops);

    setCurrentStops(targetStops);

    // Extract visible 3 rows x 3 columns grid symbols
    const visibleGrid = serverData?.grid || extractGrid3x3(targetStops, reelStrips);

    // Randomize gold frames and multipliers for this 3x3 spin
    const newGold = [];
    const newMults = {};
    const multValues = [2, 5, 8, 10];
    let scatterCount = 0;

    for (let r = 0; r < 3; r++) {
      const gRow = [];
      for (let c = 0; c < 3; c++) {
        const isGold = Math.random() < 0.22;
        gRow.push(isGold);
        if (isGold) {
          newMults[`${r}-${c}`] = multValues[Math.floor(Math.random() * multValues.length)];
        }
        if (visibleGrid[r][c] === 'SCATTER') {
          scatterCount++;
        }
      }
      newGold.push(gRow);
    }
    setGoldFramed(newGold);
    setGoldMultipliers(newMults);

    // Evaluate 5 Paylines across 3x3 Grid
    const evalLocal = serverData
      ? { wins: serverData.wins || [], spinPayout: serverData.winAmount || 0 }
      : evaluateGrid3x3(visibleGrid, bet, payTable);
    const { wins, spinPayout } = evalLocal;

    let finalWin = 0;
    let isBigWin = false;

    if (spinPayout > 0) {
      setWinningCells(wins);
      const activeMult = activeMultForSpin;
      finalWin = serverData ? serverData.winAmount : Math.round(spinPayout * activeMult);

      setLastWin(finalWin);
      animateWinCount(finalWin);
      pinataAudio.playWin();

      setFloatingWin({
        amount: finalWin,
        mult: activeMult
      });
      setTimeout(() => setFloatingWin(null), 2900);

      if (isFree) {
        const nextMult = Math.min(100, freeSpinsRef.current.multiplier + 1);
        const nextTotal = freeSpinsRef.current.totalWon + finalWin;
        setMultiplier(nextMult);
        setFreeSpins((prev) => ({
          ...prev,
          multiplier: nextMult,
          totalWon: nextTotal
        }));
        freeSpinsRef.current = {
          ...freeSpinsRef.current,
          multiplier: nextMult,
          totalWon: nextTotal
        };
      } else if (!serverData) {
        adjustBalance(finalWin);
        recordSpinPayout(finalWin);
      }

      if (finalWin >= bet * 10 || finalWin >= 500) {
        isBigWin = true;
        setBigWinAmount(finalWin);
        pinataAudio.playBigWinVoice();
        setTimeout(() => setShowBigWin(true), 700);
      }
    } else {
      setDisplayedWin(0);
    }

    let remainingAfterThisSpin = 0;
    if (isFree) {
      remainingAfterThisSpin = Math.max(0, freeSpinsRef.current.remaining - 1);
      setFreeSpins((prev) => ({
        ...prev,
        remaining: remainingAfterThisSpin
      }));
      freeSpinsRef.current = {
        ...freeSpinsRef.current,
        remaining: remainingAfterThisSpin
      };
    }

    setIsSpinning(false);
    isSpinningRef.current = false;

    const activeMultUsed = activeMultForSpin;
    const computedBalAfter = serverData
      ? serverData.balanceAfter
      : isFree
      ? balance
      : Math.max(0, balance - bet + finalWin);

    if (serverData) {
      applyServerSpinResult(serverData, bet, isFree);
    } else {
      recordPinataSpin({
        betAmount: isFree ? 0 : bet,
        winAmount: finalWin,
        multiplier: activeMultUsed,
        stops: targetStops,
        line: visibleGrid[1] || [],
        balanceAfter: computedBalAfter,
        winPattern: finalWin > 0 ? (isFree ? 'Free Spins Hit' : '3x3 Payline Win') : 'No Win',
        gameName: currentGame.displayName,
        tableCode: currentGame.tableCode
      });
    }

    // Free Spins Trigger if 3 Scatters landed in base game
    if (scatterCount >= 3 && !isFree) {
      stopAutoSpin();
      pinataAudio.playFreeSpinsIntro();
      setTimeout(() => {
        setShowFreeSpinsIntro(true);
      }, 600);
      return;
    }

    // Sequential Auto-Run
    if (isFree) {
      if (remainingAfterThisSpin <= 0) {
        setFreeSpinsAutoPlaying(false);
        freeSpinsAutoRef.current = false;
        setTimeout(() => {
          pinataAudio.stopBgMusic();
          setShowFreeSpinsCollect(true);
        }, 800);
      } else if (freeSpinsAutoRef.current && !isBigWin) {
        const nextDelay = turboModeRef.current ? 150 : 300;
        clearTimeout(autoSpinTimerRef.current);
        autoSpinTimerRef.current = setTimeout(() => {
          if (freeSpinsAutoRef.current && freeSpinsRef.current.active && freeSpinsRef.current.remaining > 0) {
            handleSpinRef.current?.();
          }
        }, nextDelay);
      }
    } else if (autoSpinRef.current.active) {
      const currAuto = autoSpinRef.current;
      const hitWinLimit = currAuto.stopOnWinLimit > 0 && finalWin >= currAuto.stopOnWinLimit;
      const hitLossLimit = currAuto.stopOnLossLimit > 0 && (currAuto.startBalance - computedBalAfter) >= currAuto.stopOnLossLimit;
      const nextRemaining = currAuto.spinsRemaining - 1;

      if (nextRemaining <= 0 || computedBalAfter < bet || hitWinLimit || hitLossLimit) {
        stopAutoSpin();
      } else {
        setAutoSpin((curr) => ({ ...curr, spinsRemaining: nextRemaining }));
        if (!isBigWin) {
          const nextDelay = turboModeRef.current ? 180 : 320;
          clearTimeout(autoSpinTimerRef.current);
          autoSpinTimerRef.current = setTimeout(() => {
            if (autoSpinRef.current.active && autoSpinRef.current.spinsRemaining > 0) {
              handleSpinRef.current?.();
            }
          }, nextDelay);
        }
      }
    }
  }, [user, balance, bet, multiplier, dailyFeasibility?.effectiveRtp, currentGame.id, currentGame.displayName, currentGame.tableCode, reelStrips, payTable, animate3ColumnsToStops, adjustBalance, processBetHouseSplit, recordSpinPayout, recordPinataSpin, executeServerSpin, applyServerSpinResult, setActiveModal, animateWinCount, setAutoSpin, stopAutoSpin]);

  useEffect(() => {
    handleSpinRef.current = handleSpin;
  }, [handleSpin]);

  const triggerFreeSpinsFeature = () => {
    if (!user) {
      setActiveModal('auth_prompt');
      return;
    }
    if (isSpinning || freeSpins.active) return;
    pinataAudio.playFreeSpinsIntro();
    setShowFreeSpinsIntro(true);
  };

  const startFreeSpinsSequence = (chosenQty) => {
    const qty = updateFreeSpinsQuantity(chosenQty || freeSpinsQuantity);
    setShowFreeSpinsIntro(false);
    pinataAudio.playBgMusic();
    const initialFS = {
      active: true,
      remaining: qty,
      totalWon: 0,
      multiplier: 2,
      totalQuantity: qty
    };
    setFreeSpins(initialFS);
    freeSpinsRef.current = initialFS;
    setMultiplier(2);
    setFreeSpinsAutoPlaying(true);
    freeSpinsAutoRef.current = true;

    clearTimeout(autoSpinTimerRef.current);
    autoSpinTimerRef.current = setTimeout(() => {
      handleSpinRef.current?.();
    }, 300);
  };

  const collectFreeSpins = () => {
    pinataAudio.playCollectVoice();
    setShowFreeSpinsCollect(false);
    if (freeSpins.totalWon > 0) {
      adjustBalance(freeSpins.totalWon);
      recordSpinPayout(freeSpins.totalWon);
      collectServerFreeSpins(freeSpins.totalWon);
    }
    const resetFS = {
      active: false,
      remaining: 0,
      totalWon: 0,
      multiplier: 1,
      totalQuantity: freeSpinsQuantity
    };
    setFreeSpins(resetFS);
    freeSpinsRef.current = resetFS;
    setMultiplier(1);
    setFreeSpinsAutoPlaying(false);
    freeSpinsAutoRef.current = false;
  };

  const handleCollectBigWin = () => {
    setShowBigWin(false);
    if (freeSpinsRef.current.active && freeSpinsAutoRef.current) {
      const delay = turboModeRef.current ? 250 : 450;
      clearTimeout(autoSpinTimerRef.current);
      autoSpinTimerRef.current = setTimeout(() => {
        if (freeSpinsAutoRef.current && !isSpinningRef.current) {
          handleSpinRef.current?.();
        }
      }, delay);
    } else if (!freeSpinsRef.current.active && autoSpinRef.current.active) {
      const delay = turboModeRef.current ? 250 : 450;
      clearTimeout(autoSpinTimerRef.current);
      autoSpinTimerRef.current = setTimeout(() => {
        if (autoSpinRef.current.active && !isSpinningRef.current) {
          handleSpinRef.current?.();
        }
      }, delay);
    }
  };

  const toggleFreeSpinsAuto = () => {
    if (freeSpinsAutoPlaying) {
      setFreeSpinsAutoPlaying(false);
      freeSpinsAutoRef.current = false;
      clearTimeout(autoSpinTimerRef.current);
    } else {
      setFreeSpinsAutoPlaying(true);
      freeSpinsAutoRef.current = true;
      if (!isSpinning && freeSpins.remaining > 0) {
        handleSpinRef.current?.();
      }
    }
  };

  const toggleBaseAutoSpin = () => {
    if (!user) {
      setActiveModal('auth_prompt');
      return;
    }
    if (autoSpin.active) {
      stopAutoSpin();
      clearTimeout(autoSpinTimerRef.current);
    } else {
      setActiveModal('autospin');
    }
  };

  const handleSpinButtonClick = () => {
    if (!user) {
      setActiveModal('auth_prompt');
      return;
    }
    if (isSpinning) {
      handleEarlyStop();
      return;
    }
    if (freeSpins.active) {
      setFreeSpinsAutoPlaying(true);
      freeSpinsAutoRef.current = true;
      handleSpinRef.current?.();
    } else {
      handleSpinRef.current?.();
    }
  };

  const innerTheme = currentGame.theme?.inner || {};
  const cardTheme = currentGame.theme?.card || {};
  const flagPalette = innerTheme.flags || ['#f59e0b', '#ec4899', '#06b6d4', '#10b981', '#eab308'];
  const flags = [...flagPalette, ...flagPalette].slice(0, 7);

  return (
    <div
      style={{
        background: innerTheme.cabinetInnerCss || undefined,
        borderColor: innerTheme.cabinetBorderHex || undefined
      }}
      className={`relative w-full max-w-sm sm:max-w-md mx-auto select-none rounded-[32px] border-4 ${innerTheme.cabinetInner || 'border-amber-500/70 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 shadow-[0_0_50px_rgba(245,158,11,0.35)]'} p-2 sm:p-3 overflow-hidden font-sans`}
    >
      {/* Full-Body 4-Legged 3D Animal Leaps Outside & Celebrates on Any Win */}
      {floatingWin && !showBigWin && (
        <LionWinRoarOverlay
          animal={currentGame.animal}
          roarLabel={currentGame.soundLabel}
          winAmount={floatingWin.amount}
          mult={floatingWin.mult}
          onDismiss={() => setFloatingWin(null)}
        />
      )}

      {showBigWin && (
        <BigWinCelebrationModal
          animal={currentGame.animal}
          roarLabel={currentGame.soundLabel}
          winAmount={bigWinAmount}
          onCollect={handleCollectBigWin}
        />
      )}

      {showFreeSpinsIntro && (
        <FreeSpinsIntroModal
          quantity={freeSpinsQuantity}
          onChangeQuantity={updateFreeSpinsQuantity}
          onStart={startFreeSpinsSequence}
        />
      )}

      {showFreeSpinsCollect && (
        <FreeSpinsCollectModal
          quantity={freeSpins.totalQuantity || freeSpinsQuantity}
          totalWon={freeSpins.totalWon}
          onCollect={collectFreeSpins}
        />
      )}

      {/* Top Section: Hanging Festive Flags & 3D Game Mascot */}
      <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-b ${innerTheme.headerPanel || 'from-amber-950/70 via-slate-950/80 to-slate-950/90 border-amber-500/30'} border p-2 mb-2 shadow-inner`}>
        <div className="absolute inset-x-0 top-0 flex justify-around px-1 pointer-events-none z-10">
          {flags.map((color, i) => (
            <div
              key={i}
              className="w-4 sm:w-5 h-3 sm:h-4"
              style={{
                backgroundColor: color,
                clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
                opacity: 0.85
              }}
            />
          ))}
        </div>

        {/* Top Header Bar: Game Name & Live Wallet Balance Pill */}
        <div className="relative z-20 flex items-center justify-between px-2 pt-1 pb-1">
          <div className="flex items-center gap-1.5">
            <span className={`text-xs sm:text-sm font-black tracking-wider ${innerTheme.headerTitle || 'text-amber-300'} font-mono uppercase drop-shadow`}>
              {currentGame.icon} {currentGame.displayName}
            </span>
          </div>

          <div className={`flex items-center gap-1 rounded-full border ${innerTheme.multBadge || 'border-amber-400/50 bg-amber-950/80 text-amber-300'} px-2.5 py-0.5 text-xs font-mono font-bold shadow`}>
            <span>🪙</span>
            <span suppressHydrationWarning>{formatCoins(balance)}</span>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-center pt-1 pb-1">
          <Lion3DCharacter
            animal={currentGame.animal}
            roarLabel={currentGame.soundLabel}
            cardTheme={cardTheme}
            variant="mascot"
            interactive={true}
            isWinning={Boolean(floatingWin)}
            multiplier={freeSpins.active ? freeSpins.multiplier : multiplier}
          />
          <div className={`mt-1 px-3 py-0.5 rounded-full border ${innerTheme.multBadge || 'border-amber-400/60 bg-amber-950/80 text-amber-300'} shadow`}>
            <span className="text-xs sm:text-sm font-black font-mono drop-shadow">
              MULTIPLIER: x{freeSpins.active ? freeSpins.multiplier : multiplier}
            </span>
          </div>
        </div>
      </div>

      {/* 4-Tier Progressive Jackpot Tickers */}
      <JackpotTickerStrip className="mb-2 scale-95" />

      {/* 3-Column x 3-Row Continuous Physical Reel Viewport */}
      <div className={`relative rounded-2xl border-2 ${innerTheme.reelFrame || 'border-amber-500/40 bg-slate-950'} p-2 sm:p-2.5 shadow-inner mb-2.5 overflow-hidden`}>
        {floatingWin && (
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-40 flex items-center justify-center">
            <div className="animate-float-win-pill px-4 py-1.5 rounded-full border-2 border-amber-300 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 text-white font-black font-mono text-sm sm:text-base shadow-[0_0_25px_rgba(251,191,36,0.95)]">
              WIN +{formatCoins(floatingWin.amount)}! {floatingWin.mult > 1 ? `(x${floatingWin.mult})` : ''}
            </div>
          </div>
        )}

        {/* 3 Columns x 3 Rows Container */}
        <div
          ref={reelsWindowRef}
          style={{ height: `${cellHeight * 3}px` }}
          className="grid grid-cols-3 gap-2 relative z-10 select-none overflow-hidden rounded-xl bg-slate-950/95"
        >
          {[0, 1, 2].map((colIdx) => {
            const isColSpinning = reelsSpinning[colIdx];
            const strip = reelStrips[colIdx];
            const loopStrip = [...strip, ...strip, ...strip];

            return (
              <div
                key={colIdx}
                className="relative h-full w-full rounded-xl border border-white/10 bg-slate-900/70 overflow-hidden shadow-[inset_0_0_16px_rgba(0,0,0,0.9)]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 bg-gradient-to-b from-white/[0.02] via-white/[0.06] to-transparent z-20" />

                <div
                  ref={(el) => {
                    colRefs.current[colIdx] = el;
                  }}
                  className={`w-full will-change-transform ${
                    isColSpinning ? 'blur-[0.6px]' : ''
                  }`}
                >
                  {loopStrip.map((symbol, cellIdx) => {
                    const visibleRow = cellIdx - (24 + currentStops[colIdx]);
                    const isVisible = visibleRow >= 0 && visibleRow < 3;
                    const isGold = isVisible && goldFramed[visibleRow] && goldFramed[visibleRow][colIdx];
                    const isWinning = isVisible && winningCells.some((c) => c.row === visibleRow && c.col === colIdx);
                    const multVal = isGold ? goldMultipliers[`${visibleRow}-${colIdx}`] : null;

                    return (
                      <div
                        key={cellIdx}
                        style={{ height: `${cellHeight}px` }}
                        className={`relative flex items-center justify-center p-1.5 transition-all duration-200 ${
                          isWinning
                            ? 'scale-105 drop-shadow-[0_0_15px_rgba(251,191,36,1)]'
                            : ''
                        }`}
                      >
                        {isGold && (
                          <div className="pointer-events-none absolute inset-1 rounded-xl border border-amber-400 bg-amber-400/10 z-20 shadow-[0_0_8px_rgba(251,191,36,0.4)]">
                            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-amber-200" />
                            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-amber-200" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-amber-200" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-amber-200" />
                            {multVal && (
                              <div className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-rose-600/90 text-[8px] font-black font-mono text-white">
                                x{multVal}
                              </div>
                            )}
                          </div>
                        )}

                        {isWinning && (
                          <div className="pointer-events-none absolute inset-0.5 rounded-xl border-2 animate-gold-frame z-30" />
                        )}

                        <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                          <PinataSymbolIcon symbol={symbol} />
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

      {/* 15 Free Spins Banner */}
      {freeSpins.active && (
        <div className="mb-2 py-2 px-3 rounded-2xl bg-gradient-to-r from-rose-950 via-slate-900 to-amber-950 border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.35)] flex items-center justify-between select-none">
          <div className="flex items-center gap-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-amber-400 animate-bulb" style={{ animationDelay: `${i * 150}ms` }} />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black font-mono text-amber-300 uppercase">
              {freeSpins.remaining === 1 ? 'LAST FREE SPIN' : 'REMAINING FREE SPINS'}
            </span>
            <span className="text-base font-black font-mono text-white bg-amber-500/30 px-2 py-0.5 rounded border border-amber-400">
              {freeSpins.remaining}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-amber-400 animate-bulb" style={{ animationDelay: `${(3 - i) * 150}ms` }} />
            ))}
          </div>
        </div>
      )}

      {/* Feature Buy Button */}
      <div className="flex justify-center mb-2">
        <button
          onClick={triggerFreeSpinsFeature}
          disabled={isSpinning || freeSpins.active}
          className="px-4 py-1.5 rounded-xl text-xs font-mono font-black border-2 border-amber-700/80 bg-gradient-to-b from-amber-900 via-yellow-950 to-amber-950 text-amber-200 shadow-md hover:brightness-125 disabled:opacity-40 transition cursor-pointer flex items-center gap-1.5"
          title="Trigger 15 Free Spins Feature"
        >
          <span>⚡</span>
          <span>Feature Buy</span>
        </button>
      </div>

      {/* Theme Win Box */}
      <div className={`relative rounded-2xl border-2 ${innerTheme.winBox || 'border-amber-400/90 bg-gradient-to-b from-amber-950/40 via-purple-950 to-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.3)]'} p-2.5 text-center mb-2.5`}>
        <div className="pointer-events-none absolute top-1.5 left-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
        <div className="pointer-events-none absolute top-1.5 right-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
        <div className="pointer-events-none absolute bottom-1.5 left-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
        <div className="pointer-events-none absolute bottom-1.5 right-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]" />

        <div className={`text-[10px] uppercase font-mono tracking-widest ${innerTheme.headerTitle || 'text-amber-300'} font-bold`}>
          {freeSpins.active ? 'TOTAL BONUS WIN' : 'WIN (COINS)'}
        </div>
        <div className={`text-2xl sm:text-3xl font-black font-mono ${innerTheme.winValue || 'text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.85)]'} tracking-tight mt-0.5`}>
          {formatCoins(displayedWin > 0 ? displayedWin : lastWin)}
        </div>
      </div>

      {/* Bottom Action Controls */}
      <div className="flex items-center justify-between gap-1.5 sm:gap-2 p-2 rounded-2xl border border-white/10 bg-slate-950">
        <div className="flex items-center gap-1 bg-slate-900 border border-white/10 rounded-xl p-1">
          <button
            onClick={() => changeBet(-1)}
            disabled={isSpinning || freeSpins.active}
            className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 text-white font-black text-sm disabled:opacity-30 transition cursor-pointer"
          >
            −
          </button>
          <div className="flex flex-col items-center px-1 min-w-[52px] sm:min-w-[58px]">
            <span className="text-[8px] font-mono text-slate-400 uppercase font-bold">TOTAL BET</span>
            <span className="text-xs sm:text-sm font-mono font-black text-white">{formatCoins(bet)}</span>
          </div>
          <button
            onClick={() => changeBet(1)}
            disabled={isSpinning || freeSpins.active}
            className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 text-white font-black text-sm disabled:opacity-30 transition cursor-pointer"
          >
            +
          </button>
        </div>

        <button
          onClick={() => setTurboMode(!turboMode)}
          className={`h-10 px-2 sm:px-2.5 rounded-xl border flex flex-col items-center justify-center font-mono font-black text-[9px] transition cursor-pointer ${
            turboMode
              ? 'border-cyan-400 bg-cyan-950 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.6)]'
              : 'border-white/10 bg-slate-900 text-slate-400 hover:text-white'
          }`}
          title="Toggle Fast Turbo Spin"
        >
          <span className="text-xs">⚡</span>
          <span>{turboMode ? 'TURBO' : '1.0X'}</span>
        </button>

        <button
          onClick={freeSpins.active ? toggleFreeSpinsAuto : toggleBaseAutoSpin}
          className={`h-10 px-2 sm:px-2.5 rounded-xl border flex flex-col items-center justify-center font-mono font-black text-[9px] transition cursor-pointer ${
            freeSpins.active
              ? freeSpinsAutoPlaying
                ? 'border-amber-400 bg-amber-950 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.6)] animate-pulse'
                : 'border-amber-500/50 bg-slate-900 text-amber-400/80 hover:text-amber-300'
              : autoSpin.active && autoSpin.spinsRemaining > 0
              ? 'border-emerald-400 bg-emerald-950 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.6)] animate-pulse'
              : 'border-white/10 bg-slate-900 text-slate-400 hover:text-white'
          }`}
          title={freeSpins.active ? 'Toggle Free Spins Auto Run' : autoSpin.active ? 'Stop Auto-Spin' : 'Choose Auto-Spin Quantity'}
        >
          <span className="text-xs">{freeSpins.active ? '🎰' : '🔄'}</span>
          <span>
            {freeSpins.active
              ? freeSpinsAutoPlaying
                ? `AUTO ${freeSpins.remaining}`
                : 'PAUSED'
              : autoSpin.active && autoSpin.spinsRemaining > 0
              ? `STOP ${autoSpin.spinsRemaining}`
              : 'AUTO'}
          </span>
        </button>

        <div className="flex-shrink-0">
          {!user ? (
            <button
              onClick={() => setActiveModal('auth_prompt')}
              className="h-14 w-14 rounded-full font-black text-[10px] uppercase bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-lg flex items-center justify-center text-center p-1 cursor-pointer"
            >
              SIGN IN
            </button>
          ) : isSpinning ? (
            <button
              onClick={handleEarlyStop}
              className="h-14 w-14 rounded-full font-black text-xs uppercase bg-gradient-to-r from-purple-800 via-rose-700 to-amber-600 border-2 border-amber-300 text-white shadow-[0_0_25px_rgba(245,158,11,0.9)] animate-pulse flex flex-col items-center justify-center cursor-pointer hover:scale-105 active:scale-95"
              title="Tap to Stop Reels Immediately"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300 animate-ping mb-0.5" />
              <span>STOP</span>
            </button>
          ) : freeSpins.active ? (
            <button
              onClick={handleSpinButtonClick}
              className="h-14 w-14 rounded-full font-black text-xs uppercase flex flex-col items-center justify-center transition cursor-pointer bg-gradient-to-r from-rose-500 via-amber-500 to-yellow-400 border-2 border-amber-200 text-slate-950 shadow-[0_0_30px_rgba(251,191,36,0.9)] hover:scale-105 active:scale-95"
              title="Click to Run Free Spins"
            >
              <span className="text-[10px] leading-tight font-black">{freeSpinsAutoPlaying ? 'AUTO' : 'SPIN'}</span>
              <span className="text-[9px] font-mono font-bold leading-none">{freeSpins.remaining} left</span>
            </button>
          ) : (
            <button
              onClick={handleSpinButtonClick}
              disabled={balance < bet}
              style={balance >= bet && innerTheme.spinBtnCss ? { background: innerTheme.spinBtnCss } : undefined}
              className={`h-14 w-14 rounded-full font-black text-sm uppercase flex items-center justify-center transition cursor-pointer ${
                balance < bet
                  ? 'bg-rose-900/60 border border-rose-500/40 text-rose-300 cursor-not-allowed'
                  : `${innerTheme.spinBtn || 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 border-2 border-amber-200 text-slate-950 shadow-[0_0_30px_rgba(251,191,36,0.8)]'} hover:scale-105 active:scale-95`
              }`}
            >
              {balance < bet ? (
                <span className="text-[9px] leading-tight">LOW COINS</span>
              ) : (
                <span>SPIN</span>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
