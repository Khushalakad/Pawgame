/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import JackpotTickerStrip from './JackpotTickerStrip';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

export default function SlotsHero() {
  const { openGame, balance, setActiveModal } = useSlotGame();

  return (
    <section className="relative w-full max-w-5xl mx-auto mb-8 overflow-hidden rounded-[28px] border-2 border-amber-400/50 bg-[#09332f] shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(11,56,52,0.8)]">
      {/* Background Graphic & Ambient Spotlight */}
      <div className="absolute inset-0 z-0">
        <img
          src="/567slots/H53.jpg"
          alt="365 SLOTS Casino Showcase"
          className="w-full h-full object-cover opacity-35 sm:opacity-45 mix-blend-luminosity filter contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09332f] via-[#09332f]/80 to-transparent" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#003c3b]/50 to-[#09332f]" />
      </div>

      {/* Floating Sparkles & Gold Bokeh Motifs */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <span className="absolute top-6 left-12 text-yellow-300 text-lg animate-sparkle-glow">✨</span>
        <span className="absolute top-16 right-20 text-amber-200 text-2xl animate-sparkle-glow" style={{ animationDelay: '0.7s' }}>⭐</span>
        <span className="absolute bottom-24 left-1/4 text-yellow-400 text-base animate-sparkle-glow" style={{ animationDelay: '1.2s' }}>✨</span>
        <span className="absolute top-1/3 right-1/3 text-amber-300 text-xl animate-sparkle-glow" style={{ animationDelay: '1.9s' }}>💫</span>
      </div>

      {/* Main Hero Content Area */}
      <div className="relative z-20 flex flex-col lg:flex-row items-center justify-between p-4 sm:p-8 gap-6 sm:gap-10">
        {/* Left Column: Mascot Hostess & Brand Callouts */}
        <div className="flex-1 text-center lg:text-left space-y-4 max-w-xl">
          {/* Top Pill: 100 Bonus & 10+ Games */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/60 bg-amber-950/70 shadow-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-serif text-xs font-black tracking-wider uppercase text-amber-300">
              JOIN 365 SLOTS &bull; GET 100 BONUS
            </span>
          </div>

          {/* Majestic Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
            365 <span className="text-amber-400">SLOTS</span>
            <span className="block text-xl sm:text-3xl font-sans font-extrabold text-emerald-300 tracking-normal mt-1">
              Play Over <span className="text-yellow-400 font-black">10+</span> Games & Win Cash
            </span>
          </h1>

          <p className="text-xs sm:text-sm font-sans text-slate-200 leading-relaxed drop-shadow max-w-md mx-auto lg:mx-0">
            India&apos;s premier emerald casino arcade with continuous spinning physical reels, 4-tier progressive jackpots, and guaranteed 100% secure instant payouts.
          </p>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-3 gap-2 py-2 max-w-md mx-auto lg:mx-0 font-mono text-center">
            <div className="p-2 rounded-xl border border-white/10 bg-[#003c3b]/80 shadow-inner">
              <span className="block text-[10px] text-slate-300 uppercase">Live Community</span>
              <span className="text-xs sm:text-sm font-black text-amber-300">6 Crore+</span>
            </div>
            <div className="p-2 rounded-xl border border-white/10 bg-[#003c3b]/80 shadow-inner">
              <span className="block text-[10px] text-slate-300 uppercase">Grand Jackpot</span>
              <span className="text-xs sm:text-sm font-black text-rose-400">🪙 5,290.0</span>
            </div>
            <div className="p-2 rounded-xl border border-white/10 bg-[#003c3b]/80 shadow-inner">
              <span className="block text-[10px] text-slate-300 uppercase">Verified Security</span>
              <span className="text-xs sm:text-sm font-black text-emerald-300">100% Safe</span>
            </div>
          </div>

          {/* Action CTAs: Play Game & Browse Lobby */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              onClick={() => openGame('pinata-wins')}
              className="group relative flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-full border-2 border-emerald-300 bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 text-slate-950 font-black font-sans text-sm sm:text-base uppercase tracking-wider shadow-[0_8px_25px_rgba(34,197,94,0.6)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              <span className="text-lg">🎰</span>
              <span>PLAY PINATA WINS NOW</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>

            <button
              onClick={() => setActiveModal('games_hub')}
              className="flex items-center gap-2 px-5 py-3.5 rounded-full border border-amber-400/50 bg-[#003c3b]/90 text-amber-300 font-bold font-sans text-xs sm:text-sm hover:border-amber-300 hover:bg-[#003c3b] transition cursor-pointer"
            >
              <span>🎮</span>
              <span>Browse All 10+ Games</span>
            </button>
          </div>
        </div>

        {/* Right Column: In-App 3D Mobile Phone Slot Showcase */}
        <div className="flex-1 w-full max-w-sm flex flex-col items-center">
          <div className="relative w-full rounded-[32px] p-2 sm:p-2.5 bg-gradient-to-b from-amber-400 via-emerald-600 to-amber-500 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(245,158,11,0.35)] animate-float-y">
            {/* Phone Screen Glass */}
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-[#042622] via-[#09332f] to-[#021815] border border-black p-3 text-white">
              {/* Phone In-App HUD */}
              <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="h-7 w-7 rounded-full border border-amber-400 bg-amber-950 flex items-center justify-center text-xs">
                    👑
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-300">VIP 8</span>
                </div>

                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-amber-400/50 bg-black/50 text-[11px] font-mono font-black text-yellow-300">
                  <span>🪙</span>
                  <span>{formatCoins(balance)}</span>
                  <button
                    onClick={() => setActiveModal('wallet')}
                    className="h-4 w-4 ml-0.5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-[10px] font-black cursor-pointer hover:scale-110"
                    title="Deposit Points"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-1 text-xs">
                  <span className="h-6 w-6 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[10px]">
                    🕒
                  </span>
                  <span className="h-6 w-6 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[10px]">
                    ☰
                  </span>
                </div>
              </div>

              {/* 3D Game Logo: POWER OF THE KRAKEN */}
              <div className="text-center my-1">
                <h3 className="font-serif font-black text-sm tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-200 to-yellow-400 drop-shadow">
                  POWER OF THE KRAKEN
                </h3>
              </div>

              {/* 4-Tier Jackpot Tickers */}
              <JackpotTickerStrip className="my-1.5 scale-90 sm:scale-95" />

              {/* Kraken Boss Mascot Artwork Above Reels */}
              <div className="relative my-2 p-2 rounded-xl border border-cyan-500/30 bg-gradient-to-b from-cyan-950/40 to-slate-950/60 flex items-center justify-center gap-3">
                <div className="text-3xl animate-mascot-sway">
                  🐙
                </div>
                <div className="text-left">
                  <span className="text-[10px] font-mono text-cyan-300 font-bold block">
                    KRAKEN&apos;S TREASURE
                  </span>
                  <span className="text-xs font-black text-amber-300 flex items-center gap-1">
                    <span>✨ Mega Chest Unlocked</span>
                  </span>
                </div>
                <div className="text-2xl animate-sparkle-glow">
                  🏆
                </div>
              </div>

              {/* Mini Interactive Reel Grid Preview */}
              <div className="grid grid-cols-5 gap-1 p-2 rounded-xl bg-black/60 border border-amber-400/40 text-center text-sm font-bold my-2 shadow-inner">
                {['⭐', '10', '🪅', '👑', '7'].map((sym, idx) => (
                  <div
                    key={idx}
                    className="p-1 rounded-lg border border-white/10 bg-slate-900/80 flex items-center justify-center shadow"
                  >
                    <span>{sym}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Phone Action Button */}
              <button
                onClick={() => openGame('pinata-wins')}
                className="w-full mt-2 py-2 rounded-xl border border-amber-400 bg-gradient-to-r from-amber-500 via-red-600 to-amber-500 text-slate-950 font-serif font-black text-xs uppercase tracking-wider shadow-lg active:scale-95 transition cursor-pointer"
              >
                SPIN REAL SLOTS NOW &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
