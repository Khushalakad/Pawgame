'use client';

import React from 'react';
import { formatCoins } from '@/lib/slotMath';

/**
 * FreeSpinsIntroModal Component
 * Displays configurable Free Spins auto-spin quantity before starting.
 */
export function FreeSpinsIntroModal({ quantity = 15, onChangeQuantity, onStart }) {
  const safeQty = Math.min(100, Math.max(1, Number(quantity) || 15));

  return (
    <div
      onClick={() => onStart(safeQty)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in select-none cursor-pointer"
    >
      <div className="absolute inset-0 bg-radial from-amber-500/25 via-slate-950/80 to-slate-950 pointer-events-none" />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-sm mx-auto flex flex-col items-center text-center p-6 sm:p-8 rounded-3xl border border-amber-400/50 bg-slate-950/90 shadow-[0_0_50px_rgba(245,158,11,0.4)] cursor-default"
      >
        <div className="text-5xl sm:text-6xl mb-2 animate-bounce">
          🎉
        </div>

        {/* Dynamic Free Spins Banner */}
        <div className="my-2">
          <div className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-300 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
            {safeQty}
          </div>
          <div className="text-2xl sm:text-3xl font-black tracking-widest text-amber-300 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            FREE SPINS
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-xs my-2 leading-relaxed">
          Win with multipliers <strong className="text-amber-400">up to x100</strong> during your auto-spin bonus!
        </p>

        {/* Adjustable Auto-Spin Quantity Selector */}
        {onChangeQuantity && (
          <div className="w-full my-3 p-3 rounded-2xl border border-white/10 bg-slate-900/80">
            <div className="text-[10px] font-mono uppercase text-slate-400 mb-2">
              Select Auto-Spin Quantity
            </div>
            <div className="grid grid-cols-5 gap-1.5 mb-2">
              {[5, 10, 15, 20, 25].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onChangeQuantity(q)}
                  className={`py-1.5 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${
                    safeQty === q
                      ? 'border-amber-400 bg-amber-400 text-slate-950 font-black'
                      : 'border-white/10 bg-slate-950 text-slate-300 hover:border-white/30'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => onChangeQuantity(Math.max(1, safeQty - 1))}
                className="h-8 w-8 rounded-lg border border-white/15 bg-slate-950 text-white font-black cursor-pointer"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max="100"
                value={safeQty}
                onChange={(e) => onChangeQuantity(e.target.value)}
                className="w-20 rounded-lg border border-white/15 bg-slate-950 py-1 px-2 text-center text-xs font-mono font-black text-amber-300 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onChangeQuantity(Math.min(100, safeQty + 1))}
                className="h-8 w-8 rounded-lg border border-white/15 bg-slate-950 text-white font-black cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Start Button */}
        <button
          onClick={() => onStart(safeQty)}
          className="mt-3 px-10 py-3 rounded-full font-black text-sm sm:text-base font-mono uppercase tracking-widest bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 border-2 border-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.7)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          START {safeQty} SPINS
        </button>
      </div>
    </div>
  );
}

/**
 * FreeSpinsCollectModal Component
 * Displays total bonus winnings for the completed Free Spins batch.
 */
export function FreeSpinsCollectModal({ quantity = 15, totalWon, onCollect }) {
  return (
    <div
      onClick={onCollect}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in select-none cursor-pointer"
    >
      <div className="absolute inset-0 bg-radial from-rose-600/30 via-slate-950/80 to-slate-950 pointer-events-none" />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-sm mx-auto flex flex-col items-center text-center p-6 sm:p-8 rounded-3xl border border-amber-400/50 bg-slate-950/90 shadow-[0_0_50px_rgba(244,63,94,0.4)]"
      >
        <div className="text-6xl sm:text-7xl mb-2 animate-bounce">
          👑
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-white tracking-widest uppercase mb-1">
          BONUS COMPLETE!
        </h3>
        <span className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-4 block">
          {quantity} Free Spins Finished
        </span>

        <div className="my-3 py-3 px-6 rounded-2xl bg-amber-500/10 border border-amber-400/40 w-full">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">
            TOTAL BONUS WINNINGS
          </span>
          <span className="text-3xl sm:text-5xl font-black font-mono text-amber-300 tracking-tight drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]">
            +{formatCoins(totalWon)}
          </span>
        </div>

        <button
          onClick={onCollect}
          className="mt-5 px-10 py-3.5 rounded-full font-black text-sm sm:text-base font-mono uppercase tracking-widest bg-gradient-to-r from-purple-600 via-rose-600 to-amber-500 hover:brightness-110 text-white border-2 border-white/20 shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          COLLECT
        </button>
      </div>
    </div>
  );
}
