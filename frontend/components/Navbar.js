'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import { PawLogo } from '@/components/Icons';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { balance, setActiveModal } = useSlotGame();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" onClick={closeMobileMenu} className="group flex items-center gap-2.5 sm:gap-3">
          <div className="relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-cyan-500 p-0.5 shadow-lg shadow-rose-500/25 transition-transform duration-300 group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950 text-cyan-400 font-black text-lg">
              7
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-lg sm:text-xl text-white">
              SPIN<span className="bg-gradient-to-r from-amber-400 via-rose-400 to-cyan-400 bg-clip-text text-transparent">ROYALE</span>
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-cyan-400/80 font-mono">
              Certified 94.90% RTP
            </span>
          </div>
        </Link>

        {/* Desktop Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
          <a href="#slot-machine" className="transition hover:text-cyan-400">
            Slot Machine
          </a>
          <button
            onClick={() => setActiveModal('paytable')}
            className="transition hover:text-cyan-400"
          >
            Paytable & Odds
          </button>
          <button
            onClick={() => setActiveModal('rooms')}
            className="transition hover:text-cyan-400"
          >
            Social Lobbies
          </button>
          <button
            onClick={() => setActiveModal('responsible')}
            className="transition hover:text-cyan-400"
          >
            Responsible Gaming
          </button>
          <button
            onClick={() => setActiveModal('admin')}
            className="transition hover:text-amber-400 font-semibold flex items-center gap-1"
          >
            <span>Admin Monitor</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Math Spec
            </span>
          </button>
        </nav>

        {/* Desktop Wallet & Auth Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Quick Wallet Pill */}
          <button
            onClick={() => setActiveModal('wallet')}
            className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-950/40 px-3.5 py-1.5 text-xs font-mono font-bold text-cyan-300 backdrop-blur-md transition hover:bg-cyan-500/10 hover:border-cyan-400/60"
          >
            <span>👛</span>
            <span suppressHydrationWarning>{formatCoins(balance)}</span>
            <span className="text-[10px] text-cyan-400 underline">Deposit</span>
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white flex items-center gap-1">
                <span>{user.avatar}</span> {user.gamerTag}
              </span>
              <button
                onClick={logout}
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-xl border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/5"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-md"
              >
                Join Free
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle & Wallet */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={() => setActiveModal('wallet')}
            className="flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-950/60 px-2 py-1 text-xs font-mono font-bold text-cyan-300"
          >
            <span>👛</span>
            <span suppressHydrationWarning>{formatCoins(balance)}</span>
          </button>

          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle Navigation Menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-slate-900 text-slate-200 active:scale-95"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-slate-950/95 px-4 pt-3 pb-6 backdrop-blur-2xl sm:hidden">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-200">
            <a
              href="#slot-machine"
              onClick={closeMobileMenu}
              className="rounded-xl p-2.5 transition hover:bg-white/5"
            >
              🎰 Spin Royale Machine
            </a>
            <button
              onClick={() => { setActiveModal('paytable'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 transition hover:bg-white/5"
            >
              📜 Paytable & Odds (94.90% RTP)
            </button>
            <button
              onClick={() => { setActiveModal('wallet'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 transition hover:bg-white/5"
            >
              👛 Wallet, Deposit & Full Ledger
            </button>
            <button
              onClick={() => { setActiveModal('history'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 transition hover:bg-white/5"
            >
              📑 Audit Spin History
            </button>
            <button
              onClick={() => { setActiveModal('rooms'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 transition hover:bg-white/5"
            >
              👥 Social Lobbies (Pool A & B)
            </button>
            <button
              onClick={() => { setActiveModal('responsible'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 transition hover:bg-white/5"
            >
              🛡️ Responsible Gaming & Limits
            </button>
            <button
              onClick={() => { setActiveModal('kyc'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 transition hover:bg-white/5"
            >
              🆔 18+ KYC Verification
            </button>
            <button
              onClick={() => { setActiveModal('admin'); closeMobileMenu(); }}
              className="text-left rounded-xl p-2.5 text-amber-300 font-bold transition hover:bg-white/5"
            >
              📊 Platform Admin & Math Auditor
            </button>

            <div className="border-t border-white/10 pt-3">
              {user ? (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{user.gamerTag}</span>
                  <button
                    onClick={() => { logout(); closeMobileMenu(); }}
                    className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs text-rose-300 font-bold"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center rounded-xl border border-white/15 bg-slate-900 py-2 text-xs font-semibold text-slate-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 py-2 text-xs font-bold text-white"
                  >
                    Join Free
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
