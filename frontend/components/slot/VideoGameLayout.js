'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import PinataSymbolIcon from './PinataSymbols';
import GameTopMandirScene from './GameTopMandirScene';
import QuickSwitchGamesOverlay from './QuickSwitchGamesOverlay';
import GameTabs from './GameTabs';

const MULT_WHEEL_VALUES = ['10×', '5×', '3×', '2×', '1×'];
const CARD_SUITS = ['♠', '♥', '♦', '♣', '♠'];

export default function VideoGameLayout({
  currentGame,
  user,
  balance,
  bet,
  allowedBets,
  changeBet,
  selectQuickBet,
  isSpinning,
  reelsSpinning,
  turboMode,
  setTurboMode,
  freeSpins,
  freeSpinsAutoPlaying,
  autoSpin,
  toggleFreeSpinsAuto,
  toggleBaseAutoSpin,
  handleSpinButtonClick,
  handleEarlyStop,
  reelStrips,
  currentStops,
  cellHeight,
  reelsWindowRef,
  colRefs,
  goldFramed,
  goldMultipliers,
  winningCells,
  displayedWin,
  lastWin,
  multiplier,
  floatingWin
}) {
  const { closeGame, openGame, soundMuted, toggleSound, setActiveModal } = useSlotGame();

  const [showQuickGrid, setShowQuickGrid] = useState(false);
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);
  const [showStatsDrawer, setShowStatsDrawer] = useState(false);
  const [showQuickBets, setShowQuickBets] = useState(false);
  const [exBoost, setExBoost] = useState(true);
  const [bonusSecs, setBonusSecs] = useState(4 * 3600 + 15 * 60 + 20);
  const [jackpots, setJackpots] = useState({ grand: 5290.6, major: 271.9, minor: 55.2 });

  useEffect(() => {
    const t = setInterval(() => {
      setBonusSecs((prev) => (prev > 0 ? prev - 1 : 4 * 3600));
      setJackpots((prev) => ({
        grand: Number((prev.grand + 0.08).toFixed(1)),
        major: Number((prev.major + 0.03).toFixed(1)),
        minor: Number((prev.minor + 0.01).toFixed(1))
      }));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  const bH = String(Math.floor(bonusSecs / 3600)).padStart(2, '0');
  const bM = String(Math.floor((bonusSecs % 3600) / 60)).padStart(2, '0');
  const bS = String(bonusSecs % 60).padStart(2, '0');

  const gridSize = currentGame.gridSize === 5 ? 5 : 3;
  const layoutVariant = currentGame.layoutVariant || (gridSize === 5 ? 'mega-5x5' : 'temple-mult');
  const cardTheme = currentGame.theme?.card || {};
  const innerTheme = currentGame.theme?.inner || {};
  const accentHex = cardTheme.borderHex || '#fbbf24';
  const topPayPreview = (currentGame.symbolLabels || []).slice(0, 3);

  const activeWinAmount = displayedWin > 0 ? displayedWin : lastWin;
  const highlightedMultLabel =
    multiplier >= 10 ? '10×' : multiplier >= 5 ? '5×' : multiplier >= 3 ? '3×' : multiplier >= 2 ? '2×' : '1×';

  const frameBorderClass =
    layoutVariant === 'cyber-hud'
      ? 'rounded-xl border-2'
      : layoutVariant === 'card-royal'
      ? 'rounded-2xl border-2'
      : 'rounded-2xl border-2';

  return (
    <div
      id="machine"
      style={{
        background: innerTheme.cabinetInnerCss || undefined,
        borderColor: accentHex
      }}
      className="relative flex flex-col justify-between w-full max-w-[480px] sm:max-w-[540px] md:max-w-[600px] min-h-[100dvh] sm:min-h-[840px] sm:max-h-[940px] sm:rounded-[28px] border-0 sm:border-2 bg-gradient-to-b from-[#17362b] via-[#0d1f18] to-[#08120e] shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden select-none font-sans"
    >
      {/* Dynamic Character Theme Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 50% 22%, ${accentHex} 0%, transparent 65%)`
        }}
      />

      {/* 1. TOP IN-GAME HUD BAR */}
      <div className="relative z-30 flex items-center justify-between gap-2 px-3 py-2.5 bg-black/60 border-b border-white/20 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setShowMenuDropdown(false);
              setShowQuickGrid(true);
            }}
            title="Switch Game"
            aria-label="Quick Switch Games"
            style={{ borderColor: accentHex }}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border bg-black/65 text-amber-200 hover:brightness-115 active:scale-95 transition cursor-pointer shadow"
          >
            <span className="grid grid-cols-2 gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
            </span>
          </button>

          <button
            type="button"
            onClick={closeGame}
            title="Back to Lobby"
            aria-label="Back to Lobby"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-emerald-400/55 bg-[#16382b] text-base sm:text-lg hover:brightness-115 active:scale-95 transition cursor-pointer shadow"
          >
            🏠
          </button>
        </div>

        <button
          type="button"
          onClick={() => setActiveModal('wallet')}
          style={{ borderColor: accentHex }}
          className="flex items-center gap-2 rounded-full border bg-black/80 px-3 py-1 sm:px-3.5 sm:py-1.5 shadow-inner cursor-pointer"
        >
          <span className="text-base sm:text-lg">🪙</span>
          <span suppressHydrationWarning className="font-mono font-black text-sm sm:text-base text-amber-200">
            {formatCoins(balance)}
          </span>
          <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-lime-400 text-xs sm:text-sm font-black text-slate-950 leading-none">
            +
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-base sm:text-lg text-slate-100 hover:bg-white/10 transition cursor-pointer"
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('paytable')}
            aria-label="Paytable and Rules"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-sm sm:text-base font-mono font-black text-amber-300 hover:bg-white/10 transition cursor-pointer"
          >
            ?
          </button>
          <button
            type="button"
            onClick={() => setShowMenuDropdown((prev) => !prev)}
            aria-label="Game Menu"
            style={{ borderColor: accentHex }}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border bg-black/65 text-base sm:text-lg font-black text-amber-200 hover:brightness-115 transition cursor-pointer"
          >
            ≡
          </button>
        </div>

        {showMenuDropdown && (
          <div className="absolute right-3 top-12 z-50 w-44 rounded-xl border border-amber-400/60 bg-[#06241b]/95 p-1.5 shadow-2xl backdrop-blur-xl text-xs font-mono">
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                setShowStatsDrawer(true);
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-emerald-100 hover:bg-emerald-800/60 cursor-pointer"
            >
              <span>📊</span>
              <span>Spins &amp; Stats</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                setActiveModal('paytable');
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-amber-200 hover:bg-emerald-800/60 cursor-pointer"
            >
              <span>📜</span>
              <span>Paytable &amp; Rules</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                setActiveModal('wallet');
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-lime-300 hover:bg-emerald-800/60 cursor-pointer"
            >
              <span>🪙</span>
              <span>Wallet / Deposit</span>
            </button>
            <Link
              href="/admin"
              onClick={() => setShowMenuDropdown(false)}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-amber-300 hover:bg-emerald-800/60"
            >
              <span>👑</span>
              <span>Admin Panel</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                closeGame();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-rose-300 hover:bg-rose-950/60 cursor-pointer border-t border-white/10 mt-1"
            >
              <span>🚪</span>
              <span>Exit to Lobby</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. UPPER CHARACTER SCENIC WORLD + FLYING BIRDS/JETS + ROAR STAGE */}
      <div className="relative z-10 px-2.5 pt-1.5 pb-1 flex flex-col gap-1.5">
        <div className="relative">
          <GameTopMandirScene game={currentGame} isSpinning={isSpinning} isWinning={activeWinAmount > 0} />

          {/* Stylized Game Title Crest Overlaid in Sky */}
          <div className="pointer-events-none absolute inset-x-0 top-1.5 z-30 flex flex-col items-center text-center px-2">
            <h1
              className="font-serif font-black text-2xl sm:text-3xl uppercase tracking-tight line-clamp-1 leading-none"
              style={{
                background: `linear-gradient(180deg, #ffffff 0%, ${cardTheme.accentTextHex || '#fde047'} 60%, #f59e0b 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.98))'
              }}
            >
              {currentGame.displayName}
            </h1>
          </div>

          {/* Left Bottom Pill: Grid Mode (3x3 / 5x5) + EX Toggle */}
          <div className="absolute left-2 bottom-2 z-30 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setExBoost((prev) => !prev)}
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] sm:text-xs font-mono font-black transition cursor-pointer ${
                exBoost
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.9)]'
                  : 'bg-black/75 text-slate-200 border border-white/25'
              }`}
              title="Toggle Bonus Multiplier Highlight"
            >
              <span>EX</span>
              <span>{exBoost ? 'ON' : 'OFF'}</span>
            </button>
            <span className="rounded-full bg-black/75 border border-amber-400/35 px-3 py-1 text-[11px] sm:text-xs font-mono font-bold text-amber-200">
              {gridSize}×{gridSize} &bull; {gridSize === 5 ? '9 LINES' : '5 LINES'}
            </span>
          </div>
        </div>

        {/* Compact GRAND / MAJOR / MINI Plaques Right Above Reels */}
        <div className="grid grid-cols-12 gap-1.5 items-center">
          <div className="col-span-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-red-800 via-rose-600 to-red-800 px-3 py-1.5 shadow-[0_0_16px_rgba(239,68,68,0.5)] border border-amber-300/75">
            <span className="font-serif font-black text-[11px] sm:text-xs uppercase tracking-wider text-amber-200">
              👑 GRAND
            </span>
            <span suppressHydrationWarning className="font-mono font-black text-sm sm:text-base text-yellow-200">
              {jackpots.grand.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
            </span>
          </div>
          <div className="col-span-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-purple-900 to-fuchsia-900 px-2.5 py-1.5 border border-fuchsia-400/60">
            <span className="text-[11px] sm:text-xs font-serif font-black text-fuchsia-200">MAJOR</span>
            <span suppressHydrationWarning className="font-mono font-black text-xs sm:text-sm text-yellow-200">
              {jackpots.major.toFixed(1)}
            </span>
          </div>
          <div className="col-span-3 flex items-center justify-between rounded-xl bg-gradient-to-r from-emerald-900 to-teal-900 px-2.5 py-1.5 border border-emerald-400/60">
            <span className="text-[11px] sm:text-xs font-serif font-black text-emerald-200">MINI</span>
            <span suppressHydrationWarning className="font-mono font-black text-xs sm:text-sm text-white">
              {jackpots.minor.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Right Edge Floating Bonus Gullak Pill */}
      <button
        type="button"
        onClick={() => setActiveModal('wallet')}
        className="absolute right-0 top-[36%] z-30 flex flex-col items-center rounded-l-xl border border-r-0 border-amber-300/75 bg-gradient-to-b from-fuchsia-700 via-purple-800 to-indigo-950 px-1.5 py-1.5 shadow-[0_4px_18px_rgba(147,51,234,0.65)] hover:brightness-110 transition cursor-pointer"
      >
        <span className="text-base leading-none">🪙</span>
        <span className="text-[8px] font-mono font-black uppercase text-amber-200 mt-0.5">BONUS</span>
        <span suppressHydrationWarning className="text-[9px] font-mono font-bold text-white leading-none mt-0.5">
          {bH}:{bM}:{bS}
        </span>
      </button>

      {/* 3. REELS VIEWPORT — DIFFERENT LAYOUTS BY CHARACTER & GRID SIZE (3x3 vs 5x5) */}
      <div className="relative z-20 px-2.5 py-1 my-auto">
        <div
          style={{ borderColor: accentHex }}
          className={`relative ${frameBorderClass} bg-gradient-to-b from-black/90 via-[#110c07] to-black/95 p-2 shadow-[0_0_26px_rgba(0,0,0,0.85),inset_0_0_20px_rgba(0,0,0,0.95)]`}
        >
          {/* Floating Win Toast over Reels */}
          {floatingWin && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-40 flex items-center justify-center">
              <div className="animate-float-win-pill px-4 py-1.5 rounded-full border-2 border-amber-200 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 text-white font-black font-mono text-sm shadow-[0_0_25px_rgba(251,191,36,0.95)]">
                WIN +{formatCoins(floatingWin.amount)}! {floatingWin.mult > 1 ? `(${floatingWin.mult}×)` : ''}
              </div>
            </div>
          )}

          {gridSize === 5 ? (
            /* LAYOUT C: FULL-WIDTH 5x5 MEGA ARCADE MATRIX (9 PAYLINES) */
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1 text-[11px] sm:text-xs font-mono font-bold text-amber-200">
                <span>★ 5×5 MEGA REELS</span>
                <span className="rounded bg-amber-400/25 px-2 py-0.5 text-amber-200">
                  ACTIVE MULT: {highlightedMultLabel}
                </span>
              </div>
              <div
                ref={reelsWindowRef}
                className="w-full h-[285px] sm:h-[340px] md:h-[375px] grid grid-cols-5 gap-1 sm:gap-1.5 relative overflow-hidden rounded-xl bg-[#0e1714] p-1 border border-white/20"
              >
                {[0, 1, 2, 3, 4].map((colIdx) => {
                  const isColSpinning = reelsSpinning[colIdx];
                  const strip = reelStrips[colIdx] || reelStrips[colIdx % reelStrips.length];
                  const loopStrip = [...strip, ...strip, ...strip];
                  const stopIdx = currentStops[colIdx] ?? 0;

                  return (
                    <div
                      key={colIdx}
                      className="relative h-full w-full rounded-lg border border-amber-400/35 bg-gradient-to-b from-slate-800/85 via-[#0d1412] to-slate-800/85 overflow-hidden shadow-inner"
                    >
                      <div
                        ref={(el) => {
                          colRefs.current[colIdx] = el;
                        }}
                        className={`w-full will-change-transform ${isColSpinning ? 'blur-[0.6px]' : ''}`}
                      >
                        {loopStrip.map((symbol, cellIdx) => {
                          const visibleRow = cellIdx - (24 + stopIdx);
                          const isVisible = visibleRow >= 0 && visibleRow < 5;
                          const isGold = isVisible && goldFramed[visibleRow] && goldFramed[visibleRow][colIdx];
                          const isWinning =
                            isVisible && winningCells.some((c) => c.row === visibleRow && c.col === colIdx);
                          const multVal = isGold ? goldMultipliers[`${visibleRow}-${colIdx}`] : null;

                          return (
                            <div
                              key={cellIdx}
                              style={{ height: `${cellHeight}px` }}
                              className={`relative flex items-center justify-center p-[2px] sm:p-0.5 transition-all duration-200 ${
                                isWinning ? 'scale-105 drop-shadow-[0_0_12px_rgba(251,191,36,1)]' : ''
                              }`}
                            >
                              {isGold && (
                                <div className="pointer-events-none absolute inset-0.5 rounded-md border border-amber-400 bg-amber-400/20 z-20">
                                  {multVal && (
                                    <span className="absolute bottom-0 right-0 rounded bg-rose-600 px-1 text-[8px] sm:text-[9px] font-mono font-black text-white leading-tight">
                                      {multVal}×
                                    </span>
                                  )}
                                </div>
                              )}
                              <PinataSymbolIcon symbol={symbol} game={currentGame} />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* 3x3 LAYOUTS: A ('temple-mult'), B1 ('card-royal'), B2 ('cyber-hud') */
            <div className="grid grid-cols-12 gap-1.5 sm:gap-2 items-stretch">
              <div
                ref={reelsWindowRef}
                className={`col-span-9 h-[264px] sm:h-[315px] md:h-[345px] grid grid-cols-3 gap-1.5 sm:gap-2 relative overflow-hidden rounded-xl p-1 border border-white/20 ${
                  layoutVariant === 'card-royal'
                    ? 'bg-gradient-to-b from-[#07412e] to-[#042419]'
                    : layoutVariant === 'cyber-hud'
                    ? 'bg-[#0b1528]'
                    : 'bg-[#17120c]'
                }`}
              >
                {[0, 1, 2].map((colIdx) => {
                  const isColSpinning = reelsSpinning[colIdx];
                  const strip = reelStrips[colIdx];
                  const loopStrip = [...strip, ...strip, ...strip];
                  const stopIdx = currentStops[colIdx] ?? 0;

                  return (
                    <div
                      key={colIdx}
                      className={`relative h-full w-full rounded-lg overflow-hidden shadow-inner border ${
                        layoutVariant === 'card-royal'
                          ? 'border-amber-300/45 bg-gradient-to-b from-emerald-900/90 via-[#072b1f] to-emerald-900/90'
                          : layoutVariant === 'cyber-hud'
                          ? 'border-cyan-400/45 bg-gradient-to-b from-slate-800/90 via-[#091224] to-slate-800/90'
                          : 'border-amber-400/40 bg-gradient-to-b from-[#2b1f10] via-[#17110b] to-[#2b1f10]'
                      }`}
                    >
                      {layoutVariant === 'card-royal' && (
                        <span className="pointer-events-none absolute top-1 left-1.5 text-xs font-serif text-amber-300/55 z-20">
                          {CARD_SUITS[colIdx]}
                        </span>
                      )}
                      <div
                        ref={(el) => {
                          colRefs.current[colIdx] = el;
                        }}
                        className={`w-full will-change-transform ${isColSpinning ? 'blur-[0.6px]' : ''}`}
                      >
                        {loopStrip.map((symbol, cellIdx) => {
                          const visibleRow = cellIdx - (24 + stopIdx);
                          const isVisible = visibleRow >= 0 && visibleRow < 3;
                          const isGold = isVisible && goldFramed[visibleRow] && goldFramed[visibleRow][colIdx];
                          const isWinning =
                            isVisible && winningCells.some((c) => c.row === visibleRow && c.col === colIdx);
                          const multVal = isGold ? goldMultipliers[`${visibleRow}-${colIdx}`] : null;

                          return (
                            <div
                              key={cellIdx}
                              style={{ height: `${cellHeight}px` }}
                              className={`relative flex items-center justify-center p-0.5 sm:p-1 transition-all duration-200 ${
                                isWinning ? 'scale-105 drop-shadow-[0_0_14px_rgba(251,191,36,1)]' : ''
                              }`}
                            >
                              {isGold && (
                                <div className="pointer-events-none absolute inset-1 rounded-lg border border-amber-400 bg-amber-400/20 z-20">
                                  {multVal && (
                                    <span className="absolute bottom-0.5 right-0.5 rounded bg-rose-600 px-1 text-[9px] font-mono font-black text-white">
                                      {multVal}×
                                    </span>
                                  )}
                                </div>
                              )}
                              <PinataSymbolIcon symbol={symbol} game={currentGame} />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* RIGHT WING PANEL TAILORED TO LAYOUT VARIANT */}
              {layoutVariant === 'cyber-hud' ? (
                <div className="col-span-3 h-[264px] sm:h-[315px] md:h-[345px] flex flex-col justify-between rounded-xl border border-cyan-400/55 bg-gradient-to-b from-[#10203a] via-[#091220] to-[#10203a] p-1.5 shadow-inner">
                  <div className="text-center text-[10px] sm:text-xs font-mono font-black uppercase text-cyan-300">
                    PAYOUTS
                  </div>
                  <div className="flex-1 flex flex-col justify-around gap-1 my-1">
                    {topPayPreview.map((sym) => (
                      <div
                        key={sym.id}
                        className="flex flex-col items-center justify-center rounded-lg border border-white/15 bg-black/55 py-1 px-0.5"
                      >
                        <div className="w-9 h-9 sm:w-11 sm:h-11">
                          <PinataSymbolIcon symbol={sym.id} game={currentGame} />
                        </div>
                        <span className="text-[11px] sm:text-xs font-mono font-black text-amber-300 leading-none mt-0.5">
                          {sym.payout}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-cyan-500/25 border border-cyan-400/60 py-1 text-center text-[10px] sm:text-xs font-mono font-black text-cyan-200">
                    {highlightedMultLabel}
                  </div>
                </div>
              ) : (
                <div
                  className={`col-span-3 h-[264px] sm:h-[315px] md:h-[345px] flex flex-col justify-between gap-1 rounded-xl border p-1.5 shadow-inner ${
                    layoutVariant === 'card-royal'
                      ? 'border-amber-300/65 bg-gradient-to-b from-[#084d37] via-[#04291d] to-[#084d37]'
                      : 'border-amber-400/65 bg-gradient-to-b from-[#3b2509] via-[#1f1305] to-[#3b2509]'
                  }`}
                >
                  <div className="text-center text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-amber-300">
                    {layoutVariant === 'card-royal' ? '♠ MULT' : 'MULT'}
                  </div>
                  <div className="flex-1 flex flex-col justify-around gap-1">
                    {MULT_WHEEL_VALUES.map((val, idx) => {
                      const isActiveRow =
                        (activeWinAmount > 0 && val === highlightedMultLabel) || (exBoost && idx === 2 && !isSpinning);
                      return (
                        <div
                          key={val}
                          className={`flex items-center justify-center py-1.5 font-serif font-black text-sm sm:text-base md:text-lg transition-all border ${
                            layoutVariant === 'card-royal' ? 'rounded-lg' : 'rounded-full'
                          } ${
                            isSpinning
                              ? 'border-amber-300/65 bg-amber-500/25 text-amber-200 animate-pulse'
                              : isActiveRow
                              ? 'border-yellow-200 bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 text-slate-950 scale-105 shadow-[0_0_16px_rgba(251,191,36,0.95)]'
                              : 'border-amber-500/45 bg-black/55 text-amber-200/90'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4. BOTTOM ARCADE CONTROL DOCK */}
      <div className="relative z-30 mt-auto bg-gradient-to-t from-black via-[#0d1d17] to-[#132921]/95 border-t-2 border-amber-400/50 px-2.5 pt-2 pb-3 space-y-2">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/45 bg-black/70 px-3 py-1.5">
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
            {freeSpins.active
              ? `FREE SPINS: ${freeSpins.remaining}`
              : activeWinAmount > 0
              ? 'LAST WIN'
              : `${gridSize}×${gridSize} • READY`}
          </span>
          <span className="font-mono font-black text-base sm:text-lg text-amber-300 drop-shadow">
            {activeWinAmount > 0 ? `🪙 ${formatCoins(activeWinAmount)}` : 'GOOD LUCK!'}
          </span>
        </div>

        {showQuickBets && (
          <div className="grid grid-cols-6 gap-1 rounded-xl border border-amber-400/45 bg-black/95 p-1.5 shadow-xl">
            {(allowedBets || [1, 5, 10, 25, 50, 100]).map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  selectQuickBet(amt);
                  setShowQuickBets(false);
                }}
                disabled={isSpinning || freeSpins.active}
                className={`py-1 rounded-lg text-[10px] font-mono font-black border cursor-pointer transition ${
                  bet === amt
                    ? 'border-amber-200 bg-amber-400 text-slate-950'
                    : 'border-white/15 bg-slate-900 text-slate-200 hover:border-amber-400/50'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowStatsDrawer(true)}
              title="Info & Stats"
              className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-amber-400/50 bg-[#1a3329] text-sm sm:text-base font-serif font-black text-amber-300 hover:brightness-115 cursor-pointer shadow"
            >
              i
            </button>
            <button
              type="button"
              onClick={() => setTurboMode(!turboMode)}
              title="Turbo Mode"
              className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border text-base sm:text-lg font-black transition cursor-pointer shadow ${
                turboMode
                  ? 'border-cyan-300 bg-cyan-900 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.65)]'
                  : 'border-white/20 bg-[#142a22] text-slate-200'
              }`}
            >
              ⚡
            </button>
            <button
              type="button"
              onClick={freeSpins.active ? toggleFreeSpinsAuto : toggleBaseAutoSpin}
              title="Auto Spin"
              className={`flex h-11 w-11 sm:h-12 sm:w-12 flex-col items-center justify-center rounded-xl border text-[10px] font-mono font-black transition cursor-pointer shadow ${
                autoSpin.active || freeSpinsAutoPlaying
                  ? 'border-lime-400 bg-emerald-900 text-lime-200 animate-pulse'
                  : 'border-white/20 bg-[#142a22] text-slate-200'
              }`}
            >
              <span className="text-base sm:text-lg leading-none">🔄</span>
              {autoSpin.active && autoSpin.spinsRemaining > 0 && (
                <span className="leading-none text-[9px] mt-0.5">{autoSpin.spinsRemaining}</span>
              )}
            </button>
          </div>

          <div className="flex items-center rounded-full border border-amber-400/55 bg-black/85 px-1.5 py-1">
            <button
              type="button"
              onClick={() => changeBet(-1)}
              disabled={isSpinning || freeSpins.active || bet <= (allowedBets?.[0] ?? 1)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white font-black text-lg sm:text-xl disabled:opacity-30 cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setShowQuickBets((prev) => !prev)}
              className="flex flex-col items-center px-2.5 sm:px-3 min-w-[60px] cursor-pointer"
              title="Tap for Quick Bet amounts"
            >
              <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase text-amber-300 leading-none">
                TOTAL BET
              </span>
              <span className="text-sm sm:text-base font-mono font-black text-white leading-tight">{formatCoins(bet)}</span>
            </button>
            <button
              type="button"
              onClick={() => changeBet(1)}
              disabled={isSpinning || freeSpins.active || bet >= (allowedBets?.[allowedBets.length - 1] ?? 100)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white font-black text-lg sm:text-xl disabled:opacity-30 cursor-pointer"
            >
              +
            </button>
          </div>

          <div className="shrink-0">
            {!user ? (
              <button
                type="button"
                onClick={() => setActiveModal('auth_prompt')}
                className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-b from-amber-400 to-rose-600 text-xs font-black text-white shadow-lg cursor-pointer"
              >
                SIGN IN
              </button>
            ) : isSpinning ? (
              <button
                type="button"
                onClick={handleEarlyStop}
                className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] flex-col items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-b from-amber-400 via-orange-500 to-rose-600 text-xs sm:text-sm font-black text-white shadow-[0_0_24px_rgba(245,158,11,0.85)] animate-pulse cursor-pointer"
              >
                <span>STOP</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSpinButtonClick}
                disabled={!freeSpins.active && balance < bet}
                style={!freeSpins.active && balance >= bet && innerTheme.spinBtnCss ? { background: innerTheme.spinBtnCss } : undefined}
                className={`flex h-16 w-16 sm:h-[72px] sm:w-[72px] flex-col items-center justify-center rounded-full border-2 font-black shadow-[0_0_24px_rgba(74,222,128,0.65)] transition active:scale-95 cursor-pointer ${
                  !freeSpins.active && balance < bet
                    ? 'border-rose-500/50 bg-rose-950/75 text-rose-200 text-[10px] cursor-not-allowed'
                    : 'border-lime-200 bg-gradient-to-b from-lime-300 via-emerald-500 to-green-700 text-slate-950 text-xs sm:text-sm hover:brightness-110'
                }`}
              >
                {!freeSpins.active && balance < bet ? (
                  <span className="leading-tight text-center">LOW</span>
                ) : freeSpins.active ? (
                  <>
                    <span className="text-[11px] sm:text-xs leading-none">FREE</span>
                    <span className="text-xs sm:text-sm font-mono leading-none mt-0.5">{freeSpins.remaining}</span>
                  </>
                ) : (
                  <>
                    <span className="text-lg sm:text-xl leading-none">↻</span>
                    <span className="text-[11px] sm:text-xs tracking-wider leading-none mt-0.5">SPIN</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* IN-GAME QUICK-SWITCH GAMES OVERLAY */}
      {showQuickGrid && (
        <QuickSwitchGamesOverlay
          currentGameId={currentGame.id}
          onSelectGame={openGame}
          onClose={() => setShowQuickGrid(false)}
        />
      )}

      {/* IN-GAME PAYTABLE / MY SPINS / MY STATS SHEET */}
      {showStatsDrawer && (
        <div
          onClick={() => setShowStatsDrawer(false)}
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm p-2"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[82%] overflow-y-auto rounded-2xl border-2 border-amber-400/60 bg-[#05241b] p-2.5 shadow-2xl"
          >
            <div className="flex items-center justify-between px-1 pb-2 mb-2 border-b border-white/10">
              <span className="font-serif font-black text-xs uppercase text-amber-300">
                {currentGame.displayName} &bull; {gridSize}×{gridSize} Details
              </span>
              <button
                type="button"
                onClick={() => setShowStatsDrawer(false)}
                className="rounded-lg bg-white/10 px-2 py-0.5 text-xs font-bold text-white cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <GameTabs />
          </div>
        </div>
      )}
    </div>
  );
}
