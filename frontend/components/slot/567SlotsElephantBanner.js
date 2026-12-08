/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';

/**
 * 567SLOTS Lucky Mascot Promo Banner
 * Replicating the mid-section from join567slots0.cc:
 * - Joyful cartoon Elephant / Ganesha mascot kicking the tumbling 3D die
 * - Left lotus flower accent (`midhua.png`) and right poker chip accent (`midchou.png`)
 * - Centered stacked headlines: "Top Games On SKILLCASH" + "Play over 10+ Games and Win Cash"
 */
export default function SlotsElephantBanner() {
  return (
    <section className="relative w-full max-w-5xl mx-auto my-6 px-2 sm:px-4">
      <div className="relative overflow-visible rounded-3xl border-2 border-amber-400/40 bg-gradient-to-r from-[#003c3b] via-[#09332f] to-[#003c3b] p-4 sm:p-6 shadow-xl text-center">
        {/* Left Decorative Lotus Flower Accent */}
        <div className="absolute -top-4 -left-3 sm:left-2 h-10 w-10 sm:h-12 sm:w-12 pointer-events-none">
          <img
            src="/567slots/midhua.png"
            alt="Lotus Flower"
            className="h-full w-full object-contain filter drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"
          />
        </div>

        {/* Right Decorative Poker Chip Accent */}
        <div className="absolute -bottom-3 -right-3 sm:right-2 h-12 w-12 sm:h-14 sm:w-14 pointer-events-none">
          <img
            src="/567slots/midchou.png"
            alt="Casino Chip"
            className="h-full w-full object-contain filter drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]"
          />
        </div>

        {/* Overlapping Lucky Elephant / Ganesha Mascot Kicking Die */}
        <div className="absolute -top-12 sm:-top-16 right-4 sm:right-12 h-20 w-20 sm:h-28 sm:w-28 pointer-events-none z-10 animate-elephant-bounce">
          <img
            src="/567slots/elephant.png"
            alt="Lucky Mascot Elephant"
            className="h-full w-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
          />
        </div>

        {/* Banner Content */}
        <div className="relative z-0 max-w-lg mx-auto py-1">
          <h2 className="font-sans font-black text-xl sm:text-3xl uppercase tracking-wide text-white drop-shadow">
            TOP GAMES ON <span className="text-amber-400">SKILLCASH</span>
          </h2>
          <p className="font-sans font-extrabold text-sm sm:text-lg text-emerald-300 mt-1 flex items-center justify-center gap-1.5 drop-shadow">
            <span>Play over</span>
            <span className="text-yellow-400 font-black text-xl sm:text-2xl drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">
              10+
            </span>
            <span>Games and Win Cash</span>
          </p>
        </div>
      </div>
    </section>
  );
}
