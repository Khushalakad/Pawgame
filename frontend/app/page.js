'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import CyberScene3D from '@/components/CyberScene3D';
import SpinRoyaleGame from '@/components/slot/SpinRoyaleGame';
import Card3D from '@/components/Card3D';
import {
  PawLogo, GamepadIcon, TrophyIcon, SparklesIcon,
  ShieldIcon, FireIcon, ArrowRightIcon, UserIcon
} from '@/components/Icons';

export default function HomePage() {
  const { user } = useAuth();
  const { setActiveModal, balance, adminMetrics } = useSlotGame();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-slate-100">
      {/* 3D Realtime Canvas Engine */}
      <CyberScene3D variant="hero" />

      {/* Hero Header & Live Badges */}
      <section className="relative z-10 px-4 pt-8 pb-6 text-center sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-950/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-amber-300 backdrop-blur-xl shadow-lg shadow-amber-500/10 mb-4">
          <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
          Product & Algorithm Logic v1.0 &bull; Certified Fair Play
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
          ONLINE 3-REEL{' '}
          <span className="bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(251,191,36,0.35)]">
            SLOT GAME & CASINO
          </span>
        </h1>
        <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed">
          Server-authoritative CSPRNG, certified 94.90% RTP, published 32-stop paytable, append-only financial ledger, and transparent mathematical odds.
        </p>
      </section>

      {/* Flagship Slot Game Machine (Section 1 & 2 of Specification) */}
      <section id="slot-machine" className="relative z-10 px-3 sm:px-6 lg:px-8 pb-14 max-w-5xl mx-auto">
        <SpinRoyaleGame />
      </section>

      {/* User Journey Section (Page 2 of Specification) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="text-center mb-10">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 mb-1">
            Section 2 &bull; Player Lifecycle
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            The Verified User Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto mt-1">
            Fair play guarantees: Result arrives from server first, then animates. Nothing in client-side can alter odds.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4 text-center">
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="text-2xl mb-2">🆔</div>
            <h3 className="text-xs font-bold text-white uppercase">1. Register + 18+</h3>
            <p className="text-[10px] text-slate-400 mt-1">Age & KYC verification</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="text-2xl mb-2">💳</div>
            <h3 className="text-xs font-bold text-white uppercase">2. Deposit</h3>
            <p className="text-[10px] text-slate-400 mt-1">Segregated wallet funds</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="text-xs font-bold text-white uppercase">3. Choose Bet</h3>
            <p className="text-[10px] text-slate-400 mt-1">10 to 5,000 coins</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="text-2xl mb-2">🎲</div>
            <h3 className="text-xs font-bold text-cyan-300 uppercase">4. SPIN &rarr; RNG</h3>
            <p className="text-[10px] text-slate-400 mt-1">Certified CSPRNG pick</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="text-2xl mb-2">🏆</div>
            <h3 className="text-xs font-bold text-white uppercase">5. Win / Lose Paid</h3>
            <p className="text-[10px] text-slate-400 mt-1">Instant ledger credit</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            <div className="text-2xl mb-2">🏦</div>
            <h3 className="text-xs font-bold text-emerald-400 uppercase">6. Withdraw</h3>
            <p className="text-[10px] text-slate-400 mt-1">Verified bank payout</p>
          </div>
        </div>
      </section>

      {/* Game Math & Appendix Highlights (Section 3 & Appendix A) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-purple-400">
                Section 3 & Appendix A &bull; Mathematical Certification
              </div>
              <h3 className="text-2xl font-black text-white mt-1">
                How the Game Math & Odds Work
              </h3>
            </div>
            <button
              onClick={() => setActiveModal('paytable')}
              className="rounded-xl bg-purple-500/20 border border-purple-500/40 px-4 py-2 text-xs font-bold text-purple-300 hover:bg-purple-500/30 transition"
            >
              Open Full Paytable & Permutations &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-slate-300">
            <div className="rounded-xl border border-white/5 bg-slate-900/70 p-4">
              <span className="text-amber-400 font-bold block mb-1">P(3 of symbol s) = (stops / 32)³</span>
              <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
                Reels are independent, so ways multiply. Total combinations = 32 × 32 × 32 = <strong>32,768</strong>.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-slate-900/70 p-4">
              <span className="text-cyan-400 font-bold block mb-1">RTP = Σ P(outcome) × multiplier = 0.9490</span>
              <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
                Returned to players over the long run: <strong>94.90%</strong>. House edge: <strong>5.10%</strong>.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-slate-900/70 p-4">
              <span className="text-emerald-400 font-bold block mb-1">Hit Rate = 29.8% (~1 in 3.4 spins)</span>
              <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
                9,755 winning combinations out of 32,768 ensure natural and frequent winning spins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Money Flow & Owner Earnings (Section 6 of Specification) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Earnings Breakdown */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 mb-1">
              Section 6 &bull; Money Flow
            </div>
            <h3 className="text-xl font-black text-white mb-4">
              How the Owner Earns via Volume
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Per 1,00,000 coins wagered, exactly 94,900 coins are paid back to players in certified prizes. The remaining 5,100 coins represent Gross Gaming Revenue (GGR).
            </p>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between p-2 rounded bg-slate-950/80 border border-white/5">
                <span className="text-slate-400">Total Bets:</span>
                <span className="font-bold text-white">1,00,000 coins</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950/80 border border-white/5">
                <span className="text-slate-400">− Wins Paid (94.90%):</span>
                <span className="font-bold text-rose-400">−94,900 coins</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-emerald-950/40 border border-emerald-500/30">
                <span className="text-emerald-300 font-bold">= Gross Gaming Revenue (GGR):</span>
                <span className="font-black text-emerald-300">5,100 coins (5.10%)</span>
              </div>
            </div>
          </div>

          {/* Bankroll Reserve */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-1">
                Section 6 &bull; Financial Safety
              </div>
              <h3 className="text-xl font-black text-white mb-2">
                Mandatory Bankroll Reserve
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                The platform must always hold enough liquid reserves to pay the single largest jackpot (7-7-7 on 5,000 bet = 50,00,000 coins) plus a 3-sigma bad run, while keeping 100% of player balances segregated.
              </p>
            </div>

            <button
              onClick={() => setActiveModal('admin')}
              className="w-full rounded-xl bg-amber-500/20 border border-amber-500/40 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-500/30 transition text-center"
            >
              Open Live Bankroll & GGR Monitor &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Legal & Compliance Notice (Section 8 of Specification) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-950/15 p-4 sm:p-5 text-xs leading-relaxed text-slate-400">
          <strong className="text-amber-300 uppercase block mb-1 font-mono">
            ⚠️ Legal Notice & Regulatory Compliance (Spec Section 8)
          </strong>
          Under the Promotion and Regulation of Online Gaming Act 2025, real-money gaming is prohibited in specific jurisdictions including India. This platform operates as an authorized certified entertainment engine (Social Casino mode: virtual coins with no real cashout, or international licensed markets with accredited test lab certification GLI/eCOGRA). 18+ age verification and KYC required.
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/90 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-black text-amber-400 text-sm">SPIN ROYALE</span>
            <span className="text-slate-600">&bull;</span>
            <span>Certified 94.90% RTP Slot Game &copy; 2026</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-mono text-[11px]">
            <button onClick={() => setActiveModal('paytable')} className="hover:text-cyan-400">Paytable</button>
            <button onClick={() => setActiveModal('wallet')} className="hover:text-cyan-400">Wallet</button>
            <button onClick={() => setActiveModal('history')} className="hover:text-cyan-400">Spin History</button>
            <button onClick={() => setActiveModal('responsible')} className="hover:text-cyan-400">Responsible Gaming</button>
            <button onClick={() => setActiveModal('admin')} className="text-amber-400 hover:underline">Admin Monitor</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
