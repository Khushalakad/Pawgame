'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { calculateBankrollReserve, runRtpSimulation, formatCoins } from '@/lib/slotMath';

export default function AdminDashboardModal() {
  const { activeModal, setActiveModal, adminMetrics, balance } = useSlotGame();
  const [simSpins, setSimSpins] = useState(10000);
  const [simResult, setSimResult] = useState(null);
  const [simulating, setSimulating] = useState(false);

  if (activeModal !== 'admin') return null;

  // Calculate live bankroll reserve required by the formula (Page 6 of Specification)
  const bankrollDetails = calculateBankrollReserve(5000, 20000, balance);

  const handleRunSimulation = () => {
    setSimulating(true);
    setTimeout(() => {
      const result = runRtpSimulation(Number(simSpins), 100);
      setSimResult(result);
      setSimulating(false);
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Platform Admin & Mathematical Auditor Dashboard
            </h3>
            <p className="text-xs text-amber-400 font-mono">
              Live GGR &bull; Certified RTP Drift Monitor &bull; Bankroll Reserve (Spec Section 6 & 7)
            </p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Live Financial Metrics Grid (Section 6 & 7) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-center">
            <div className="text-xs text-slate-400 font-mono uppercase">Total Wagered</div>
            <div className="text-xl font-black text-white font-mono mt-0.5">
              {formatCoins(adminMetrics.totalBets)}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-center">
            <div className="text-xs text-slate-400 font-mono uppercase">Total Paid Out</div>
            <div className="text-xl font-black text-rose-400 font-mono mt-0.5">
              {formatCoins(adminMetrics.totalWins)}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-center">
            <div className="text-xs text-slate-400 font-mono uppercase">Gross Revenue (GGR)</div>
            <div className={`text-xl font-black font-mono mt-0.5 ${adminMetrics.ggr >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {formatCoins(adminMetrics.ggr)}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-center">
            <div className="text-xs text-slate-400 font-mono uppercase">Measured RTP</div>
            <div className="text-xl font-black text-cyan-400 font-mono mt-0.5">
              {adminMetrics.actualRtp}%
            </div>
            <div className="text-[10px] text-slate-500 font-mono">Target: 94.90%</div>
          </div>
        </div>

        {/* Bankroll Reserve Formula Card (Page 6 of Specification) */}
        <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-4 sm:p-5 mb-6 font-mono text-xs">
          <h4 className="font-bold text-sm uppercase text-purple-300 font-sans mb-2 flex items-center justify-between">
            <span>Bankroll Reserve Calculator</span>
            <span className="text-xs font-mono text-slate-400">Section 6 Formula</span>
          </h4>
          <p className="text-slate-300 mb-3 font-sans leading-relaxed text-xs">
            The platform must hold enough cash to pay the largest possible win plus a bad run.
            <code className="block mt-1 p-2 rounded bg-slate-950/80 border border-white/10 text-cyan-300 text-[11px]">
              Reserve ≥ (max_bet × 1000) + 3 × σ × max_bet × √(daily_spins) + 100% of player balances
            </code>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-white/10">
            <div>
              <span className="text-slate-400 block text-[10px]">7-7-7 Max Win Cover:</span>
              <span className="text-white font-bold">{formatCoins(bankrollDetails.maxWinReserve)} coins</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Statistical 3σ Swing:</span>
              <span className="text-white font-bold">{formatCoins(bankrollDetails.swingReserve)} coins</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Total Required Reserve:</span>
              <span className="text-emerald-400 font-black text-sm">
                {formatCoins(bankrollDetails.totalRequired)} coins
              </span>
            </div>
          </div>
        </div>

        {/* High-Speed Monte Carlo QA Simulator (Page 12 of Specification) */}
        <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/60 p-4 sm:p-5 mb-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
            <div>
              <h4 className="font-bold text-sm text-cyan-300 uppercase font-sans">
                Developer QA Test: Live RTP & Confidence Interval Simulator
              </h4>
              <p className="text-[11px] text-slate-400 font-sans">
                Tests N random spins using the CSPRNG algorithm against the 95% confidence band (Spec Page 12)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={simSpins}
                onChange={(e) => setSimSpins(e.target.value)}
                className="rounded-xl border border-white/10 bg-slate-950 px-3 py-1.5 text-xs text-white font-mono"
              >
                <option value={1000}>1,000 Spins</option>
                <option value={10000}>10,000 Spins</option>
                <option value={100000}>100,000 Spins</option>
              </select>
              <button
                onClick={handleRunSimulation}
                disabled={simulating}
                className="rounded-xl bg-cyan-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
              >
                {simulating ? 'Simulating...' : 'Run QA Simulation'}
              </button>
            </div>
          </div>

          {simResult && (
            <div className="mt-4 p-4 rounded-xl border border-white/10 bg-slate-950 font-mono text-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400">Simulation Sample: {formatCoins(simResult.numSpins)} spins</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                  simResult.passed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500' : 'bg-rose-500/20 text-rose-300 border border-rose-500'
                }`}>
                  {simResult.passed ? '✓ PASSED 95% CONFIDENCE BAND' : '⚠ DRIFT DETECTED'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-2 rounded bg-slate-900">
                  <span className="text-[10px] text-slate-400 block">Measured RTP</span>
                  <span className="text-base font-black text-cyan-400">{simResult.measuredRtp}%</span>
                </div>
                <div className="p-2 rounded bg-slate-900">
                  <span className="text-[10px] text-slate-400 block">Theoretical RTP</span>
                  <span className="text-base font-black text-white">{simResult.theoreticalRtp}%</span>
                </div>
                <div className="p-2 rounded bg-slate-900">
                  <span className="text-[10px] text-slate-400 block">Expected 95% Band</span>
                  <span className="text-xs font-bold text-slate-300">{simResult.minExpectedRtp}% – {simResult.maxExpectedRtp}%</span>
                </div>
                <div className="p-2 rounded bg-slate-900">
                  <span className="text-[10px] text-slate-400 block">Measured Hit Rate</span>
                  <span className="text-base font-black text-purple-400">{simResult.measuredHitRate}%</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => setActiveModal(null)}
          className="w-full rounded-xl bg-slate-800 py-2.5 font-bold text-slate-300 hover:bg-slate-700 text-xs uppercase"
        >
          Close Dashboard
        </button>
      </div>
    </div>
  );
}
