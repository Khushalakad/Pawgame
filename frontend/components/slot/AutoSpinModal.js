'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';

export default function AutoSpinModal() {
  const { activeModal, setActiveModal, startAutoSpin, bet } = useSlotGame();
  const [spinCount, setSpinCount] = useState(15);
  const [stopOnWin, setStopOnWin] = useState(0);
  const [stopOnLoss, setStopOnLoss] = useState(0);

  if (activeModal !== 'autospin') return null;

  const parsedCount = Math.min(500, Math.max(1, Number(spinCount) || 1));

  const handleStart = () => {
    startAutoSpin(parsedCount, Number(stopOnWin) || 0, Number(stopOnLoss) || 0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-md rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto">
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-5">
          <div>
            <h3 className="text-xl font-serif font-black text-white">365 <span className="text-amber-400">SLOTS</span> &bull; Auto-Spin</h3>
            <p className="text-xs text-emerald-300 font-sans font-bold">Choose your auto-spin quantity &amp; limits</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Preset Auto-Spin Quantities */}
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Auto-Spin Quantity
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
            {[5, 10, 15, 25, 50, 100].map(cnt => (
              <button
                key={cnt}
                type="button"
                onClick={() => setSpinCount(cnt)}
                className={`py-2 rounded-xl text-xs font-mono font-bold border transition cursor-pointer ${
                  Number(spinCount) === cnt
                    ? 'border-amber-400 bg-amber-400 text-slate-950 font-black shadow'
                    : 'border-white/10 bg-slate-900 text-slate-300 hover:border-white/30'
                }`}
              >
                {cnt}
              </button>
            ))}
          </div>

          {/* Custom Quantity Stepper & Input */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSpinCount((prev) => Math.max(1, (Number(prev) || 1) - 1))}
              className="h-10 w-10 rounded-xl border border-white/15 bg-slate-900 hover:bg-slate-800 text-white font-black text-base cursor-pointer"
            >
              −
            </button>
            <input
              type="number"
              min="1"
              max="500"
              value={spinCount}
              onChange={(e) => setSpinCount(e.target.value)}
              className="flex-1 rounded-xl border border-white/15 bg-slate-900 py-2 px-3 text-center text-sm text-amber-300 font-mono font-black focus:border-amber-400 focus:outline-none"
              aria-label="Custom Auto-Spin Quantity"
            />
            <button
              type="button"
              onClick={() => setSpinCount((prev) => Math.min(500, (Number(prev) || 0) + 1))}
              className="h-10 w-10 rounded-xl border border-white/15 bg-slate-900 hover:bg-slate-800 text-white font-black text-base cursor-pointer"
            >
              +
            </button>
          </div>
          <p className="text-[10px] text-slate-400 font-mono mt-1">
            Enter any quantity from 1 to 500 spins
          </p>
        </div>

        {/* Stop on Single Win Limit */}
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Stop if Single Win exceeds (Coins, 0 = Off)
          </label>
          <input
            type="number"
            min="0"
            value={stopOnWin}
            onChange={(e) => setStopOnWin(e.target.value)}
            placeholder="0 = No limit"
            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
          />
          <p className="text-[10px] text-slate-500 mt-1">Optional: e.g. {bet * 50} coins (50× bet)</p>
        </div>

        {/* Stop on Loss Limit */}
        <div className="mb-6">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Stop if Balance Drops by (Coins, 0 = Off)
          </label>
          <input
            type="number"
            min="0"
            value={stopOnLoss}
            onChange={(e) => setStopOnLoss(e.target.value)}
            placeholder="0 = No limit"
            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
          />
          <p className="text-[10px] text-slate-500 mt-1">Optional: e.g. {bet * 25} coins (25× bet)</p>
        </div>

        <button
          onClick={handleStart}
          className="w-full rounded-xl bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 py-3 font-black text-slate-950 uppercase tracking-wider shadow-lg active:scale-95 transition text-xs cursor-pointer"
        >
          Start {parsedCount} Auto-Spins
        </button>
      </div>
    </div>
  );
}
