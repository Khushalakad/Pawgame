'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import {
  computeTable,
  formatCoins,
  SYMBOL_NAMES,
  SYMBOL_PLURALS,
  TOTAL_COMBINATIONS
} from '@/lib/slotMath';
import SymbolIcon from './SymbolIcon';

export default function PaytableModal() {
  const { activeModal, setActiveModal } = useSlotGame();
  if (activeModal !== 'paytable') return null;

  // Exact certified logic from uploaded files (85% RTP with Pairs + Trios)
  const table = computeTable('1.2-pairs-rtp85');
  const pay3 = { '7': 150, D: 50, B: 20, L: 8, M: 3, C: 2 };
  const pay2 = { '7': 10, D: 4, B: 2, L: 1, M: 1, C: 1 };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-7 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Official Paytable & Math Spec
            </h3>
            <p className="text-xs text-cyan-400 font-mono mt-0.5">
              Certified 3-Reel Math Specification &bull; 85.00% Target RTP (Pairs + Trios)
            </p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Core Math Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3 text-center">
            <div className="text-xl font-black text-purple-300 font-mono">
              {table.rtpPercent}%
            </div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Return To Player (RTP)
            </div>
          </div>
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3 text-center">
            <div className="text-xl font-black text-cyan-300 font-mono">
              {table.houseEdgePercent}%
            </div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              House Edge
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 text-center">
            <div className="text-xl font-black text-emerald-300 font-mono">
              {table.hitRatePercent}%
            </div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Hit Rate (~1 in {(1 / table.hitRate).toFixed(1)})
            </div>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 text-center">
            <div className="text-xl font-black text-amber-300 font-mono">
              {table.sigma}
            </div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              Volatility Index (σ)
            </div>
          </div>
        </div>

        {/* Three of a Kind Section */}
        <div className="mb-5">
          <div className="text-xs uppercase font-mono font-bold text-amber-400 mb-2 flex items-center gap-1.5">
            <span>👑</span>
            <span>Three of a Kind (Any 3 Identical Across Payline)</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase font-mono text-slate-400 bg-white/5">
                  <th className="py-2 px-3">Symbol</th>
                  <th className="py-2 px-3">Payout</th>
                  <th className="py-2 px-3">Ways (of 32,768)</th>
                  <th className="py-2 px-3">Odds</th>
                  <th className="py-2 px-3">Share of RTP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {['7', 'D', 'B', 'L', 'M', 'C'].map((sym) => {
                  const ways = table.ways[sym] || 0;
                  const prob = ways / TOTAL_COMBINATIONS;
                  const pay = pay3[sym] || 0;
                  const share = ((ways * pay) / (table.rtp * TOTAL_COMBINATIONS)) * 100;

                  return (
                    <tr key={sym} className="hover:bg-white/[0.04]">
                      <td className="py-2 px-3 font-sans font-bold text-white flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <div className="w-5 h-5"><SymbolIcon symbol={sym} /></div>
                          <div className="w-5 h-5"><SymbolIcon symbol={sym} /></div>
                          <div className="w-5 h-5"><SymbolIcon symbol={sym} /></div>
                        </div>
                        <span className="text-xs text-slate-300">Three {SYMBOL_PLURALS[sym]}</span>
                      </td>
                      <td className="py-2 px-3 font-bold text-amber-400">{pay}×</td>
                      <td className="py-2 px-3 text-cyan-300">{ways}</td>
                      <td className="py-2 px-3 text-slate-300">
                        1 in {ways > 0 ? (TOTAL_COMBINATIONS / ways).toFixed(ways <= 8 ? 0 : 1) : '–'}
                      </td>
                      <td className="py-2 px-3 text-purple-300 font-semibold">{share.toFixed(2)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pairs Section (Canonical uploaded logic: any 2 matching symbols) */}
        <div className="mb-6">
          <div className="text-xs uppercase font-mono font-bold text-cyan-400 mb-2 flex items-center gap-1.5">
            <span>✨</span>
            <span>Two of a Kind (Any 2 Matching on Any Reels)</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase font-mono text-slate-400 bg-white/5">
                  <th className="py-2 px-3">Combination</th>
                  <th className="py-2 px-3">Payout</th>
                  <th className="py-2 px-3">Ways</th>
                  <th className="py-2 px-3">Odds</th>
                  <th className="py-2 px-3">Share of RTP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {['7', 'D', 'B', 'L', 'M', 'C'].map((sym) => {
                  const ways = table.ways['p' + sym] || 0;
                  const prob = ways / TOTAL_COMBINATIONS;
                  const pay = pay2[sym] || 0;
                  const share = ((ways * pay) / (table.rtp * TOTAL_COMBINATIONS)) * 100;

                  return (
                    <tr key={sym} className="hover:bg-white/[0.04]">
                      <td className="py-2 px-3 font-sans font-bold text-white flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <div className="w-5 h-5"><SymbolIcon symbol={sym} /></div>
                          <div className="w-5 h-5"><SymbolIcon symbol={sym} /></div>
                        </div>
                        <span className="text-xs text-slate-300">Two {SYMBOL_PLURALS[sym]}</span>
                      </td>
                      <td className="py-2 px-3 font-bold text-cyan-400">{pay}×</td>
                      <td className="py-2 px-3 text-cyan-300">{formatCoins(ways)}</td>
                      <td className="py-2 px-3 text-slate-300">
                        1 in {(TOTAL_COMBINATIONS / ways).toFixed(1)}
                      </td>
                      <td className="py-2 px-3 text-purple-300 font-semibold">{share.toFixed(2)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 32-Stop Reel Strip Breakdown */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 mb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 font-mono">
            Interleaved 32-Stop Reel Strip Layout (Identical across all 3 reels)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-2 rounded bg-slate-950/60 border border-white/5 flex items-center gap-2">
              <div className="w-5 h-5"><SymbolIcon symbol="7" /></div>
              <span><strong>7:</strong> 1 stop (3.1%)</span>
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5 flex items-center gap-2">
              <div className="w-5 h-5"><SymbolIcon symbol="D" /></div>
              <span><strong>Diamond:</strong> 2 stops (6.3%)</span>
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5 flex items-center gap-2">
              <div className="w-5 h-5"><SymbolIcon symbol="B" /></div>
              <span><strong>BAR:</strong> 4 stops (12.5%)</span>
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5 flex items-center gap-2">
              <div className="w-5 h-5"><SymbolIcon symbol="L" /></div>
              <span><strong>Bell:</strong> 6 stops (18.8%)</span>
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5 flex items-center gap-2">
              <div className="w-5 h-5"><SymbolIcon symbol="M" /></div>
              <span><strong>Melon:</strong> 8 stops (25.0%)</span>
            </div>
            <div className="p-2 rounded bg-slate-950/60 border border-white/5 flex items-center gap-2">
              <div className="w-5 h-5"><SymbolIcon symbol="C" /></div>
              <span><strong>Cherry:</strong> 11 stops (34.4%)</span>
            </div>
          </div>
        </div>

        <div className="text-[11px] text-slate-400 font-mono text-center">
          Certified under International iGaming Math Compliance Standards &bull; RNG RFC 4086
        </div>
      </div>
    </div>
  );
}
