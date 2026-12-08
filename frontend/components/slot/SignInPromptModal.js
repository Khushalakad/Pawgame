'use client';

import React from 'react';
import Link from 'next/link';
import { useSlotGame } from '@/context/SlotGameContext';

export default function SignInPromptModal() {
  const { activeModal, setActiveModal } = useSlotGame();

  if (activeModal !== 'auth_prompt') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-md rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto text-center">
        {/* Close Button */}
        <button
          onClick={() => setActiveModal(null)}
          className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold text-sm transition cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        {/* 567SLOTS Lock / Mascot Header Icon */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-400/50 bg-[#003c3b] p-0.5 shadow-lg shadow-amber-500/25">
          <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-black/40 text-3xl">
            🔒
          </div>
        </div>

        {/* Modal Title */}
        <h3 className="text-xl sm:text-2xl font-serif font-black text-white tracking-wide">
          Sign In to 365 <span className="text-amber-400">SLOTS</span>
        </h3>
        <p className="mt-1.5 text-xs text-emerald-300 font-sans font-bold leading-relaxed">
          Sign in or create an account to spin the reels, collect 15 Free Spins, and manage your points wallet.
        </p>

        {/* Feature Comparison Box */}
        <div className="my-5 rounded-2xl border border-white/10 bg-slate-900/70 p-3.5 text-left text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-400 pb-2 border-b border-white/10">
            <span className="text-emerald-400 font-bold">✓</span>
            <span>View paytables &amp; jackpots</span>
          </div>
          <div className="flex items-center gap-2 text-amber-300 pt-2">
            <span className="font-bold">🔒</span>
            <span>Sign in to spin reels, place bets &amp; win points</span>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="space-y-2.5">
          <Link
            href="/login"
            onClick={() => setActiveModal(null)}
            className="w-full py-3 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 text-white shadow-lg shadow-rose-600/30 hover:brightness-110 transition flex items-center justify-center gap-2"
          >
            <span>📱</span>
            <span>Phone Number Login</span>
          </Link>

          <Link
            href="/signup"
            onClick={() => setActiveModal(null)}
            className="w-full py-2.5 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/50 transition flex items-center justify-center gap-2"
          >
            <span>✨</span>
            <span>New User Sign-up / Registration</span>
          </Link>

          <button
            type="button"
            onClick={() => setActiveModal(null)}
            className="w-full py-2 text-xs font-mono text-slate-400 hover:text-slate-200 transition"
          >
            Continue Exploring Website as Guest →
          </button>
        </div>
      </div>
    </div>
  );
}
