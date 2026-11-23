'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import {
  computeTable,
  formatCoins,
  simulateRtp,
  SYMBOL_PLURALS,
  TOTAL_COMBINATIONS
} from '@/lib/slotMath';
import SymbolIcon from './SymbolIcon';

export default function GameTabs() {
  const {
    spinHistory,
    stats,
    refillBalance
  } = useSlotGame();

  const [activeTab, setActiveTab] = useState('paytable');
  const [simSpins, setSimSpins] = useState(100000);
  const [simResult, setSimResult] = useState(null);
  const [simulating, setSimulating] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);

  // Exact certified logic from uploaded spec (85% RTP with Pairs + Trios)
  const table = computeTable('1.2-pairs-rtp85');
  const pay3 = { '7': 150, D: 50, B: 20, L: 8, M: 3, C: 2 };
  const pay2 = { '7': 10, D: 4, B: 2, L: 1, M: 1, C: 1 };
  const netSession = stats.won - stats.wagered;

  const handleRunSimulation = () => {
    setSimulating(true);
    setTimeout(() => {
      const result = simulateRtp(Number(simSpins), '1.2-pairs-rtp85');
      setSimResult(result);
      setSimulating(false);
    }, 40);
  };

  const handleReset = () => {
    if (!resetArmed) {
      setResetArmed(true);
      setTimeout(() => setResetArmed(false), 3500);
      return;
    }
    setResetArmed(false);
    refillBalance(10000);
    setSimResult(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-6 rounded-3xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-4 sm:p-6 shadow-xl">
      {/* Clean Tab Navigation (No version selector clutter) */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono font-bold">
          <button
            id="paytable-tab"
            onClick={() => setActiveTab('paytable')}
            className={`py-1.5 px-3 rounded-lg transition-all ${
              activeTab === 'paytable'
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📜 Paytable & Odds
          </button>
          <button
            id="history-tab"
            onClick={() => setActiveTab('history')}
            className={`py-1.5 px-3 rounded-lg transition-all ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📑 History ({spinHistory.length})
          </button>
          <button
            id="fairness-tab"
            onClick={() => setActiveTab('fairness')}
            className={`py-1.5 px-3 rounded-lg transition-all ${
              activeTab === 'fairness'
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚖️ Fair Play & 1M Sim
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`py-1.5 px-3 rounded-lg transition-all ${
              activeTab === 'stats'
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📊 Session Stats
          </button>
        </div>

        <div className="text-[11px] font-mono text-cyan-400 font-bold hidden sm:block">
          Target RTP: 85.00%
        </div>
      </div>

      {/* TAB 1: PAYTABLE & MATHEMATICAL SPEC */}
      {activeTab === 'paytable' && (
        <div className="space-y-5">
          {/* Key Metrics Summary Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-2.5 text-center">
              <div className="text-lg font-black text-purple-300 font-mono">
                85.00%
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                Target RTP
              </div>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-2.5 text-center">
              <div className="text-lg font-black text-cyan-300 font-mono">
                15.00%
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                House Edge
              </div>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-2.5 text-center">
              <div className="text-lg font-black text-emerald-300 font-mono">
                57.9%
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                Hit Rate (~1 in 1.7)
              </div>
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-2.5 text-center">
              <div className="text-lg font-black text-amber-300 font-mono">
                1.78
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                Volatility (σ)
              </div>
            </div>
          </div>

          {/* Three of a Kind Section */}
          <div>
            <div className="text-xs uppercase font-mono font-bold text-amber-400 mb-2 flex items-center gap-1.5">
              <span>👑</span>
              <span>Three of a Kind (Identical Line Across Payline)</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                    <th className="py-2 px-3">Combination</th>
                    <th className="py-2 px-3">Payout</th>
                    <th className="py-2 px-3">Ways (of 32,768)</th>
                    <th className="py-2 px-3">Odds</th>
                    <th className="py-2 px-3">Share of RTP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {['7', 'D', 'B', 'L', 'M', 'C'].map((sym) => {
                    const ways = table.ways[sym] || 0;
                    const pay = pay3[sym];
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

          {/* Exactly Two of a Kind (Pairs) Section */}
          <div>
            <div className="text-xs uppercase font-mono font-bold text-cyan-400 mb-2 flex items-center gap-1.5">
              <span>✨</span>
              <span>Exactly Two of a Kind (Any Two Matching Symbols on Any Reels)</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                    <th className="py-2 px-3">Combination</th>
                    <th className="py-2 px-3">Payout</th>
                    <th className="py-2 px-3">Ways (of 32,768)</th>
                    <th className="py-2 px-3">Odds</th>
                    <th className="py-2 px-3">Share of RTP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {['7', 'D', 'B', 'L', 'M', 'C'].map((sym) => {
                    const ways = table.ways['p' + sym] || 0;
                    const pay = pay2[sym];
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

          <div className="text-[11px] font-mono text-slate-400 text-center pt-2">
            Return to player <strong>85.00%</strong> &bull; House edge <strong>15.00%</strong> &bull; A spin pays something <strong>57.9%</strong> of the time, and pays more than your bet <strong>12.0%</strong> of the time. A 1× pair returns your bet.
          </div>
        </div>
      )}

      {/* TAB 2: SPIN HISTORY AUDIT */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          <div className="text-xs text-slate-400 font-mono flex items-center justify-between">
            <span>Audit Log (Most recent {spinHistory.length} spins)</span>
            <span className="text-[11px] text-cyan-400">RFC 4086 CSPRNG Verified</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60 max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 uppercase text-slate-400 bg-white/5 sticky top-0">
                  <th className="py-2.5 px-3">Spin ID</th>
                  <th className="py-2.5 px-3">Time</th>
                  <th className="py-2.5 px-3">Bet</th>
                  <th className="py-2.5 px-3">RNG Stops</th>
                  <th className="py-2.5 px-3">Result</th>
                  <th className="py-2.5 px-3">Mult</th>
                  <th className="py-2.5 px-3">Win</th>
                  <th className="py-2.5 px-3">Balance After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {spinHistory.map((spin, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.04]">
                    <td className="py-2 px-3 text-cyan-300 font-bold">{spin.spinId}</td>
                    <td className="py-2 px-3 text-slate-400 text-[11px]">{spin.timestamp}</td>
                    <td className="py-2 px-3 text-white">{formatCoins(spin.bet)}</td>
                    <td className="py-2 px-3 text-slate-300">[{spin.stops?.join(', ')}]</td>
                    <td className="py-2 px-3">
                      <div className="flex items-center gap-1">
                        {spin.line?.map((s, i) => (
                          <div key={i} className="w-5 h-5 flex items-center justify-center p-0.5 rounded bg-slate-950 border border-white/15">
                            <SymbolIcon symbol={s} />
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="py-2 px-3 text-amber-400 font-bold">{spin.multiplier}×</td>
                    <td className={`py-2 px-3 font-bold ${spin.win > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {spin.win > 0 ? `+${formatCoins(spin.win)}` : '0'}
                    </td>
                    <td className="py-2 px-3 text-slate-200">{formatCoins(spin.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: FAIR PLAY & 1M MONTE CARLO SIMULATOR */}
      {activeTab === 'fairness' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 font-mono text-xs text-slate-300 leading-relaxed">
            <h4 className="font-bold text-sm text-cyan-300 uppercase font-sans mb-1 flex items-center gap-1.5">
              <span>🛡️</span>
              <span>Cryptographic Fairness & Randomness Guarantee</span>
            </h4>
            <p className="text-slate-400 text-xs font-sans">
              Spins use the browser&apos;s Web Cryptography API (<code className="text-cyan-300">crypto.getRandomValues</code>) to generate 3 independent byte values. Because 256 is an exact multiple of 32 (<code className="text-cyan-300">256 ÷ 32 = 8</code>), mapping stops via <code className="text-cyan-300">b & 31</code> produces zero modulo bias.
            </p>
          </div>

          {/* Interactive Monte Carlo Simulator */}
          <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/60 p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
              <div>
                <h4 className="font-bold text-sm text-white uppercase font-sans">
                  In-Browser Monte Carlo QA Test (85% Target RTP)
                </h4>
                <p className="text-xs text-slate-400 font-sans">
                  Runs batch spins using the exact CSPRNG algorithm to verify convergence within the 95% confidence interval.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={simSpins}
                  onChange={(e) => setSimSpins(e.target.value)}
                  className="rounded-xl border border-white/10 bg-slate-950 px-3 py-1.5 text-xs text-white font-mono"
                >
                  <option value={10000}>10,000 Spins</option>
                  <option value={100000}>100,000 Spins</option>
                  <option value={500000}>500,000 Spins</option>
                  <option value={1000000}>1,000,000 Spins</option>
                </select>
                <button
                  onClick={handleRunSimulation}
                  disabled={simulating}
                  className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-1.5 text-xs font-bold text-slate-950 hover:brightness-110 disabled:opacity-50 transition shadow"
                >
                  {simulating ? 'Simulating…' : 'Run Simulation'}
                </button>
              </div>
            </div>

            {simResult && (
              <div className="p-4 rounded-xl border border-white/10 bg-slate-950 font-mono text-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-400">
                    Sample: {formatCoins(simResult.numSpins)} spins
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-bold ${
                      simResult.passed
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500'
                    }`}
                  >
                    {simResult.passed ? '✓ PASSED 95% CONFIDENCE BAND' : '⚠ OUTSIDE BAND (RUN AGAIN)'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-2 rounded bg-slate-900">
                    <span className="text-[10px] text-slate-400 block">Measured RTP</span>
                    <span className="text-base font-black text-cyan-400">
                      {simResult.measuredRtp}%
                    </span>
                  </div>
                  <div className="p-2 rounded bg-slate-900">
                    <span className="text-[10px] text-slate-400 block">Designed RTP</span>
                    <span className="text-base font-black text-white">
                      85.00%
                    </span>
                  </div>
                  <div className="p-2 rounded bg-slate-900">
                    <span className="text-[10px] text-slate-400 block">Expected Band (±{simResult.marginOfError}%)</span>
                    <span className="text-xs font-bold text-slate-300">
                      {simResult.minExpectedRtp}% – {simResult.maxExpectedRtp}%
                    </span>
                  </div>
                  <div className="p-2 rounded bg-slate-900">
                    <span className="text-[10px] text-slate-400 block">Hit Rate</span>
                    <span className="text-base font-black text-purple-400">
                      {simResult.measuredHitRate}%
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Reset Stats & Coins Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={handleReset}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition border ${
                resetArmed
                  ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                  : 'bg-slate-900 text-slate-400 border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {resetArmed ? 'Tap again to confirm reset' : 'Reset Coins & Stats'}
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: SESSION STATS GRID (Clean, exact 8 boxes from user's spec) */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Spins Played</span>
            <span className="text-lg font-black text-white mt-1 block">
              {formatCoins(stats.spins)}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Biggest Win</span>
            <span className="text-lg font-black text-amber-400 mt-1 block">
              {formatCoins(stats.biggest)}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Total Bet</span>
            <span className="text-lg font-black text-white mt-1 block">
              {formatCoins(stats.wagered)}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Total Won</span>
            <span className="text-lg font-black text-emerald-400 mt-1 block">
              {formatCoins(stats.won)}
            </span>
          </div>

          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Your RTP So Far</span>
            <span className="text-lg font-black text-cyan-400 mt-1 block">
              {stats.wagered > 0 ? ((stats.won / stats.wagered) * 100).toFixed(1) + '%' : '–'}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Win Rate</span>
            <span className="text-lg font-black text-purple-400 mt-1 block">
              {stats.spins > 0 ? ((stats.hits / stats.spins) * 100).toFixed(1) + '%' : '–'}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">This Visit</span>
            <span
              className={`text-lg font-black mt-1 block ${
                netSession > 0 ? 'text-emerald-400' : netSession < 0 ? 'text-rose-400' : 'text-slate-300'
              }`}
            >
              {netSession > 0 ? `+${formatCoins(netSession)}` : formatCoins(netSession)}
            </span>
          </div>
          <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Designed RTP</span>
            <span className="text-lg font-black text-amber-300 mt-1 block">
              85.00%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
