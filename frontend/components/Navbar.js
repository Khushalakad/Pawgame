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
    isGameOpen,
    openGame,
    closeGame
  } = useSlotGame();

  const isAdminRoute = pathname?.startsWith('/admin');

  // All games render with their own in-game top HUD bar (Grid, Home, Balance+, Audio, Info, Menu)
  if (user && !isAdminRoute && isGameOpen) {
    return null;
  }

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
    <header className="sticky top-0 z-40 w-full border-b border-emerald-400/30 bg-gradient-to-b from-[#042d23] via-[#063a2c] to-[#04271e] backdrop-blur-xl shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-2 px-2.5 sm:px-5">
        {/* Left: Circular VIP Avatar + Brand */}
        <Link href="/" onClick={() => closeGame()} className="group flex items-center gap-2 shrink-0">
          <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 border-amber-400/80 bg-[#042d23] overflow-hidden shadow-[0_0_12px_rgba(251,191,36,0.35)]">
            <img
              src="/567slots/logo.png"
              alt="365 SLOTS"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            {user && (
              <span className="absolute -bottom-0.5 right-0 rounded-full bg-amber-400 px-1 text-[8px] font-black text-slate-950 leading-tight">
                VIP
              </span>
            )}
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif font-black tracking-wider text-sm sm:text-lg text-white drop-shadow">
              365 <span className="text-amber-400">SLOTS</span>
            </span>
            <span className="hidden sm:block text-[9px] font-mono text-emerald-300/85 tracking-widest uppercase">
              Live Casino Portal
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2 text-xs font-mono font-bold text-emerald-100">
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
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-400/50 bg-[#053e31] text-amber-300 hover:brightness-110 transition cursor-pointer shadow"
              >
                <span>🎰</span>
                <span className="font-serif font-black">PLAY ROYALE</span>
              </button>
              <button
                onClick={() => setActiveModal('games_hub')}
                className="px-3 py-1.5 rounded-xl hover:text-amber-300 hover:bg-white/5 transition cursor-pointer"
              >
                All Games
              </button>
            </>
          )}
          <Link
            href="/admin"
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border transition ${
              isAdminRoute
                ? 'border-amber-400 bg-amber-400 text-slate-950 font-black shadow'
                : 'border-amber-400/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            <span>👑</span>
            <span>Admin</span>
          </Link>
        </nav>

        {/* Center/Right: Video-Style Coin Balance + Green '+' Deposit + Quick Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {user ? (
            <>
              <div className="flex items-center rounded-full border border-emerald-400/45 bg-[#021d16]/90 p-0.5 pl-2 shadow-inner">
                <button
                  onClick={() => setActiveModal('wallet')}
                  className="flex items-center gap-1.5 pr-2 text-xs sm:text-sm font-mono font-black text-amber-300 cursor-pointer"
                  title="Open Wallet"
                >
                  <span className="text-sm sm:text-base drop-shadow">🪙</span>
                  <span suppressHydrationWarning>{formatCoins(balance)}</span>
                </button>
                <button
                  onClick={() => setActiveModal('wallet')}
                  aria-label="Deposit Coins"
                  className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-gradient-to-b from-lime-400 to-emerald-600 text-slate-950 font-black text-base leading-none shadow-[0_0_10px_rgba(74,222,128,0.65)] hover:brightness-110 active:scale-95 transition cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => setActiveModal('wallet')}
                title="Promotions & Gift Pack"
                className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/40 bg-[#053b2e] text-sm hover:brightness-110 transition cursor-pointer"
              >
                🎁
              </button>

              <Link
                href="/admin"
                title="Admin Panel"
                className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/40 bg-[#053b2e] text-amber-300 text-xs font-bold"
              >
                👑
              </Link>

              <button
                onClick={toggleSound}
                aria-label="Toggle Sound"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-[#053b2e] text-xs sm:text-sm text-emerald-100 hover:text-white transition cursor-pointer"
              >
                {soundMuted ? '🔇' : '🔊'}
              </button>

              <button
                onClick={logout}
                title={`Signed in as ${user.gamerTag || 'Player'}`}
                className="rounded-full border border-rose-500/35 bg-rose-950/60 px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold text-rose-200 hover:bg-rose-900/70 transition cursor-pointer"
              >
                Exit
              </button>
            </>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/login"
                className="rounded-full border border-emerald-400/35 px-3 py-1.5 text-xs font-mono font-bold text-emerald-100 hover:bg-white/5 transition"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-gradient-to-r from-lime-400 to-emerald-500 px-3.5 py-1.5 text-xs font-mono font-black text-slate-950 shadow-md hover:brightness-110 transition"
              >
                Join
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
