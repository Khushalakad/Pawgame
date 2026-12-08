/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';

/**
 * 567SLOTS Trust & Customer Feature Badges
 * Replicating the lower trust container from join567slots0.cc:
 * - Floating golden spade badge (`heitao.png`)
 * - 4 circular mint icon badges: 6 Core+, 100%, 24*7, Cashback
 * - Footer tagline: "Users Secure&Legal Customer Support Offers"
 */
export default function SlotsTrustBadges() {
  const badges = [
    { id: 1, img: '/567slots/1.png', label: '6 Core+', sub: 'Active Players' },
    { id: 2, img: '/567slots/2.png', label: '100%', sub: 'Secure & Legal' },
    { id: 3, img: '/567slots/3.png', label: '24*7', sub: 'Customer Support' },
    { id: 4, img: '/567slots/4.png', label: 'Cashback', sub: 'Daily Rewards' }
  ];

  return (
    <section className="relative w-full max-w-5xl mx-auto my-8 px-2 sm:px-4">
      <div className="relative rounded-[25px] border-2 border-amber-400/50 bg-[#003c3b] p-6 sm:p-8 shadow-2xl text-center overflow-visible">
        {/* Floating Golden Spade Motif on Top Left */}
        <div className="absolute -top-7 -left-3 sm:-left-5 h-14 w-14 sm:h-18 sm:w-18 pointer-events-none z-10 animate-spade-float">
          <img
            src="/567slots/heitao.png"
            alt="Golden Spade"
            className="h-full w-full object-contain filter drop-shadow-[0_4px_10px_rgba(251,191,36,0.7)]"
          />
        </div>

        {/* Section Heading */}
        <h3 className="font-serif font-black text-xl sm:text-2xl uppercase tracking-wider text-white drop-shadow mb-6">
          TOP GAMES ON <span className="text-amber-400">SKILLCASH</span>
        </h3>

        {/* 4 Circular Mint Feature Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {badges.map((b) => (
            <div
              key={b.id}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-black/20 border border-white/5 hover:border-emerald-400/40 transition-colors"
            >
              <div className="h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center mb-2 animate-float-y">
                <img
                  src={b.img}
                  alt={b.label}
                  className="h-full w-full object-contain filter drop-shadow-[0_2px_8px_rgba(95,187,146,0.6)]"
                />
              </div>
              <span className="font-serif font-bold text-base sm:text-xl text-[#5FBB92] tracking-wide">
                {b.label}
              </span>
              <span className="text-[11px] font-sans text-slate-300 font-medium">
                {b.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Footer Guarantee Tagline */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="font-serif text-xs sm:text-base text-white/90 tracking-wide">
            Users Secure &bull; Legal &bull; Customer Support &bull; Offers &bull; Instant Withdrawals
          </p>
        </div>
      </div>
    </section>
  );
}
