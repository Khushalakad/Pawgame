'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';

export default function AutoSpinModal() {
  const { activeModal, setActiveModal, startAutoSpin, bet } = useSlotGame();
  const [spinCount, setSpinCount] = useState(25);
  const [stopOnWin, setStopOnWin] = useState(bet * 50);
  const [stopOnLoss, setStopOnLoss] = useState(bet * 25);

  if (activeModal !== 'autospin') return null;

  const handleStart = () => {
    startAutoSpin(spinCount, Number(stopOnWin) || 0, Number(stopOnLoss) || 0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-md rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-7 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-xl font-black text-white">Auto-Spin Settings</h3>
            <p className="text-xs text-slate-400">Configure rounds & responsible limits</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Spin Count Selector */}
        <div className="mb-5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Number of Rounds
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[10, 25, 50, 100].map(cnt => (
              <button
                key={cnt}
                type="button"
                onClick={() => setSpinCount(cnt)}
                className={`py-2 rounded-xl text-xs font-bold border transition ${
                  spinCount === cnt
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-slate-900 text-slate-300 hover:border-white/30'
                }`}
              >
                {cnt}
              </button>
            ))}
          </div>
        </div>

        {/* Stop on Single Win Limit */}
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Stop if Single Win exceeds (Coins)
          </label>
          <input
            type="number"
            value={stopOnWin}
            onChange={(e) => setStopOnWin(e.target.value)}
            placeholder="0 = No limit"
            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
          />
          <p className="text-[10px] text-slate-500 mt-1">Recommended: {bet * 50} coins (50× bet)</p>
        </div>

        {/* Stop on Loss Limit */}
        <div className="mb-6">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Stop if Balance Drops by (Coins)
          </label>
          <input
            type="number"
            value={stopOnLoss}
            onChange={(e) => setStopOnLoss(e.target.value)}
            placeholder="0 = No limit"
            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
          />
          <p className="text-[10px] text-slate-500 mt-1">Recommended: {bet * 25} coins (25× bet)</p>
        </div>

        <button
          onClick={handleStart}
          className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 py-3 font-bold text-white uppercase tracking-wider shadow-lg shadow-cyan-500/20 active:scale-95 transition text-xs"
        >
          Start {spinCount} Auto-Spins
        </button>
      </div>
    </div>
  );
}
