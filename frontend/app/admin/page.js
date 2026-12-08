'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import CyberScene3D from '@/components/CyberScene3D';
import { useAuth, ADMIN_DEMO_ACCOUNT } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

export default function AdminPanelPage() {
  const { user, login, logout } = useAuth();
  const {
    usersDirectory,
    gameTables,
    spinHistory,
    ledger,
    withdrawals,
    ownerVault,
    revolvingPool,
    dailyFeasibility,
    dailySchedule,
    freeSpinsQuantity,
    updateFreeSpinsQuantity,
    updateDailyFeasibility,
    updateScheduleForDay,
    simulateMultiUserPoolRound,
    approveWithdrawal,
    rejectWithdrawal,
    adminAdjustUserPoints,
    adminToggleUserStatus,
    adminToggleUserKyc,
    adminToggleGameTableStatus,
    adminAddUser
  } = useSlotGame();

  // Admin Login Form State (shown if not logged in as Admin)
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authMsg, setAuthMsg] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState('users'); // 'users' | 'games' | 'points' | 'approvals' | 'settings'
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // Users Tab Filters & Add Player
  const [userSearch, setUserSearch] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState('ALL');
  const [showAddUser, setShowAddUser] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPoints, setNewPoints] = useState(10000);

  // Points Tab Filters & Quick Adjust
  const [ledgerFilter, setLedgerFilter] = useState('ALL');
  const [adjustUserId, setAdjustUserId] = useState('');
  const [adjustAmount, setAdjustAmount] = useState(1000);
  const [adjustReason, setAdjustReason] = useState('Admin Bonus');

  // Settings Tab
  const [customRtpInput, setCustomRtpInput] = useState(dailyFeasibility?.effectiveRtp || 85);

  const isAdmin = user?.role === 'Admin';

  const notify = (text, type = 'success') => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 3500);
  };

  // Aggregate KPI totals
  const totals = useMemo(() => {
    const totalUsersPoints = usersDirectory.reduce((sum, u) => sum + (u.points || 0), 0);
    const totalWagered = usersDirectory.reduce((sum, u) => sum + (u.totalWagered || 0), 0);
    const totalWon = usersDirectory.reduce((sum, u) => sum + (u.totalWon || 0), 0);
    const activeUsersCount = usersDirectory.filter((u) => u.status === 'Active').length;
    const pendingWdCount = withdrawals.filter((w) => w.status === 'PENDING_OWNER_APPROVAL').length;
    return {
      totalUsersPoints,
      totalWagered,
      totalWon,
      activeUsersCount,
      pendingWdCount
    };
  }, [usersDirectory, withdrawals]);

  const filteredUsers = useMemo(() => {
    return usersDirectory.filter((u) => {
      const q = userSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        u.gamerTag?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.currentGame?.toLowerCase().includes(q);
      const matchesStatus = userStatusFilter === 'ALL' || u.status === userStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [usersDirectory, userSearch, userStatusFilter]);

  const rankedPointsUsers = useMemo(() => {
    return [...usersDirectory].sort((a, b) => (b.points || 0) - (a.points || 0));
  }, [usersDirectory]);

  const filteredLedger = useMemo(() => {
    if (ledgerFilter === 'ALL') return ledger;
    return ledger.filter((entry) => entry.type === ledgerFilter);
  }, [ledger, ledgerFilter]);

  const pendingWithdrawals = withdrawals.filter((w) => w.status === 'PENDING_OWNER_APPROVAL');
  const pastWithdrawals = withdrawals.filter((w) => w.status !== 'PENDING_OWNER_APPROVAL');

  const handleAdminSignIn = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthMsg('');
    const res = await login(adminEmail, adminPassword);
    setAuthLoading(false);
    if (!res.success) {
      setAuthMsg(res.message || 'Invalid admin credentials.');
    } else if (res.user?.role !== 'Admin') {
      setAuthMsg('This account is a Player account. Please sign in with Admin credentials.');
    }
  };

  const handleQuickDemoAdmin = async () => {
    setAuthLoading(true);
    setAuthMsg('');
    await login(ADMIN_DEMO_ACCOUNT.email, ADMIN_DEMO_ACCOUNT.password);
    setAuthLoading(false);
  };

  const handleAddPlayerSubmit = (e) => {
    e.preventDefault();
    const res = adminAddUser({
      gamerTag: newTag,
      email: newEmail,
      points: Number(newPoints)
    });
    if (res.success) {
      notify(res.msg, 'success');
      setNewTag('');
      setNewEmail('');
      setNewPoints(10000);
      setShowAddUser(false);
    } else {
      notify(res.msg, 'error');
    }
  };

  const handleAdjustPoints = (isDeduct = false) => {
    const targetId = adjustUserId || usersDirectory[0]?.id;
    if (!targetId) return;
    const amt = Math.abs(Number(adjustAmount) || 0);
    if (amt <= 0) {
      notify('Enter a points amount greater than 0.', 'error');
      return;
    }
    const res = adminAdjustUserPoints(
      targetId,
      isDeduct ? -amt : amt,
      adjustReason || 'Admin Points Update'
    );
    notify(res.msg, res.success ? 'success' : 'error');
  };

  // Gate: Admin Sign-In Screen (Same Emerald & Gold UI)
  if (!isAdmin) {
    return (
      <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 text-slate-100 overflow-hidden bg-[#09332f]">
        <CyberScene3D variant="auth" />

        <div className="relative z-10 w-full max-w-md p-6 sm:p-8 rounded-[28px] border-2 border-amber-400/60 bg-[#003c3b]/95 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_35px_rgba(251,191,36,0.3)]">
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-amber-400/60 bg-[#09332f] text-3xl shadow-lg">
              👑
            </div>
            <h1 className="text-2xl font-serif font-black text-white">
              365 <span className="text-amber-400">SLOTS</span> Admin Panel
            </h1>
            <p className="text-xs text-emerald-300 font-sans font-bold mt-1">
              Manage Users, Game Tables, Points Table &amp; Withdrawals
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickDemoAdmin}
            disabled={authLoading}
            className="w-full mb-5 py-3 px-4 rounded-xl border border-amber-400/60 bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-mono font-bold text-xs flex items-center justify-between transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span>👑</span>
              <span>1-Click Admin Demo ({ADMIN_DEMO_ACCOUNT.gamerTag})</span>
            </span>
            <span>Enter &rarr;</span>
          </button>

          {authMsg && (
            <div className="mb-4 p-3 rounded-xl text-xs font-mono font-semibold text-center border bg-rose-500/20 border-rose-500 text-rose-300">
              {authMsg}
            </div>
          )}

          <form onSubmit={handleAdminSignIn} className="space-y-3.5">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@pawgame.com"
                className="w-full rounded-xl border border-amber-400/30 bg-[#09332f] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                Password
              </label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-amber-400/30 bg-[#09332f] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 rounded-xl font-sans font-black text-sm uppercase tracking-wider bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-lg hover:brightness-110 disabled:opacity-50 transition cursor-pointer"
            >
              {authLoading ? 'Signing In...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-amber-400/20 text-center text-xs font-mono">
            <Link href="/" className="text-slate-300 hover:text-amber-300 transition">
              &larr; Back to Player Lobby
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-slate-100 py-6 sm:py-8 px-3 sm:px-6 bg-[#09332f] pb-16">
      <CyberScene3D variant="hero" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        {/* Top Admin Header Bar */}
        <div className="rounded-[24px] border-2 border-amber-400/60 bg-[#003c3b]/95 backdrop-blur-xl p-4 sm:p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl border-2 border-amber-400/60 bg-[#09332f] flex items-center justify-center text-2xl shadow">
              👑
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-black text-white">
                365 <span className="text-amber-400">SLOTS</span> &bull; Admin Panel
              </h1>
              <p className="text-xs font-mono text-emerald-300">
                Signed in as <strong className="text-white">{user.gamerTag}</strong> &bull; Live Game, Users &amp; Points Control
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl border border-amber-400/40 bg-[#09332f] text-amber-300 hover:text-white text-xs font-mono font-bold transition"
            >
              &larr; Player Lobby
            </Link>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl border border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 text-xs font-mono font-bold transition cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback.text && (
          <div
            className={`p-3.5 rounded-2xl border text-xs font-mono font-bold flex items-center justify-between shadow-lg ${
              feedback.type === 'error'
                ? 'bg-rose-950/90 border-rose-500 text-rose-300'
                : 'bg-emerald-950/90 border-emerald-500 text-emerald-300'
            }`}
          >
            <span>{feedback.text}</span>
            <button onClick={() => setFeedback({ type: '', text: '' })} className="opacity-70 hover:opacity-100 cursor-pointer">
              ✕
            </button>
          </div>
        )}

        {/* Top KPI Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 font-mono">
          <div className="rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 p-3.5 shadow-lg">
            <div className="text-[10px] uppercase text-slate-400">Users for Game</div>
            <div className="text-xl font-black text-white mt-1">{usersDirectory.length}</div>
            <div className="text-[10px] text-emerald-400 mt-0.5">{totals.activeUsersCount} Active</div>
          </div>

          <div className="rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 p-3.5 shadow-lg">
            <div className="text-[10px] uppercase text-slate-400">Game Tables</div>
            <div className="text-xl font-black text-amber-300 mt-1">{gameTables.length}</div>
            <div className="text-[10px] text-cyan-300 mt-0.5">
              {gameTables.filter((t) => t.status === 'Active').length} Live
            </div>
          </div>

          <div className="rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 p-3.5 shadow-lg">
            <div className="text-[10px] uppercase text-slate-400">All Users Points</div>
            <div className="text-xl font-black text-cyan-300 mt-1">{formatCoins(totals.totalUsersPoints)}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">In Player Wallets</div>
          </div>

          <div className="rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 p-3.5 shadow-lg">
            <div className="text-[10px] uppercase text-slate-400">Total Wagered</div>
            <div className="text-xl font-black text-white mt-1">{formatCoins(totals.totalWagered)}</div>
            <div className="text-[10px] text-emerald-400 mt-0.5">Won: {formatCoins(totals.totalWon)}</div>
          </div>

          <div className="rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 p-3.5 shadow-lg">
            <div className="text-[10px] uppercase text-slate-400">Owner Vault (30%)</div>
            <div className="text-xl font-black text-amber-300 mt-1">{formatCoins(ownerVault.balance)}</div>
            <div className="text-[10px] text-amber-200/80 mt-0.5">House Margin</div>
          </div>

          <div className="rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 p-3.5 shadow-lg">
            <div className="text-[10px] uppercase text-slate-400">Prize Pool (70%)</div>
            <div className="text-xl font-black text-emerald-300 mt-1">{formatCoins(revolvingPool.balance)}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Pending WD: {totals.pendingWdCount}</div>
          </div>
        </div>

        {/* Main Navigation Tabs */}
        <div className="rounded-[28px] border-2 border-amber-400/50 bg-[#003c3b]/95 backdrop-blur-xl p-4 sm:p-6 shadow-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pb-4 mb-5 border-b border-amber-400/30 text-xs font-serif font-black uppercase">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-2.5 px-3 rounded-xl transition cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md'
                  : 'bg-[#09332f] text-slate-300 hover:text-amber-300 border border-white/10'
              }`}
            >
              👥 Users ({usersDirectory.length})
            </button>

            <button
              onClick={() => setActiveTab('games')}
              className={`py-2.5 px-3 rounded-xl transition cursor-pointer ${
                activeTab === 'games'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md'
                  : 'bg-[#09332f] text-slate-300 hover:text-amber-300 border border-white/10'
              }`}
            >
              🎰 Game Table
            </button>

            <button
              onClick={() => setActiveTab('points')}
              className={`py-2.5 px-3 rounded-xl transition cursor-pointer ${
                activeTab === 'points'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md'
                  : 'bg-[#09332f] text-slate-300 hover:text-amber-300 border border-white/10'
              }`}
            >
              🪙 Points Table
            </button>

            <button
              onClick={() => setActiveTab('approvals')}
              className={`py-2.5 px-3 rounded-xl transition cursor-pointer ${
                activeTab === 'approvals'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md'
                  : 'bg-[#09332f] text-slate-300 hover:text-amber-300 border border-white/10'
              }`}
            >
              ✍️ Withdrawals {pendingWithdrawals.length > 0 ? `(${pendingWithdrawals.length})` : ''}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`py-2.5 px-3 rounded-xl transition cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md'
                  : 'bg-[#09332f] text-slate-300 hover:text-amber-300 border border-white/10'
              }`}
            >
              ⚙️ Vault &amp; Win Rate
            </button>
          </div>

          {/* TAB 1: USERS FOR GAME */}
          {activeTab === 'users' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search player name, email, or game..."
                    className="w-full sm:max-w-xs rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                  <select
                    value={userStatusFilter}
                    onChange={(e) => setUserStatusFilter(e.target.value)}
                    className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="ALL">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Blocked">Blocked</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowAddUser(!showAddUser)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black uppercase transition cursor-pointer"
                >
                  {showAddUser ? 'Close Form' : '+ Add Player'}
                </button>
              </div>

              {showAddUser && (
                <form
                  onSubmit={handleAddPlayerSubmit}
                  className="p-4 rounded-2xl border border-emerald-400/40 bg-slate-950/80 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
                >
                  <div>
                    <label className="block text-[10px] uppercase text-slate-400 mb-1">GamerTag</label>
                    <input
                      type="text"
                      required
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      placeholder="LuckyTiger"
                      className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-slate-400 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="tiger@pawgame.com"
                      className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-slate-400 mb-1">Initial Points</label>
                    <input
                      type="number"
                      min="0"
                      value={newPoints}
                      onChange={(e) => setNewPoints(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-2 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black uppercase cursor-pointer"
                  >
                    Create Player
                  </button>
                </form>
              )}

              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                      <th className="py-3 px-3">Player</th>
                      <th className="py-3 px-3">Game / Location</th>
                      <th className="py-3 px-3">Points</th>
                      <th className="py-3 px-3">Wagered</th>
                      <th className="py-3 px-3">Won</th>
                      <th className="py-3 px-3">Spins</th>
                      <th className="py-3 px-3">KYC</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-white/[0.03]">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{u.avatar || '🐱'}</span>
                            <div>
                              <div className="font-sans font-bold text-white">{u.gamerTag}</div>
                              <div className="text-[10px] text-slate-400">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="text-cyan-300 font-bold">{u.currentGame || 'Lobby'}</div>
                          <div className="text-[10px] text-slate-500">{u.lastActive || 'Active'}</div>
                        </td>
                        <td className="py-3 px-3 font-black text-amber-300">
                          🪙 {formatCoins(u.points || 0)}
                        </td>
                        <td className="py-3 px-3 text-slate-300">{formatCoins(u.totalWagered || 0)}</td>
                        <td className="py-3 px-3 text-emerald-400">{formatCoins(u.totalWon || 0)}</td>
                        <td className="py-3 px-3 text-white">{u.spinsCount || 0}</td>
                        <td className="py-3 px-3">
                          <button
                            onClick={() => adminToggleUserKyc(u.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                              u.kycStatus === 'Verified'
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                                : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                            }`}
                          >
                            {u.kycStatus}
                          </button>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                              u.status === 'Active'
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => {
                                const res = adminAdjustUserPoints(u.id, 1000, 'Admin Quick +1,000');
                                notify(res.msg);
                              }}
                              className="px-2 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold cursor-pointer"
                            >
                              +1k
                            </button>
                            <button
                              onClick={() => {
                                const res = adminAdjustUserPoints(u.id, -1000, 'Admin Quick -1,000');
                                notify(res.msg);
                              }}
                              className="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-[10px] font-bold cursor-pointer"
                            >
                              -1k
                            </button>
                            <button
                              onClick={() => adminToggleUserStatus(u.id)}
                              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 text-[10px] font-bold cursor-pointer"
                            >
                              {u.status === 'Active' ? 'Block' : 'Unblock'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: GAME TABLE */}
          {activeTab === 'games' && (
            <div className="space-y-6 font-mono text-xs">
              <div>
                <h3 className="text-sm font-sans font-black uppercase text-amber-300 mb-3">
                  Active Game Tables Overview
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                        <th className="py-3 px-3">Table ID</th>
                        <th className="py-3 px-3">Game Name</th>
                        <th className="py-3 px-3">Bet Limits</th>
                        <th className="py-3 px-3">Players</th>
                        <th className="py-3 px-3">Total Spins</th>
                        <th className="py-3 px-3">Total Bet</th>
                        <th className="py-3 px-3">Total Paid</th>
                        <th className="py-3 px-3">House Profit</th>
                        <th className="py-3 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {gameTables.map((tbl) => {
                        const profit = (tbl.totalWagered || 0) - (tbl.totalPaid || 0);
                        return (
                          <tr key={tbl.id} className="hover:bg-white/[0.03]">
                            <td className="py-3 px-3 font-bold text-cyan-300">{tbl.tableCode}</td>
                            <td className="py-3 px-3">
                              <div className="font-sans font-bold text-white">{tbl.gameName}</div>
                              <div className="text-[10px] text-slate-400">{tbl.mode}</div>
                            </td>
                            <td className="py-3 px-3 text-slate-300">
                              {formatCoins(tbl.minBet)} – {formatCoins(tbl.maxBet)}
                            </td>
                            <td className="py-3 px-3 text-white font-bold">{tbl.activePlayers}</td>
                            <td className="py-3 px-3 text-white">{formatCoins(tbl.totalSpins)}</td>
                            <td className="py-3 px-3 text-slate-200">{formatCoins(tbl.totalWagered)}</td>
                            <td className="py-3 px-3 text-rose-300">{formatCoins(tbl.totalPaid)}</td>
                            <td className={`py-3 px-3 font-black ${profit >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                              {profit >= 0 ? `+${formatCoins(profit)}` : formatCoins(profit)}
                            </td>
                            <td className="py-3 px-3">
                              <button
                                onClick={() => adminToggleGameTableStatus(tbl.id)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                                  tbl.status === 'Active'
                                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                }`}
                              >
                                {tbl.status}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Game Spins / Rounds Feed */}
              <div>
                <h3 className="text-sm font-sans font-black uppercase text-cyan-300 mb-3">
                  Recent Game Rounds ({spinHistory.length})
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 max-h-80 overflow-y-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5 sticky top-0">
                        <th className="py-2.5 px-3">Round ID</th>
                        <th className="py-2.5 px-3">Player</th>
                        <th className="py-2.5 px-3">Game</th>
                        <th className="py-2.5 px-3">Bet</th>
                        <th className="py-2.5 px-3">Mult</th>
                        <th className="py-2.5 px-3">Outcome</th>
                        <th className="py-2.5 px-3">Win</th>
                        <th className="py-2.5 px-3">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {spinHistory.map((spin, i) => (
                        <tr key={i} className="hover:bg-white/[0.03]">
                          <td className="py-2 px-3 text-cyan-300 font-bold">{spin.spinId}</td>
                          <td className="py-2 px-3 text-white font-bold">{spin.playerName || 'CyberPaw99'}</td>
                          <td className="py-2 px-3 text-slate-300">{spin.gameName || '365 SLOTS Royale'}</td>
                          <td className="py-2 px-3 text-white">{formatCoins(spin.bet)}</td>
                          <td className="py-2 px-3 text-amber-400 font-bold">{spin.multiplier}×</td>
                          <td className="py-2 px-3 text-slate-300">{spin.winPattern || 'Spin'}</td>
                          <td className={`py-2 px-3 font-bold ${spin.win > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                            {spin.win > 0 ? `+${formatCoins(spin.win)}` : '0'}
                          </td>
                          <td className="py-2 px-3 text-slate-400">{spin.timestamp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: POINTS TABLE */}
          {activeTab === 'points' && (
            <div className="space-y-6 font-mono text-xs">
              {/* Quick Points Control Bar */}
              <div className="p-4 rounded-2xl border border-amber-400/40 bg-slate-950/80 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase text-slate-400 mb-1">Select Player</label>
                  <select
                    value={adjustUserId || usersDirectory[0]?.id || ''}
                    onChange={(e) => setAdjustUserId(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  >
                    {usersDirectory.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.gamerTag} (🪙 {formatCoins(u.points || 0)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-slate-400 mb-1">Points</label>
                  <input
                    type="number"
                    min="1"
                    value={adjustAmount}
                    onChange={(e) => setAdjustAmount(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-slate-400 mb-1">Note</label>
                  <input
                    type="text"
                    value={adjustReason}
                    onChange={(e) => setAdjustReason(e.target.value)}
                    placeholder="Bonus / Correction"
                    className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleAdjustPoints(false)}
                    className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black uppercase cursor-pointer"
                  >
                    + Add
                  </button>
                  <button
                    onClick={() => handleAdjustPoints(true)}
                    className="flex-1 py-2 px-3 rounded-xl bg-rose-500/80 hover:bg-rose-500 text-white font-black uppercase cursor-pointer"
                  >
                    − Deduct
                  </button>
                </div>
              </div>

              {/* Player Points Standing Table */}
              <div>
                <h3 className="text-sm font-sans font-black uppercase text-amber-300 mb-3">
                  Player Points Standing Table
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                        <th className="py-3 px-3">Rank</th>
                        <th className="py-3 px-3">Player</th>
                        <th className="py-3 px-3">Initial Deposit</th>
                        <th className="py-3 px-3">Total Spun</th>
                        <th className="py-3 px-3">Playthrough %</th>
                        <th className="py-3 px-3">Total Won</th>
                        <th className="py-3 px-3">Withdrawn</th>
                        <th className="py-3 px-3">Current Points</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {rankedPointsUsers.map((u, idx) => {
                        const dep = u.initialDeposit || 0;
                        const spun = u.totalSpun || 0;
                        const pct = dep > 0 ? Math.min(100, Math.round((spun / dep) * 100)) : 100;
                        return (
                          <tr key={u.id} className="hover:bg-white/[0.03]">
                            <td className="py-2.5 px-3 font-black text-amber-300">#{idx + 1}</td>
                            <td className="py-2.5 px-3 font-sans font-bold text-white">
                              {u.avatar} {u.gamerTag}
                            </td>
                            <td className="py-2.5 px-3 text-slate-300">{formatCoins(dep)}</td>
                            <td className="py-2.5 px-3 text-cyan-300">{formatCoins(spun)}</td>
                            <td className="py-2.5 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${pct >= 100 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                                {pct}%
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-emerald-400">{formatCoins(u.totalWon || 0)}</td>
                            <td className="py-2.5 px-3 text-rose-300">{formatCoins(u.withdrawn || 0)}</td>
                            <td className="py-2.5 px-3 font-black text-amber-300">🪙 {formatCoins(u.points || 0)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Points Transaction Ledger */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-sm font-sans font-black uppercase text-cyan-300">
                    Points Transaction Ledger ({filteredLedger.length})
                  </h3>
                  <select
                    value={ledgerFilter}
                    onChange={(e) => setLedgerFilter(e.target.value)}
                    className="rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white"
                  >
                    <option value="ALL">All Transactions</option>
                    <option value="DEPOSIT">Deposits</option>
                    <option value="BET_DEBIT">Bets</option>
                    <option value="WIN_CREDIT">Wins</option>
                    <option value="WITHDRAW">Withdrawals</option>
                    <option value="ADMIN_CREDIT">Admin Credits</option>
                    <option value="ADMIN_DEBIT">Admin Debits</option>
                  </select>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 max-h-72 overflow-y-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5 sticky top-0">
                        <th className="py-2.5 px-3">Player</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Points</th>
                        <th className="py-2.5 px-3">Balance After</th>
                        <th className="py-2.5 px-3">Reference</th>
                        <th className="py-2.5 px-3">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredLedger.map((entry) => {
                        const isCredit = entry.type === 'WIN_CREDIT' || entry.type === 'DEPOSIT' || entry.type === 'ADMIN_CREDIT';
                        return (
                          <tr key={entry.id} className="hover:bg-white/[0.03]">
                            <td className="py-2 px-3 text-white font-bold">{entry.playerName || 'CyberPaw99'}</td>
                            <td className="py-2 px-3">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  isCredit ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                                }`}
                              >
                                {entry.type}
                              </span>
                            </td>
                            <td className={`py-2 px-3 font-bold ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {isCredit ? '+' : '−'}{formatCoins(entry.amount)}
                            </td>
                            <td className="py-2 px-3 text-slate-200">{formatCoins(entry.balanceAfter)}</td>
                            <td className="py-2 px-3 text-slate-400 truncate max-w-[180px]">{entry.ref}</td>
                            <td className="py-2 px-3 text-slate-500">{entry.timestamp}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: WITHDRAWAL APPROVALS */}
          {activeTab === 'approvals' && (
            <div className="space-y-4 font-mono text-xs">
              <h3 className="text-sm font-sans font-black uppercase text-amber-300">
                Pending Withdrawals ({pendingWithdrawals.length})
              </h3>

              {pendingWithdrawals.length === 0 ? (
                <div className="p-8 rounded-2xl border border-white/10 bg-slate-950/60 text-center text-slate-400 font-sans">
                  No pending withdrawal requests right now.
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingWithdrawals.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 rounded-2xl border-2 border-amber-400/50 bg-slate-950/80 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
                        <div>
                          <div className="text-sm font-bold text-white">Player: {req.gamerTag}</div>
                          <div className="text-[10px] text-slate-400">
                            ID: {req.id} &bull; Requested: {req.requestedAt}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-black text-amber-300">🪙 {formatCoins(req.amount)} Points</div>
                          <div className="text-[10px] text-emerald-400 font-bold">✓ Playthrough Verified</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 bg-slate-900 p-2.5 rounded-xl border border-white/5 text-[11px]">
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Initial Deposit</span>
                          <span className="font-bold text-white">{formatCoins(req.initialDeposit)}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Total Spun</span>
                          <span className="font-bold text-cyan-300">{formatCoins(req.totalSpun)}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Eligibility</span>
                          <span className="font-bold text-emerald-400">Eligible</span>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            const res = rejectWithdrawal(req.id, 'Rejected by Admin');
                            notify(res.msg, 'error');
                          }}
                          className="px-4 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-500/40 font-bold uppercase cursor-pointer"
                        >
                          ✕ Reject &amp; Refund
                        </button>
                        <button
                          onClick={() => {
                            const res = approveWithdrawal(req.id);
                            notify(res.msg, 'success');
                          }}
                          className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black uppercase cursor-pointer"
                        >
                          ✓ Approve &amp; Dispatch
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {pastWithdrawals.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <h4 className="text-xs font-sans font-bold uppercase text-slate-400 mb-2">
                    Processed History ({pastWithdrawals.length})
                  </h4>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {pastWithdrawals.map((req) => (
                      <div
                        key={req.id}
                        className="p-2.5 rounded-xl border border-white/5 bg-slate-950/50 flex items-center justify-between text-[11px]"
                      >
                        <div>
                          <span className="text-white font-bold">{req.gamerTag}</span> &bull;{' '}
                          <span className="text-slate-300">{formatCoins(req.amount)} pts</span> &bull;{' '}
                          <span className="text-slate-500">{req.requestedAt}</span>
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

          {/* TAB 5: VAULT & WIN RATE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border-2 border-amber-400/50 bg-slate-950/80">
                  <div className="text-[11px] uppercase text-amber-300 font-bold">Owner Vault (30% Margin)</div>
                  <div className="text-3xl font-black text-amber-300 my-1.5">🪙 {formatCoins(ownerVault.balance)}</div>
                  <div className="text-slate-400 pt-2 border-t border-white/10 flex justify-between">
                    <span>Total Cut Earned:</span>
                    <span className="text-white font-bold">{formatCoins(ownerVault.totalCutEarned)} pts</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl border-2 border-cyan-400/50 bg-slate-950/80">
                  <div className="text-[11px] uppercase text-cyan-300 font-bold">Revolving Pool (70% Pool)</div>
                  <div className="text-3xl font-black text-cyan-300 my-1.5">🪙 {formatCoins(revolvingPool.balance)}</div>
                  <div className="text-slate-400 pt-2 border-t border-white/10 flex justify-between">
                    <span>Total Wins Paid:</span>
                    <span className="text-rose-300 font-bold">{formatCoins(revolvingPool.totalWinsDistributed)} pts</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-purple-400/40 bg-slate-950/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase text-slate-400">Active Win Feasibility</div>
                    <div className="text-2xl font-black text-purple-300">
                      {dailyFeasibility.effectiveRtp}% <span className="text-xs text-slate-400 font-normal">({dailyFeasibility.day})</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-300 font-bold">
                    Live
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { label: 'Conservative', rtp: 75 },
                    { label: 'Balanced', rtp: 82 },
                    { label: 'Standard', rtp: 88 },
                    { label: 'Fiesta', rtp: 94 }
                  ].map((preset) => (
                    <button
                      key={preset.rtp}
                      onClick={() => {
                        updateDailyFeasibility(preset.rtp);
                        setCustomRtpInput(preset.rtp);
                        notify(`Win feasibility updated to ${preset.rtp}%`);
                      }}
                      className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                        dailyFeasibility.effectiveRtp === preset.rtp
                          ? 'border-purple-400 bg-purple-950/60 text-white font-bold'
                          : 'border-white/10 bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="text-sm font-black text-white">{preset.rtp}%</div>
                      <div className="text-[10px]">{preset.label}</div>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={customRtpInput}
                    onChange={(e) => setCustomRtpInput(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                  <span className="text-lg font-black text-purple-300 min-w-[50px] text-right">{customRtpInput}%</span>
                  <button
                    onClick={() => {
                      updateDailyFeasibility(customRtpInput);
                      notify(`Win feasibility updated to ${customRtpInput}%`);
                    }}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <div className="text-[10px] uppercase text-slate-400 mb-2">
                    Per-Day Win Feasibility Schedule (Adjust Any Day)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
                    {Object.entries(dailySchedule).map(([dayName, data]) => (
                      <div
                        key={dayName}
                        className={`p-2.5 rounded-xl border ${
                          dailyFeasibility.day === dayName
                            ? 'border-purple-400 bg-purple-950/40 text-white'
                            : 'border-white/10 bg-slate-900 text-slate-300'
                        }`}
                      >
                        <div className="flex justify-between font-bold mb-1.5">
                          <span>{dayName} {dailyFeasibility.day === dayName ? '(Today)' : ''}</span>
                          <span className="text-purple-300">{data.baseRtp}%</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="99"
                          value={data.baseRtp}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            updateScheduleForDay(dayName, val);
                            if (dailyFeasibility.day === dayName) {
                              setCustomRtpInput(val);
                            }
                          }}
                          className="w-full accent-purple-400 cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5-User Daily 30% Owner / 70% Revolving Pool Table (Spec Section 5.1) */}
              <div className="p-5 rounded-2xl border border-amber-400/40 bg-slate-950/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-sans font-black uppercase text-amber-300">
                      5-User Daily Split (30% Owner Margin &bull; 70% Player Pool)
                    </h4>
                    <p className="text-[11px] text-slate-400 font-sans">
                      30% of every bet goes directly to Owner&apos;s Account; 70% revolves across all active users&apos; winnings and losses.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const res = simulateMultiUserPoolRound(500);
                      notify(res.msg, res.success ? 'success' : 'error');
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase transition cursor-pointer shrink-0"
                  >
                    Simulate 5-User Round
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                        <th className="py-2.5 px-3">Player</th>
                        <th className="py-2.5 px-3">Wagered</th>
                        <th className="py-2.5 px-3">30% Owner Margin</th>
                        <th className="py-2.5 px-3">70% Player Pool</th>
                        <th className="py-2.5 px-3">User Wins</th>
                        <th className="py-2.5 px-3">Net in Pool</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {usersDirectory.slice(0, 5).map((p) => {
                        const wager = p.totalWagered || 0;
                        const ownerCut = Math.round(wager * 0.30);
                        const poolShare = wager - ownerCut;
                        const net = (p.totalWon || 0) - poolShare;
                        return (
                          <tr key={p.id} className="hover:bg-white/[0.03]">
                            <td className="py-2 px-3 text-white font-bold">{p.avatar} {p.gamerTag}</td>
                            <td className="py-2 px-3 text-slate-200">{formatCoins(wager)}</td>
                            <td className="py-2 px-3 text-amber-300 font-bold">+{formatCoins(ownerCut)}</td>
                            <td className="py-2 px-3 text-cyan-300 font-bold">+{formatCoins(poolShare)}</td>
                            <td className="py-2 px-3 text-emerald-400">{formatCoins(p.totalWon || 0)}</td>
                            <td className={`py-2 px-3 font-bold ${net >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {net >= 0 ? `+${formatCoins(net)}` : formatCoins(net)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Default Free Spins / Bonus Auto-Spin Quantity */}
              <div className="p-5 rounded-2xl border border-cyan-400/40 bg-slate-950/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-sans font-black uppercase text-cyan-300">
                      Bonus Free Spins Auto-Run Quantity
                    </h4>
                    <p className="text-[11px] text-slate-400 font-sans">
                      Set the default number of auto-spins awarded when Free Spins / Feature Buy is triggered (currently {freeSpinsQuantity}).
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[5, 10, 15, 20, 25, 30].map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          updateFreeSpinsQuantity(q);
                          notify(`Free Spins auto-spin quantity set to ${q}`);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          freeSpinsQuantity === q
                            ? 'border-cyan-400 bg-cyan-400 text-slate-950 font-black'
                            : 'border-white/10 bg-slate-900 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
