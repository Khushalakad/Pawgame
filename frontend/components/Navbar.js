/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const {
    balance,
    soundMuted,
    toggleSound,
    setActiveModal,
    openGame,
    closeGame
  } = useSlotGame();

  const isAdminRoute = pathname?.startsWith('/admin');

  const handlePlayClick = () => {
    if (pathname !== '/') {
      router.push('/');
    }
    openGame('pinata-wins');
  };

  const handleLobbyClick = () => {
    closeGame();
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-amber-400/40 bg-[#09332f]/95 backdrop-blur-xl shadow-lg shadow-black/40">
      <div className="mx-auto flex h-16 sm:h-20 max-w-6xl items-center justify-between px-3 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" onClick={() => closeGame()} className="group flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl overflow-hidden shadow-md shadow-amber-500/20 border border-amber-400/50 group-hover:scale-105 transition-transform">
            <img
              src="/567slots/logo.png"
              alt="365 SLOTS Logo"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-black tracking-[2px] sm:tracking-[3px] text-lg sm:text-2xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              365 <span className="text-amber-400">SLOTS</span>
            </span>
          </div>
        </Link>

        {/* Clean Navigation */}
        <nav className="hidden md:flex items-center gap-3 text-xs font-mono font-bold text-slate-200">
          {user && (
            <>
              <button
                onClick={handleLobbyClick}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
                  !isAdminRoute ? 'hover:text-amber-300 hover:bg-white/5' : 'text-slate-300 hover:text-white'
                }`}
              >
                Lobby
              </button>

              <button
                onClick={handlePlayClick}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-amber-400/50 bg-[#003c3b] text-amber-300 hover:text-white hover:bg-slate-800 transition cursor-pointer shadow"
              >
                <span>🎰</span>
                <span className="font-serif font-black">PLAY</span>
              </button>

              <button
                onClick={() => setActiveModal('wallet')}
                className="px-3 py-1.5 rounded-xl hover:text-amber-300 hover:bg-white/5 transition cursor-pointer"
              >
                🪙 Wallet
              </button>
            </>
          )}

          <Link
            href="/admin"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition ${
              isAdminRoute
                ? 'border-amber-400 bg-amber-400 text-slate-950 font-black shadow'
                : 'border-amber-400/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            <span>👑</span>
            <span>Admin Panel</span>
          </Link>
        </nav>

        {/* Actions Bar: Balance, Auth & Sound */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Points Balance Pill (shown when authenticated) */}
          {user && (
            <button
              onClick={() => setActiveModal('wallet')}
              title="Open Wallet"
              className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-950/40 hover:bg-cyan-950/60 px-2.5 sm:px-3 py-1.5 text-xs font-mono font-bold text-cyan-300 backdrop-blur-md transition cursor-pointer"
            >
              <span>🪙</span>
              <span suppressHydrationWarning>{formatCoins(balance)}</span>
            </button>
          )}

          {/* Mobile Admin Link */}
          <Link
            href="/admin"
            className="md:hidden flex h-8 px-2 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/10 text-amber-300 text-xs font-mono font-bold"
            title="Admin Panel"
          >
            👑
          </Link>

          {/* User Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-1">
                <span>{user.avatar || '🐱'}</span>
                <span className="hidden sm:inline">{user.gamerTag}</span>
              </span>
              <button
                onClick={logout}
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-mono font-bold text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
              >
                Sign Out
              </button>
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
                Join
              </Link>
            </div>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-300 hover:text-white transition cursor-pointer"
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    </header>
  );
}
