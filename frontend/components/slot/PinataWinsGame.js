'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { pinataAudio } from './PinataAudio';
import BigWinCelebrationModal from './BigWinCelebrationModal';
import { FreeSpinsIntroModal, FreeSpinsCollectModal } from './FreeSpinsModals';
import LionWinRoarOverlay from './LionWinRoarOverlay';
import VideoGameLayout from './VideoGameLayout';
import { getGameById } from '@/lib/gamesCatalog';

const PAYLINES_3X3 = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[2, 0], [1, 1], [0, 2]]
];

const PAYLINES_5X5 = [
  [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]],
  [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]],
  [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],
  [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4]],
  [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]],
  [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
  [[4, 0], [3, 1], [2, 2], [1, 3], [0, 4]],
  [[0, 0], [1, 1], [2, 2], [1, 3], [0, 4]],
  [[4, 0], [3, 1], [2, 2], [3, 3], [4, 4]]
];

function extractGrid(stops, reelStrips, gridSize = 3) {
  const size = gridSize === 5 ? 5 : 3;
  const grid = [];
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) {
      const strip = reelStrips[c] || reelStrips[c % reelStrips.length];
      row.push(strip[(stops[c] + r) % 24]);
    }
    grid.push(row);
  }
  return grid;
}

function evaluateGrid(grid, bet, payTable, gridSize = 3) {
  const size = gridSize === 5 ? 5 : 3;
  const wins = [];
  let spinPayout = 0;
  const topSym = Object.keys(payTable)[0] || 'SKULL';

  if (size === 3) {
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

  for (const line of PAYLINES_5X5) {
    const syms = line.map(([r, c]) => grid[r][c]);
    if (syms[0] === 'SCATTER') continue;
    const targetSym = syms.find((s) => s !== 'WILD' && s !== 'SCATTER') || topSym;
    let streak = 0;
    for (const s of syms) {
      if (s === 'SCATTER') break;
      if (s === 'WILD' || s === targetSym) {
        streak++;
      } else {
        break;
      }
    }
    if (streak >= 3 && payTable[targetSym]) {
      const multScale = streak === 5 ? 2.5 : streak === 4 ? 1.6 : 1;
      spinPayout += (bet / 5) * payTable[targetSym] * multScale;
      for (let i = 0; i < streak; i++) {
        const [r, c] = line[i];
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

function countScattersInGrid(grid) {
  let count = 0;
  for (const row of grid) {
    for (const sym of row) {
      if (sym === 'SCATTER') count++;
    }
  }
  return count;
}

function pickFeasibilityStops(effectiveRtp, bet, reelStrips, payTable, gridSize = 3, forceNoWin = false) {
  const size = gridSize === 5 ? 5 : 3;
  const rtp = Math.min(99, Math.max(50, Number(effectiveRtp) || 85));
  const targetHitProb = Math.max(0.16, Math.min(0.46, rtp / 220));
  const roll = cryptoRandomBytes(1)[0] / 256;
  const wantWin = forceNoWin ? false : roll < targetHitProb;
  const maxAttempts = forceNoWin ? 120 : 45;

  let fallbackStops = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const bytes = cryptoRandomBytes(size);
    const stops = Array.from({ length: size }, (_, i) => bytes[i] % 24);
    if (!fallbackStops) fallbackStops = stops;

    const grid = extractGrid(stops, reelStrips, size);
    const { spinPayout } = evaluateGrid(grid, bet, payTable, size);
    if (forceNoWin) {
      if (spinPayout === 0 && countScattersInGrid(grid) < 3) return stops;
      continue;
    }
    if (wantWin && spinPayout > 0) return stops;
    if (!wantWin && spinPayout === 0) return stops;
  }

  if (forceNoWin) {
    for (let s0 = 0; s0 < 24; s0++) {
      for (let s1 = 0; s1 < 24; s1++) {
        const stops = size === 5
          ? [s0, s1, (s0 + 3) % 24, (s1 + 7) % 24, (s0 + s1 + 11) % 24]
          : [s0, s1, (s0 + s1 + 5) % 24];
        const grid = extractGrid(stops, reelStrips, size);
        const { spinPayout } = evaluateGrid(grid, bet, payTable, size);
        if (spinPayout === 0 && countScattersInGrid(grid) < 3) return stops;
      }
    }
  }

  return fallbackStops;
}

function buildDefaultGoldGrid(size = 5) {
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => (r === 0 && c === 1) || (r === 2 && c % 2 === 0))
  );
}

export default function PinataWinsGame() {
  const {
    activeGameId,
    balance,
    bet,
    changeBet,
    allowedBets,
    adjustBalance,
    processBetHouseSplit,
    recordSpinPayout,
    recordPinataSpin,
    executeServerSpin,
    applyServerSpinResult,
    collectServerFreeSpins,
    dailyFeasibility,
    isNoWinToday,
    autoSpin,
    setAutoSpin,
    stopAutoSpin,
    freeSpinsQuantity,
    updateFreeSpinsQuantity,
    setActiveModal
  } = useSlotGame();

  const currentGame = getGameById(activeGameId);
  const { reelStrips, payTable } = currentGame;
  const gridSize = currentGame.gridSize === 5 ? 5 : 3;

  const { user } = useAuth();

  // Up to 5 Columns Reel Position Indices [0..23]
  const [currentStops, setCurrentStops] = useState([0, 6, 12, 18, 4]);
  const [cellHeight, setCellHeight] = useState(82);
  const [reelsSpinning, setReelsSpinning] = useState([false, false, false, false, false]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [turboMode, setTurboMode] = useState(false);
  const [freeSpinsAutoPlaying, setFreeSpinsAutoPlaying] = useState(false);

  const [goldFramed, setGoldFramed] = useState(() => buildDefaultGoldGrid(5));
  const [goldMultipliers, setGoldMultipliers] = useState({
    '0-1': 2,
    '2-0': 5,
    '2-2': 8
  });

  const [winningCells, setWinningCells] = useState([]);
  const [displayedWin, setDisplayedWin] = useState(0);
  const [lastWin, setLastWin] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [floatingWin, setFloatingWin] = useState(null);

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

  // Reset transient win highlights safely when switching games
  useEffect(() => {
    const t = setTimeout(() => {
      setWinningCells([]);
      setFloatingWin(null);
      setDisplayedWin(0);
      setGoldFramed(buildDefaultGoldGrid(gridSize));
    }, 0);
    return () => clearTimeout(t);
  }, [activeGameId, gridSize]);

  // Hardware-accelerated GPU translation refs (up to 5 columns)
  const colRefs = useRef([null, null, null, null, null]);
  const reelsWindowRef = useRef(null);
  const earlyStopRef = useRef(false);

  // Responsive Cell Height calculation for 3 or 5 rows
  useEffect(() => {
    const updateSize = () => {
      if (reelsWindowRef.current) {
        const height = reelsWindowRef.current.clientHeight;
        if (height > 90) {
          setCellHeight(Math.round(height / gridSize));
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
  }, [activeGameId, gridSize]);

  // Sync column positions when idle
  useEffect(() => {
    if (isSpinningRef.current) return;
    for (let colIdx = 0; colIdx < gridSize; colIdx++) {
      const col = colRefs.current[colIdx];
      if (col) {
        const translateY = -(24 + (currentStops[colIdx] ?? 0)) * cellHeight;
        col.style.transform = `translate3d(0, ${translateY}px, 0)`;
      }
    }
  }, [cellHeight, currentStops, gridSize]);

  useEffect(() => {
    return () => {
      if (autoSpinTimerRef.current) {
        clearTimeout(autoSpinTimerRef.current);
      }
      pinataAudio.stopBgMusic();
    };
  }, []);

  const handleEarlyStop = useCallback(() => {
    earlyStopRef.current = true;
    pinataAudio.playStop();
  }, []);

  const animateColumnsToStops = useCallback(
    (targetStops) => {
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

            const startStop = currentStops[colIdx] ?? 0;
            const extraRotations = turboMode ? (2 + colIdx) * 24 : (4 + colIdx) * 24;
            const delta = ((targetStop - startStop + 24) % 24) + extraRotations;
            const duration = turboMode ? 900 + colIdx * 150 : 1700 + colIdx * 280;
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
    },
    [currentStops, cellHeight, turboMode]
  );

  const animateWinCount = useCallback(
    (targetAmount) => {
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
    },
    [turboMode]
  );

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

    const activeMultForSpin = isFree ? freeSpinsRef.current.multiplier : multiplier || 1;
    const serverData = await executeServerSpin({
      betAmount: isFree ? 0 : bet,
      isFreeSpin: isFree,
      multiplier: activeMultForSpin,
      gameId: currentGame.id,
      tableCode: currentGame.tableCode
    });

    if (!serverData && !isFree) {
      adjustBalance(-bet);
      processBetHouseSplit(bet);
    }

    pinataAudio.playSpin();

    const targetStops =
      serverData?.stops && serverData.stops.length === gridSize
        ? serverData.stops
        : pickFeasibilityStops(dailyFeasibility?.effectiveRtp, bet, reelStrips, payTable, gridSize, isNoWinToday);

    await animateColumnsToStops(targetStops);

    setCurrentStops((prev) => {
      const next = [...prev];
      targetStops.forEach((s, i) => {
        next[i] = s;
      });
      return next;
    });

    const visibleGrid =
      serverData?.grid && serverData.grid.length === gridSize
        ? serverData.grid
        : extractGrid(targetStops, reelStrips, gridSize);

    const newGold = [];
    const newMults = {};
    const multValues = [2, 5, 8, 10];
    let scatterCount = 0;

    for (let r = 0; r < gridSize; r++) {
      const gRow = [];
      for (let c = 0; c < gridSize; c++) {
        const isGold = Math.random() < 0.2;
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

    const evalLocal = serverData
      ? { wins: serverData.wins || [], spinPayout: serverData.winAmount || 0 }
      : isNoWinToday
      ? { wins: [], spinPayout: 0 }
      : evaluateGrid(visibleGrid, bet, payTable, gridSize);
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
        line: visibleGrid[Math.floor(gridSize / 2)] || [],
        balanceAfter: computedBalAfter,
        winPattern: finalWin > 0 ? (isFree ? 'Free Spins Hit' : `${gridSize}x${gridSize} Payline Win`) : 'No Win',
        gameName: currentGame.displayName,
        tableCode: currentGame.tableCode
      });
    }

    if (scatterCount >= 3 && !isFree && !isNoWinToday) {
      stopAutoSpin();
      pinataAudio.playFreeSpinsIntro();
      setTimeout(() => {
        setShowFreeSpinsIntro(true);
      }, 600);
      return;
    }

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
      const hitLossLimit =
        currAuto.stopOnLossLimit > 0 && currAuto.startBalance - computedBalAfter >= currAuto.stopOnLossLimit;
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
  }, [
    user,
    balance,
    bet,
    multiplier,
    dailyFeasibility?.effectiveRtp,
    isNoWinToday,
    currentGame.id,
    currentGame.displayName,
    currentGame.tableCode,
    gridSize,
    reelStrips,
    payTable,
    animateColumnsToStops,
    adjustBalance,
    processBetHouseSplit,
    recordSpinPayout,
    recordPinataSpin,
    executeServerSpin,
    applyServerSpinResult,
    setActiveModal,
    animateWinCount,
    setAutoSpin,
    stopAutoSpin
  ]);

  useEffect(() => {
    handleSpinRef.current = handleSpin;
  }, [handleSpin]);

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
    if (!isNoWinToday && freeSpins.totalWon > 0) {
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

  const selectQuickBet = (targetAmt) => {
    if (isSpinning || freeSpins.active || !Array.isArray(allowedBets)) return;
    let curIdx = allowedBets.indexOf(bet);
    if (curIdx === -1) {
      curIdx = allowedBets.reduce(
        (bestIdx, amt, idx) => (Math.abs(amt - bet) < Math.abs(allowedBets[bestIdx] - bet) ? idx : bestIdx),
        0
      );
    }
    const nextIdx = allowedBets.indexOf(targetAmt);
    if (nextIdx >= 0 && curIdx !== nextIdx) {
      changeBet(nextIdx - curIdx);
    }
  };

  return (
    <>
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

      <VideoGameLayout
        currentGame={currentGame}
        user={user}
        balance={balance}
        bet={bet}
        allowedBets={allowedBets}
        changeBet={changeBet}
        selectQuickBet={selectQuickBet}
        isSpinning={isSpinning}
        reelsSpinning={reelsSpinning}
        turboMode={turboMode}
        setTurboMode={setTurboMode}
        freeSpins={freeSpins}
        freeSpinsAutoPlaying={freeSpinsAutoPlaying}
        autoSpin={autoSpin}
        toggleFreeSpinsAuto={toggleFreeSpinsAuto}
        toggleBaseAutoSpin={toggleBaseAutoSpin}
        handleSpinButtonClick={handleSpinButtonClick}
        handleEarlyStop={handleEarlyStop}
        reelStrips={reelStrips}
        currentStops={currentStops}
        cellHeight={cellHeight}
        reelsWindowRef={reelsWindowRef}
        colRefs={colRefs}
        goldFramed={goldFramed}
        goldMultipliers={goldMultipliers}
        winningCells={winningCells}
        displayedWin={displayedWin}
        lastWin={lastWin}
        multiplier={multiplier}
        floatingWin={floatingWin}
      />
    </>
  );
}
