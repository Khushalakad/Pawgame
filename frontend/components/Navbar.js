'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { PawLogo, GamepadIcon, TrophyIcon, UserIcon } from '@/components/Icons';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/85 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" onClick={closeMobileMenu} className="group flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-fuchsia-600 via-purple-600 to-cyan-500 p-0.5 shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950 text-cyan-400">
              <PawLogo className="h-5 w-5 sm:h-6 sm:w-6 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-lg sm:text-xl text-white">
              PAW<span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">GAME</span>
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-cyan-400/80 font-mono">
              Play Unleashed
            </span>
          </div>
        </Link>

        {/* Desktop Center Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-slate-300">
          <Link href="/" className="transition hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            Arena
          </Link>
          <a href="#games" className="transition hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            Games Catalog
          </a>
          <a href="#leaderboard" className="transition hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            Leaderboard
          </a>
          <a href="#features" className="transition hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            Ecosystem
          </a>
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col text-right">
                <span className="text-xs sm:text-sm font-semibold text-white flex items-center justify-end gap-1.5">
                  <span className="text-base">{user.avatar}</span> {user.gamerTag}
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-cyan-400">
                  Lv. {user.level || 1} &bull; {user.rank || 'Prowler'}
                </span>
              </div>
              <button
                onClick={logout}
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold text-rose-300 backdrop-blur-md transition hover:bg-rose-500/20 hover:border-rose-500/60"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/login"
                className="rounded-xl border border-white/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="relative inline-flex items-center justify-center rounded-xl p-0.5 text-xs sm:text-sm font-medium transition duration-300 hover:scale-[1.03]"
              >
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 blur-sm opacity-70" />
                <span className="relative rounded-[10px] bg-gradient-to-r from-fuchsia-600 to-cyan-600 px-3.5 sm:px-4 py-1.5 sm:py-2 text-white font-semibold shadow-inner">
                  Join Arena
                </span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 sm:hidden">
          {user && (
            <span className="text-lg bg-slate-900 border border-cyan-500/40 rounded-lg p-1">
              {user.avatar}
            </span>
          )}
          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle Navigation Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-slate-200 active:scale-95"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-slate-950/95 px-4 pt-3 pb-6 backdrop-blur-2xl sm:hidden">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-slate-200">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 rounded-xl p-2.5 transition hover:bg-white/5 hover:text-cyan-400"
            >
              <span>Arena Home</span>
            </Link>
            <a
              href="#games"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 rounded-xl p-2.5 transition hover:bg-white/5 hover:text-cyan-400"
            >
              <span>Games Catalog</span>
            </a>
            <a
              href="#leaderboard"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 rounded-xl p-2.5 transition hover:bg-white/5 hover:text-cyan-400"
            >
              <span>Leaderboard</span>
            </a>
            <a
              href="#features"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 rounded-xl p-2.5 transition hover:bg-white/5 hover:text-cyan-400"
            >
              <span>Ecosystem & Tech</span>
            </a>

            <div className="border-t border-white/10 pt-4">
              {user ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between rounded-xl bg-slate-900/80 p-3 border border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{user.avatar}</span>
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-sm">{user.gamerTag}</span>
                        <span className="text-xs text-cyan-400 font-mono">Lv. {user.level} &bull; {user.rank}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      closeMobileMenu();
                    }}
                    className="w-full rounded-xl border border-rose-500/30 bg-rose-500/10 py-2.5 text-xs font-bold text-rose-300"
                  >
                    Sign Out of Rig
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center rounded-xl border border-white/15 bg-slate-900 py-2.5 text-xs font-semibold text-slate-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center rounded-xl bg-gradient-to-r from-fuchsia-600 to-cyan-600 py-2.5 text-xs font-bold text-white"
                  >
                    Join Arena
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
