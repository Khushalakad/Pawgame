'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import { GamepadIcon, TrophyIcon, ShieldIcon, SparklesIcon } from '@/components/Icons';

export default function SpinRoyaleGame() {
  const {
    balance,
    bet,
    lastWin,
    lastSpinId,
    lastSpinResult,
    isSpinning,
    reelSpinning,
    visibleReels,
    autoSpin,
    soundMuted,
    toggleSound,
    changeBet,
    setMaxBet,
    spin,
    stopAutoSpin,
    setActiveModal
  } = useSlotGame();

  // Render symbol with styling
  const renderSymbol = (sym) => {
    switch (sym) {
      case '7':
        return (
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-amber-300 via-rose-500 to-red-600 font-black text-4xl sm:text-5xl md:text-6xl drop-shadow-[0_0_12px_rgba(244,63,94,0.9)]">
            7
          </span>
        );
      case '◆':
        return (
          <span className="text-cyan-300 text-3xl sm:text-4xl md:text-5xl drop-shadow-[0_0_15px_rgba(34,211,238,0.9)]">
            ◆
          </span>
        );
      case 'BAR':
        return (
          <span className="inline-block px-2 sm:px-3 py-0.5 rounded border-2 border-amber-400 bg-amber-500/20 text-amber-300 font-mono font-black text-xl sm:text-2xl md:text-3xl tracking-widest drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]">
            BAR
          </span>
        );
      case '🔔':
        return <span className="text-3xl sm:text-4xl md:text-5xl filter drop-shadow-[0_0_10px_rgba(234,179,8,0.7)]">🔔</span>;
      case '🍉':
        return <span className="text-3xl sm:text-4xl md:text-5xl filter drop-shadow-[0_0_10px_rgba(239,68,68,0.7)]">🍉</span>;
      case '🍒':
        return <span className="text-3xl sm:text-4xl md:text-5xl filter drop-shadow-[0_0_10px_rgba(244,63,94,0.7)]">🍒</span>;
      default:
        return <span className="text-2xl font-bold">{sym}</span>;
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-3xl border border-white/15 bg-slate-950/90 backdrop-blur-2xl shadow-2xl p-4 sm:p-7 overflow-hidden">
      {/* Top Machine Bezel */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4 mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-cyan-400 animate-ping" />
          <h2 className="text-xl sm:text-3xl font-black tracking-widest text-white uppercase flex items-center gap-2">
            <span>SPIN</span>
            <span className="bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 bg-clip-text text-transparent">
              ROYALE
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 hover:text-white transition"
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>

          {/* Quick Menu */}
          <button
            onClick={() => setActiveModal('paytable')}
            aria-label="Game Settings & Paytable"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 hover:text-cyan-400 transition"
          >
            ⚙
          </button>
        </div>
      </div>

      {/* 3-Reel x 3-Row Arcade Cabinet Slot Window */}
      <div className="relative rounded-2xl border-2 border-purple-500/30 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-2 sm:p-4 shadow-inner mb-5">
        {/* Payline Guides & Beam (Center Row is Payline) */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-20 sm:h-24 border-y-2 border-cyan-400/80 bg-cyan-500/[0.08] shadow-[0_0_20px_rgba(34,211,238,0.25)] z-10 flex items-center justify-between px-1 sm:px-2">
          <div className="text-[9px] sm:text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-1 py-0.5 rounded bg-cyan-950/80 border border-cyan-400/50">
            PAYLINE ▶
          </div>
          <div className="text-[9px] sm:text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-1 py-0.5 rounded bg-cyan-950/80 border border-cyan-400/50">
            ◀ PAYLINE
          </div>
        </div>

        {/* 3 Reels Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 relative z-0">
          {[0, 1, 2].map(reelIdx => {
            const isReelActive = reelSpinning[reelIdx];
            const reelSymbols = visibleReels[reelIdx] || ['7', '7', '7'];

            return (
              <div
                key={reelIdx}
                className={`relative flex flex-col items-center justify-around h-60 sm:h-72 rounded-xl border border-white/10 bg-slate-950/90 overflow-hidden ${
                  isReelActive ? 'blur-[1.5px]' : ''
                }`}
              >
                {/* Visual Glass Sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 z-10" />

                {/* Top Row Symbol (Offset -1) */}
                <div className="opacity-35 transform scale-75 transition-all duration-200">
                  {renderSymbol(reelSymbols[0])}
                </div>

                {/* Centre Pay Line Symbol (Current Stop - Wins evaluated here!) */}
                <div className="relative z-20 flex items-center justify-center h-20 sm:h-24 w-full scale-105 transition-transform duration-200">
                  {renderSymbol(reelSymbols[1])}
                </div>

                {/* Bottom Row Symbol (Offset +1) */}
                <div className="opacity-35 transform scale-75 transition-all duration-200">
                  {renderSymbol(reelSymbols[2])}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics Bar: WIN & BALANCE (Page 2 Wireframe) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5">
        {/* Win Display */}
        <div className="rounded-xl sm:rounded-2xl border border-rose-500/30 bg-rose-950/20 p-3 sm:p-4 text-center backdrop-blur-md">
          <div className="text-[10px] sm:text-xs uppercase tracking-wider text-rose-300/80 font-mono">
            WIN (COINS)
          </div>
          <div
            suppressHydrationWarning
            className="text-xl sm:text-3xl font-black text-rose-400 font-mono tracking-tight mt-0.5"
          >
            {formatCoins(lastWin)}
          </div>
          {lastSpinResult && lastSpinResult.isWin && (
            <div className="text-[10px] sm:text-xs text-rose-300 font-semibold mt-1">
              {lastSpinResult.winPattern}
            </div>
          )}
        </div>

        {/* Balance Display */}
        <div className="rounded-xl sm:rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-3 sm:p-4 text-center backdrop-blur-md relative group">
          <div className="text-[10px] sm:text-xs uppercase tracking-wider text-cyan-300/80 font-mono">
            BALANCE (COINS)
          </div>
          <div
            suppressHydrationWarning
            className="text-xl sm:text-3xl font-black text-cyan-300 font-mono tracking-tight mt-0.5"
          >
            {formatCoins(balance)}
          </div>
          <button
            onClick={() => setActiveModal('wallet')}
            className="text-[10px] sm:text-xs font-bold text-cyan-400 hover:text-cyan-200 underline mt-1"
          >
            + Deposit / Wallet
          </button>
        </div>
      </div>

      {/* Controls Console (Page 2 Wireframe: Bet Stepper, Auto-spin, Spin, Paytable) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-4">
        {/* Bet Stepper */}
        <div className="flex flex-col justify-between rounded-xl sm:rounded-2xl border border-white/10 bg-slate-900/80 p-2 sm:p-2.5">
          <div className="text-[10px] sm:text-xs text-slate-400 font-mono uppercase text-center">
            BET: <strong className="text-white text-sm sm:text-base">{bet}</strong>
          </div>
          <div className="flex items-center justify-between gap-1 mt-1">
            <button
              onClick={() => changeBet(-1)}
              disabled={isSpinning}
              className="flex-1 rounded-lg border border-white/10 bg-slate-800 py-1.5 font-bold text-white hover:bg-slate-700 disabled:opacity-40"
            >
              −
            </button>
            <button
              onClick={() => changeBet(1)}
              disabled={isSpinning}
              className="flex-1 rounded-lg border border-white/10 bg-slate-800 py-1.5 font-bold text-white hover:bg-slate-700 disabled:opacity-40"
            >
              +
            </button>
            <button
              onClick={setMaxBet}
              disabled={isSpinning}
              className="px-2 py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 text-[10px] font-bold hover:bg-amber-500/20 disabled:opacity-40"
            >
              MAX
            </button>
          </div>
        </div>

        {/* Auto Spin */}
        {autoSpin.active ? (
          <button
            onClick={stopAutoSpin}
            className="flex flex-col items-center justify-center rounded-xl sm:rounded-2xl border border-rose-500/40 bg-rose-500/20 p-2 sm:p-2.5 text-center transition hover:bg-rose-500/30 active:scale-95"
          >
            <span className="text-xs font-bold text-rose-300 uppercase">STOP AUTO</span>
            <span className="text-xs font-mono text-rose-400 font-bold mt-0.5">
              {autoSpin.spinsRemaining} left
            </span>
          </button>
        ) : (
          <button
            onClick={() => setActiveModal('autospin')}
            disabled={isSpinning}
            className="flex flex-col items-center justify-center rounded-xl sm:rounded-2xl border border-white/10 bg-slate-900/80 p-2 sm:p-2.5 text-center transition hover:border-cyan-400/40 hover:bg-cyan-500/10 active:scale-95 disabled:opacity-40"
          >
            <span className="text-xs font-bold text-cyan-300 uppercase">AUTO SPIN</span>
            <span className="text-[10px] text-slate-400 font-mono">With Limits</span>
          </button>
        )}

        {/* Pay Table */}
        <button
          onClick={() => setActiveModal('paytable')}
          className="flex flex-col items-center justify-center rounded-xl sm:rounded-2xl border border-white/10 bg-slate-900/80 p-2 sm:p-2.5 text-center transition hover:border-purple-400/40 hover:bg-purple-500/10 active:scale-95"
        >
          <span className="text-xs font-bold text-purple-300 uppercase">PAY TABLE</span>
          <span className="text-[10px] text-slate-400 font-mono">94.90% RTP</span>
        </button>

        {/* SPIN Primary Button */}
        <button
          onClick={spin}
          disabled={isSpinning || autoSpin.active}
          className="relative group col-span-2 sm:col-span-1 overflow-hidden rounded-xl sm:rounded-2xl p-0.5 text-sm sm:text-base font-black shadow-lg shadow-cyan-500/30 transition-transform active:scale-95 disabled:opacity-50"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 group-hover:opacity-90 animate-pulse" />
          <span className="relative flex h-full items-center justify-center rounded-[10px] sm:rounded-[14px] bg-slate-950/80 px-4 py-3 sm:py-0 text-white backdrop-blur-sm group-hover:bg-transparent transition-all uppercase tracking-wider">
            {isSpinning ? 'SPINNING...' : 'SPIN'}
          </span>
        </button>
      </div>

      {/* Sub-bar Status (Page 2 Wireframe: RTP 94.90% · RNG certified · Spin ID) */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-3 text-[11px] font-mono text-slate-400 gap-2">
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 font-bold">RTP 94.90%</span>
          <span>&bull;</span>
          <span className="text-cyan-300 font-semibold">RNG Certified (CSPRNG)</span>
        </div>
        <div>
          <span>Spin ID: </span>
          <code className="text-white font-bold">{lastSpinId}</code>
        </div>
      </div>

      {/* Platform Specification Action Hub */}
      <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
        <button
          onClick={() => setActiveModal('wallet')}
          className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
        >
          👛 Wallet & Ledger
        </button>
        <button
          onClick={() => setActiveModal('history')}
          className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
        >
          📜 Spin History Log
        </button>
        <button
          onClick={() => setActiveModal('rooms')}
          className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
        >
          👥 Rooms (Pool A / B)
        </button>
        <button
          onClick={() => setActiveModal('responsible')}
          className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
        >
          🛡️ Responsible Limits
        </button>
        <button
          onClick={() => setActiveModal('kyc')}
          className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
        >
          🆔 18+ KYC Status
        </button>
        <button
          onClick={() => setActiveModal('admin')}
          className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-amber-300 hover:bg-amber-500/20 transition"
        >
          📊 Admin & Math Monitor
        </button>
      </div>
    </div>
  );
}
