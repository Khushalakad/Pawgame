'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { PAYTABLE, REEL_CONFIG, REEL_STRIP, formatCoins } from '@/lib/slotMath';

export default function PaytableModal() {
  const { activeModal, setActiveModal } = useSlotGame();
  if (activeModal !== 'paytable') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Official Paytable & RTP Specification
            </h3>
            <p className="text-xs text-cyan-400 font-mono mt-0.5">
              Certified 3-Reel Math Specification &bull; v1.0
            </p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Core Math Metrics Cards (Page 3 of Spec) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3 text-center">
            <div className="text-xl font-black text-purple-300 font-mono">94.90%</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Return To Player (RTP)
            </div>
          </div>
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3 text-center">
            <div className="text-xl font-black text-cyan-300 font-mono">5.10%</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              House Edge
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 text-center">
            <div className="text-xl font-black text-emerald-300 font-mono">29.8%</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Hit Rate (~1 in 3.4)
            </div>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 text-center">
            <div className="text-xl font-black text-amber-300 font-mono">6.84</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Volatility Index (σ)
            </div>
          </div>
        </div>

        {/* Published Paytable Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60 mb-6">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[11px] uppercase font-mono text-slate-400 bg-white/5">
                <th className="py-2.5 px-3">Winning Line</th>
                <th className="py-2.5 px-3">Payout</th>
                <th className="py-2.5 px-3">Probability</th>
                <th className="py-2.5 px-3">Ways (of 32,768)</th>
                <th className="py-2.5 px-3">RTP Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {PAYTABLE.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.04]">
                  <td className="py-2.5 px-3 font-sans font-bold text-white flex items-center gap-1.5">
                    <span className="text-lg">{row.pattern}</span>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-amber-400">{row.payout}× bet</td>
                  <td className="py-2.5 px-3 text-slate-300">{row.probability}</td>
                  <td className="py-2.5 px-3 text-cyan-300">{formatCoins(row.ways)}</td>
                  <td className="py-2.5 px-3 text-purple-300 font-semibold">{row.rtpShare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Reel Strip Composition */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 mb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 font-mono">
            32-Stop Reel Strip Breakdown (Identical on all 3 reels)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-2 rounded bg-slate-950/60 border border-white/5">
              <span className="font-bold text-rose-400">7</span>: 1 stop (3.1%)
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5">
              <span className="font-bold text-cyan-400">◆ Diamond</span>: 2 stops (6.3%)
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5">
              <span className="font-bold text-amber-400">BAR</span>: 4 stops (12.5%)
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5">
              <span className="font-bold text-yellow-400">🔔 Bell</span>: 6 stops (18.8%)
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5">
              <span className="font-bold text-red-400">🍉 Melon</span>: 8 stops (25.0%)
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5">
              <span className="font-bold text-pink-400">🍒 Cherry</span>: 11 stops (34.4%)
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
            Total Combinations = 32 × 32 × 32 = <strong>32,768</strong> independent combinations.
            Winning ways = <strong>9,755</strong> (29.77% hit rate). Losing ways = <strong>23,013</strong> (70.23%).
          </p>
        </div>

        <button
          onClick={() => setActiveModal(null)}
          className="w-full rounded-xl bg-cyan-500 py-2.5 font-bold text-slate-950 hover:bg-cyan-400 transition text-xs uppercase"
        >
          Return to Game
        </button>
      </div>
    </div>
  );
}
