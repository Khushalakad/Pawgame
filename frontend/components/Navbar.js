'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

export default function Navbar() {
  const { user, logout, setKycModalOpen } = useAuth();
  const {
    balance,
    refillBalance,
    soundMuted,
    toggleSound
  } = useSlotGame();

  const isKycVerified = user?.kycStatus === 'Verified';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 sm:h-18 max-w-5xl items-center justify-between px-3 sm:px-6">
        {/* Brand Logo & Certified RTP Badge */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-cyan-500 p-0.5 shadow-md shadow-rose-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950 text-cyan-400 font-black text-base sm:text-lg">
              7
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-base sm:text-lg text-white">
              SPIN<span className="bg-gradient-to-r from-amber-400 via-rose-400 to-cyan-400 bg-clip-text text-transparent">ROYALE</span>
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-cyan-400/80 font-mono">
              Certified 85.00% RTP
            </span>
          </div>
        </Link>

        {/* Center Quick Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono font-bold text-slate-300">
          <a href="#machine" className="transition hover:text-cyan-400">
            🎰 Slot Game
          </a>
          <a href="#paytable-tab" className="transition hover:text-cyan-400">
            📜 Paytable
          </a>
          <a href="#history-tab" className="transition hover:text-cyan-400">
            📑 History
          </a>
          <a href="#fairness-tab" className="transition hover:text-cyan-400">
            ⚖️ Fair Simulator
          </a>
        </nav>

        {/* Actions Bar: Wallet, Auth, KYC & Sound */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wallet Balance Pill */}
          <div className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-950/40 px-2 sm:px-3 py-1.5 text-xs font-mono font-bold text-cyan-300 backdrop-blur-md">
            <span>🪙</span>
            <span suppressHydrationWarning>{formatCoins(balance)}</span>
            <button
              onClick={() => refillBalance(10000)}
              title="Add 10,000 Free Test Coins"
              className="text-[10px] bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 px-1.5 py-0.5 rounded border border-cyan-400/40 transition"
            >
              + Refill
            </button>
          </div>

          {/* Authentication & 18+ KYC Status */}
          {user ? (
            <div className="flex items-center gap-2">
              {/* KYC Status Pill */}
              <button
                onClick={() => setKycModalOpen(true)}
                title="View KYC Verification Details"
                className={`hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-mono font-bold border transition ${
                  isKycVerified
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25'
                }`}
              >
                <span>{isKycVerified ? '✓' : '⚠️'}</span>
                <span>{isKycVerified ? '18+ KYC' : 'Verify KYC'}</span>
              </button>

              {/* Player Profile & Logout */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono font-bold text-white flex items-center gap-1">
                  <span>{user.avatar || '🐱'}</span>
                  <span className="hidden sm:inline">{user.gamerTag}</span>
                </span>
                <button
                  onClick={logout}
                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 py-1 text-[11px] font-mono font-bold text-rose-300 hover:bg-rose-500/20 transition"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/login"
                className="rounded-xl border border-white/10 px-2.5 sm:px-3 py-1.5 text-xs font-mono font-bold text-slate-200 hover:bg-white/5 transition"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 px-2.5 sm:px-3 py-1.5 text-xs font-mono font-bold text-white shadow-md hover:brightness-110 transition"
              >
                Join (18+)
              </Link>
            </div>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-300 hover:text-white transition"
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    </header>
  );
}
