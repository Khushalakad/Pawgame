'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import {
  calculateBankrollReserve,
  simulateRtp,
  formatCoins,
  DAILY_FEASIBILITY_SCHEDULE
} from '@/lib/slotMath';

export default function AdminDashboardModal() {
  const {
    activeModal,
    setActiveModal,
    adminMetrics,
    ownerVault,
    revolvingPool,
    dailyFeasibility,
    updateDailyFeasibility,
    withdrawals,
    approveWithdrawal,
    rejectWithdrawal,
    balance
  } = useSlotGame();

  const [activeAdminTab, setActiveAdminTab] = useState('owner'); // 'owner' | 'approvals' | 'feasibility' | 'auditor'
  const [simSpins, setSimSpins] = useState(10000);
  const [simResult, setSimResult] = useState(null);
  const [simulating, setSimulating] = useState(false);
  const [customRtpInput, setCustomRtpInput] = useState(dailyFeasibility?.effectiveRtp || 85);
  const [approvalFeedback, setApprovalFeedback] = useState('');

  if (activeModal !== 'admin') return null;

  const bankrollDetails = calculateBankrollReserve(5000, 20000, balance, '1.2-pairs-rtp85');
  const pendingWithdrawals = withdrawals.filter(w => w.status === 'PENDING_OWNER_APPROVAL');
  const pastWithdrawals = withdrawals.filter(w => w.status !== 'PENDING_OWNER_APPROVAL');

  const handleRunSimulation = () => {
    setSimulating(true);
    setTimeout(() => {
      const result = simulateRtp(Number(simSpins), '1.2-pairs-rtp85');
      setSimResult(result);
      setSimulating(false);
    }, 50);
  };

  const handleApplyFeasibility = (pct) => {
    updateDailyFeasibility(pct);
    setCustomRtpInput(pct);
    setApprovalFeedback(`Today's win feasibility updated to ${pct}%!`);
    setTimeout(() => setApprovalFeedback(''), 3000);
  };

  const handleOwnerApprove = (id) => {
    const res = approveWithdrawal(id);
    setApprovalFeedback(res.msg);
    setTimeout(() => setApprovalFeedback(''), 4000);
  };

  const handleOwnerReject = (id) => {
    const res = rejectWithdrawal(id, 'Rejected by Owner after audit review');
    setApprovalFeedback(res.msg);
    setTimeout(() => setApprovalFeedback(''), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-4xl rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white flex items-center gap-2">
              <span>👑</span>
              <span>365 <span className="text-amber-400">SLOTS</span> &bull; Owner Vault & Desk</span>
            </h3>
            <p className="text-xs text-amber-300 font-sans font-bold mt-0.5">
              30% Owner Vault &bull; 70% Revolving Pool &bull; Daily Win Feasibility &bull; Withdrawal Approvals
            </p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Feedback Alert */}
        {approvalFeedback && (
          <div className="p-3 rounded-xl mb-4 text-xs font-semibold bg-emerald-950/80 border border-emerald-500 text-emerald-300 flex items-center justify-between">
            <span>{approvalFeedback}</span>
            <button onClick={() => setApprovalFeedback('')} className="text-white opacity-60 hover:opacity-100">✕</button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5 text-xs font-serif font-black uppercase">
          <button
            onClick={() => setActiveAdminTab('owner')}
            className={`py-2 px-3 rounded-xl transition cursor-pointer ${
              activeAdminTab === 'owner'
                ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 font-black shadow-md'
                : 'bg-[#003c3b] text-slate-300 hover:bg-[#003c3b]/80 border border-white/5'
            }`}
          >
            🏦 20% Owner & 80% Pool
          </button>
          <button
            onClick={() => setActiveAdminTab('approvals')}
            className={`py-2 px-3 rounded-xl transition cursor-pointer relative ${
              activeAdminTab === 'approvals'
                ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 font-black shadow-md'
                : 'bg-[#003c3b] text-slate-300 hover:bg-[#003c3b]/80 border border-white/5'
            }`}
          >
            <span>✍️ Approvals</span>
            {pendingWithdrawals.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px]">
                {pendingWithdrawals.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveAdminTab('feasibility')}
            className={`py-2 px-3 rounded-xl transition cursor-pointer ${
              activeAdminTab === 'feasibility'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            🎯 Win Feasibility
          </button>
          <button
            onClick={() => setActiveAdminTab('auditor')}
            className={`py-2 px-3 rounded-xl transition cursor-pointer ${
              activeAdminTab === 'auditor'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            🔬 Auditor & GGR
          </button>
        </div>

        {/* TAB 1: OWNER 20% VAULT & 80% REVOLVING POOL (Requirement 13) */}
        {activeAdminTab === 'owner' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-yellow-950/30 to-slate-950 p-4">
              <span className="text-xs font-mono font-bold uppercase text-amber-300 block mb-1">
                Spec Rule #13: 20% Owner Revenue &bull; 80% Player Revolving Pool
              </span>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                When 5 (or any number of) users play on a day, <strong>20% of every wager</strong> is automatically deposited directly into the <strong>Owner’s Account</strong> as permanent house profit. The remaining <strong>80%</strong> enters the <strong>Revolving Player Prize Pool</strong>, circulating across all active users&apos; winnings and losses.
              </p>
            </div>

            {/* Split Metrics Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Owner Vault (20%) */}
              <div className="p-5 rounded-2xl border-2 border-amber-400/60 bg-slate-900/90 shadow-xl relative overflow-hidden">
                <div className="absolute top-2 right-2 text-2xl opacity-20">🏦</div>
                <div className="text-[11px] uppercase tracking-wider text-amber-300 font-mono font-bold">
                  Owner’s Account Vault (20% Direct Cut)
                </div>
                <div className="text-3xl font-black text-amber-300 font-mono my-1.5 drop-shadow">
                  🪙 {formatCoins(ownerVault.balance)}
                </div>
                <div className="text-xs text-slate-400 font-mono space-y-1 pt-2 border-t border-white/10">
                  <div className="flex justify-between">
                    <span>House Edge Cut Rate:</span>
                    <span className="text-emerald-400 font-bold">20.0% Guaranteed</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total House Revenue Earned:</span>
                    <span className="text-white font-bold">{formatCoins(ownerVault.totalCutEarned)} coins</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                    <span>Protection:</span>
                    <span className="text-cyan-400">Owner cut is never diluted by player wins</span>
                  </div>
                </div>
              </div>

              {/* Revolving Pool (80%) */}
              <div className="p-5 rounded-2xl border-2 border-cyan-400/60 bg-slate-900/90 shadow-xl relative overflow-hidden">
                <div className="absolute top-2 right-2 text-2xl opacity-20">🔄</div>
                <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-mono font-bold">
                  Revolving Player Prize Pool (80% Circulation)
                </div>
                <div className="text-3xl font-black text-cyan-300 font-mono my-1.5 drop-shadow">
                  🪙 {formatCoins(revolvingPool.balance)}
                </div>
                <div className="text-xs text-slate-400 font-mono space-y-1 pt-2 border-t border-white/10">
                  <div className="flex justify-between">
                    <span>Active Users Playing Today:</span>
                    <span className="text-white font-bold">{revolvingPool.activePlayersCount} Players</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pool Share of Bets:</span>
                    <span className="text-cyan-400 font-bold">80.0% of all player wagers</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Paid Out in Wins:</span>
                    <span className="text-rose-400 font-bold">{formatCoins(revolvingPool.totalWinsDistributed)} coins</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Players in Day Simulation Table */}
            <div className="p-4 rounded-2xl border border-white/10 bg-slate-900/60 font-mono text-xs">
              <h4 className="font-bold uppercase text-slate-300 mb-3 flex items-center justify-between">
                <span>Active Players Wager Breakdown (Today&apos;s 5 Users)</span>
                <span className="text-[10px] text-emerald-400">● 5 Online in Lobby</span>
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 text-[10px] uppercase">
                      <th className="py-2">Gamer Tag</th>
                      <th className="py-2">Wagered</th>
                      <th className="py-2">20% to Owner</th>
                      <th className="py-2">80% to Pool</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      { tag: 'CyberPaw99 (You)', wager: 10000, status: 'Active Spinning' },
                      { tag: 'NeonWolf', wager: 6500, status: 'Active Spinning' },
                      { tag: 'MechaFox', wager: 8200, status: 'Active Spinning' },
                      { tag: 'SolarProwler', wager: 4100, status: 'Active Spinning' },
                      { tag: 'ViperCat', wager: 5400, status: 'Active Spinning' }
                    ].map((p, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02]">
                        <td className="py-2 text-white font-bold">{p.tag}</td>
                        <td className="py-2 text-slate-300">{formatCoins(p.wager)}</td>
                        <td className="py-2 text-amber-400 font-bold">+{formatCoins(Math.round(p.wager * 0.20))}</td>
                        <td className="py-2 text-cyan-400 font-bold">+{formatCoins(Math.round(p.wager * 0.80))}</td>
                        <td className="py-2 text-emerald-400 text-[10px]">{p.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: OWNER WITHDRAWAL APPROVAL DESK (Requirement 15) */}
        {activeAdminTab === 'approvals' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3.5 rounded-2xl border border-cyan-500/30 bg-cyan-950/20 text-xs">
              <span className="font-bold text-cyan-300 uppercase block mb-1">
                Spec Rule #15: Two-Step Withdrawal Verification
              </span>
              <p className="text-slate-300 font-sans leading-relaxed text-xs">
                Before releasing player funds: <strong>1st</strong> the system verifies that the player has spun all their initially inserted funds. <strong>2nd</strong> the Owner must review and approve the request here.
              </p>
            </div>

            {/* Pending Requests Queue */}
            <div>
              <h4 className="font-bold text-sm uppercase text-amber-300 font-sans mb-3 flex items-center justify-between">
                <span>Pending Owner Approvals ({pendingWithdrawals.length})</span>
                <span className="text-xs font-mono text-slate-400">Action Required</span>
              </h4>

              {pendingWithdrawals.length === 0 ? (
                <div className="p-6 rounded-2xl border border-white/10 bg-slate-900/40 text-center text-slate-500 font-sans">
                  No pending withdrawal requests awaiting owner approval right now.
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingWithdrawals.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 rounded-2xl border-2 border-amber-400/50 bg-slate-900/90 shadow-lg space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
                        <div>
                          <span className="text-sm font-bold text-white block">
                            Player: {req.gamerTag}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Request ID: {req.id} &bull; Time: {req.requestedAt}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-black text-amber-300 font-mono">
                            🪙 {formatCoins(req.amount)} Coins
                          </span>
                          <span className="text-[10px] text-emerald-400 block font-bold">
                            ✓ Step 1: Initial Deposit Fully Spun
                          </span>
                        </div>
                      </div>

                      {/* Verification Audit Card */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-300 bg-slate-950 p-2.5 rounded-xl border border-white/5">
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Initial Inserted:</span>
                          <span className="font-bold text-white">{formatCoins(req.initialDeposit)}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Total Amount Spun:</span>
                          <span className="font-bold text-cyan-400">{formatCoins(req.totalSpun)}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Requirement Met:</span>
                          <span className="font-bold text-emerald-400">100% Spun (Eligible)</span>
                        </div>
                      </div>

                      {/* Owner Decision Action Buttons */}
                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          onClick={() => handleOwnerReject(req.id)}
                          className="px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-500/50 font-bold text-xs uppercase transition cursor-pointer"
                        >
                          ✕ Reject & Refund
                        </button>
                        <button
                          onClick={() => handleOwnerApprove(req.id)}
                          className="px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs uppercase shadow-md hover:brightness-110 active:scale-95 transition cursor-pointer"
                        >
                          ✓ Approve & Dispatch
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Processed History */}
            {pastWithdrawals.length > 0 && (
              <div className="mt-6 pt-4 border-t border-white/10">
                <h4 className="font-bold text-xs uppercase text-slate-400 font-sans mb-2">
                  Previously Processed Approvals ({pastWithdrawals.length})
                </h4>
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {pastWithdrawals.map((req) => (
                    <div
                      key={req.id}
                      className="p-2.5 rounded-xl border border-white/5 bg-slate-900/40 flex items-center justify-between text-[11px]"
                    >
                      <div>
                        <span className="text-white font-bold">{req.gamerTag}:</span>{' '}
                        <span className="text-slate-300">{formatCoins(req.amount)} coins</span>
                        <span className="text-[10px] text-slate-500 ml-2">{req.requestedAt}</span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                          req.status === 'APPROVED'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: DAILY WINNING FEASIBILITY (Requirement 12) */}
        {activeAdminTab === 'feasibility' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3.5 rounded-2xl border border-purple-500/30 bg-purple-950/20 text-xs">
              <span className="font-bold text-purple-300 uppercase block mb-1">
                Spec Rule #12: Daily Winning Feasibility Control
              </span>
              <p className="text-slate-300 font-sans leading-relaxed text-xs">
                The winning feasibility of the platform changes dynamically by day or can be manually calibrated by the Owner. Select a preset or set an exact win feasibility percentage below.
              </p>
            </div>

            {/* Current Active Feasibility Status Card */}
            <div className="p-4 rounded-2xl border-2 border-purple-400/50 bg-slate-900 p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  Today&apos;s Active Win Feasibility
                </span>
                <div className="text-3xl font-black text-purple-300 font-mono mt-0.5">
                  {dailyFeasibility.effectiveRtp}% <span className="text-sm text-slate-400 font-sans font-normal">({dailyFeasibility.day})</span>
                </div>
                <span className="text-[11px] text-cyan-400 mt-1 block">
                  {dailyFeasibility.description}
                </span>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  Status: Active Live
                </span>
              </div>
            </div>

            {/* Quick Presets for Win Feasibility */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Quick Feasibility Presets (Click to Apply Immediately)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Conservative', rtp: 75, icon: '🛡️' },
                  { label: 'Steady / Balanced', rtp: 82, icon: '⚖️' },
                  { label: 'Prime Standard', rtp: 88, icon: '⭐' },
                  { label: 'Weekend Fiesta', rtp: 94, icon: '🎉' }
                ].map((preset) => (
                  <button
                    key={preset.rtp}
                    onClick={() => handleApplyFeasibility(preset.rtp)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center transition cursor-pointer ${
                      dailyFeasibility.effectiveRtp === preset.rtp
                        ? 'border-purple-400 bg-purple-950/60 text-white shadow-md'
                        : 'border-white/10 bg-slate-900/60 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-xl mb-0.5">{preset.icon}</span>
                    <span className="font-bold text-white text-xs">{preset.rtp}% RTP</span>
                    <span className="text-[10px] text-slate-400">{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Feasibility Slider */}
            <div className="p-4 rounded-2xl border border-white/10 bg-slate-900/60 space-y-3">
              <label className="block text-xs font-semibold uppercase text-slate-300">
                Custom Feasibility Slider (50% – 99%)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="50"
                  max="99"
                  value={customRtpInput}
                  onChange={(e) => setCustomRtpInput(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <span className="text-xl font-black text-purple-300 font-mono min-w-[65px] text-right">
                  {customRtpInput}%
                </span>
              </div>
              <button
                onClick={() => handleApplyFeasibility(customRtpInput)}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase tracking-wider text-xs transition cursor-pointer"
              >
                Apply Custom {customRtpInput}% Win Feasibility For Today
              </button>
            </div>

            {/* 7-Day Calendar Schedule Table */}
            <div className="p-4 rounded-2xl border border-white/10 bg-slate-900/40">
              <span className="font-bold uppercase text-slate-300 block mb-2 text-xs">
                Certified 7-Day Feasibility Schedule
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                {Object.entries(DAILY_FEASIBILITY_SCHEDULE).map(([dayName, data]) => (
                  <div
                    key={dayName}
                    className={`p-2 rounded-lg border ${
                      dailyFeasibility.day === dayName
                        ? 'border-purple-400 bg-purple-950/30 text-white'
                        : 'border-white/5 bg-slate-950 text-slate-400'
                    }`}
                  >
                    <div className="font-bold text-white flex justify-between">
                      <span>{dayName}</span>
                      <span className="text-purple-300">{data.baseRtp}%</span>
                    </div>
                    <span className="text-[9px] text-slate-500 block truncate">{data.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AUDITOR & GGR */}
        {activeAdminTab === 'auditor' && (
          <div className="space-y-4">
            {/* Live Financial Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                <div
                  className={`text-xl font-black font-mono mt-0.5 ${
                    adminMetrics.ggr >= 0 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {formatCoins(adminMetrics.ggr)}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 text-center">
                <div className="text-xs text-slate-400 font-mono uppercase">Measured RTP</div>
                <div className="text-xl font-black text-cyan-400 font-mono mt-0.5">
                  {adminMetrics.actualRtp}%
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  Target: 85.00%
                </div>
              </div>
            </div>

            {/* Bankroll Reserve Formula Card */}
            <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-4 sm:p-5 font-mono text-xs">
              <h4 className="font-bold text-sm uppercase text-purple-300 font-sans mb-2 flex items-center justify-between">
                <span>Bankroll Reserve Calculator</span>
                <span className="text-xs font-mono text-slate-400">Section 6 Formula</span>
              </h4>
              <p className="text-slate-300 mb-3 font-sans leading-relaxed text-xs">
                The platform holds mandatory capital reserves to cover maximum payout risk plus statistical variance:
                <code className="block mt-1 p-2 rounded bg-slate-950/80 border border-white/10 text-cyan-300 text-[11px]">
                  Reserve ≥ (max_bet × 150) + 3 × σ × max_bet × √(daily_spins) + 100% of player balances
                </code>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-white/10">
                <div>
                  <span className="text-slate-400 block text-[10px]">Max Win Cover:</span>
                  <span className="text-white font-bold">{formatCoins(bankrollDetails.maxWinReserve)} coins</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Statistical 3σ Swing:</span>
                  <span className="text-white font-bold">{formatCoins(bankrollDetails.swingReserve)} coins</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Total Required Reserve:</span>
                  <span className="text-emerald-400 font-black text-sm">{formatCoins(bankrollDetails.totalRequired)} coins</span>
                </div>
              </div>
            </div>

            {/* Monte Carlo Simulator */}
            <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/60 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h4 className="font-bold text-sm text-cyan-300 uppercase font-sans">
                    Monte Carlo QA Simulator
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans">
                    Simulates N independent CSPRNG spins to verify mathematical convergence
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
                  </select>
                  <button
                    onClick={handleRunSimulation}
                    disabled={simulating}
                    className="rounded-xl bg-cyan-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-400 disabled:opacity-50 transition cursor-pointer"
                  >
                    {simulating ? 'Simulating...' : 'Run Simulation'}
                  </button>
                </div>
              </div>

              {simResult && (
                <div className="mt-4 p-4 rounded-xl border border-white/10 bg-slate-950 font-mono text-xs">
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
                      {simResult.passed ? '✓ PASSED 95% CONFIDENCE BAND' : '⚠ DRIFT DETECTED'}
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
                      <span className="text-[10px] text-slate-400 block">Theoretical RTP</span>
                      <span className="text-base font-black text-white">
                        {simResult.theoreticalRtp}%
                      </span>
                    </div>
                    <div className="p-2 rounded bg-slate-900">
                      <span className="text-[10px] text-slate-400 block">95% Expected Band</span>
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
          </div>
        )}

        <button
          onClick={() => setActiveModal(null)}
          className="w-full mt-5 rounded-xl bg-slate-800 py-2.5 font-bold text-slate-300 hover:bg-slate-700 text-xs uppercase transition cursor-pointer"
        >
          Close Dashboard
        </button>
      </div>
    </div>
  );
}
