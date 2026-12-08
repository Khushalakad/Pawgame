'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';

export default function ResponsibleGamingModal() {
  const { activeModal, setActiveModal, limits, setLimits } = useSlotGame();
  const [depLimit, setDepLimit] = useState(limits.dailyDepositLimit);
  const [lossLimit, setLossLimit] = useState(limits.dailyLossLimit);
  const [sessionMin, setSessionMin] = useState(limits.sessionLimitMinutes);
  const [saved, setSaved] = useState(false);

  if (activeModal !== 'responsible') return null;

  const handleSave = () => {
    setLimits(prev => ({
      ...prev,
      dailyDepositLimit: Number(depLimit),
      dailyLossLimit: Number(lossLimit),
      sessionLimitMinutes: Number(sessionMin)
    }));
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setActiveModal(null);
    }, 1200);
  };

  const handleCoolOff = (hours) => {
    const until = Date.now() + hours * 3600000;
    setLimits(prev => ({ ...prev, coolOffUntil: until }));
    alert(`Cool-off period active for ${hours} hours. Spins will be disabled.`);
    setActiveModal(null);
  };

  const handleSelfExclude = () => {
    if (confirm('Are you sure you want to self-exclude? This locks your account from placing bets.')) {
      setLimits(prev => ({ ...prev, selfExcluded: true }));
      setActiveModal(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-md rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto">
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-5">
          <div>
            <h3 className="text-xl font-serif font-black text-white">365 <span className="text-amber-400">SLOTS</span> &bull; Responsible Gaming</h3>
            <p className="text-xs text-emerald-300 font-sans font-bold">Spec Section 2 & 8 &bull; Player Protection Protocols</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {saved && (
          <div className="mb-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 p-2.5 text-xs text-emerald-300 font-bold text-center">
            ✓ Responsible gaming limits updated successfully!
          </div>
        )}

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Daily Deposit Limit (Coins)
            </label>
            <input
              type="number"
              value={depLimit}
              onChange={(e) => setDepLimit(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Daily Net Loss Limit (Coins)
            </label>
            <input
              type="number"
              value={lossLimit}
              onChange={(e) => setLossLimit(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Session Reminder (Minutes)
            </label>
            <input
              type="number"
              value={sessionMin}
              onChange={(e) => setSessionMin(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="border-t border-white/10 pt-4">
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
              Take a Break / Cool-Off
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleCoolOff(1)}
                className="py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold hover:bg-amber-500/20"
              >
                1 Hour
              </button>
              <button
                type="button"
                onClick={() => handleCoolOff(24)}
                className="py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold hover:bg-amber-500/20"
              >
                24 Hours
              </button>
              <button
                type="button"
                onClick={() => handleCoolOff(168)}
                className="py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold hover:bg-amber-500/20"
              >
                7 Days
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleSelfExclude}
              className="w-full rounded-xl border border-rose-500/40 bg-rose-500/10 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
            >
              Request Self-Exclusion (Lock Account)
            </button>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full rounded-xl bg-cyan-500 py-2.5 font-bold text-slate-950 uppercase text-xs hover:bg-cyan-400 transition"
        >
          Save Limits
        </button>
      </div>
    </div>
  );
}
