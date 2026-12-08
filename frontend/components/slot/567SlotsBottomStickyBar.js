'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';

/**
 * 567SLOTS Bottom Sticky Action Bar
 * Replicating the fixed bottom bar from join567slots0.cc:
 * - "Get 100 Bonus" crimson ribbon banner
 * - High-impact glossy lime-green "DOWNLOAD APP / PLAY NOW" pill button
 */
export default function SlotsBottomStickyBar() {
  const { openGame, isGameOpen } = useSlotGame();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex flex-col items-center pointer-events-none pb-2 sm:pb-3 px-3">
      <div className="pointer-events-auto flex flex-col items-center max-w-md w-full">
        {/* Top Crimson Ribbon: "Get 100 Bonus" */}
        <div className="relative -mb-3 z-10">
          <div className="px-6 py-1 rounded-full border border-red-400 bg-gradient-to-r from-red-600 via-rose-600 to-red-600 shadow-[0_4px_12px_rgba(220,38,38,0.7)] text-center">
            <span className="font-serif font-black text-xs sm:text-sm uppercase tracking-wider text-white drop-shadow">
              GET 100 BONUS
            </span>
          </div>
        </div>

        {/* Primary Glossy Green Action Button */}
        <button
          onClick={() => {
            if (!isGameOpen) {
              openGame('pinata-wins');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group relative w-full flex items-center justify-center gap-3 py-3 sm:py-3.5 px-6 rounded-full border-2 border-emerald-300 bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 shadow-[0_10px_30px_rgba(34,197,94,0.7)] hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          {/* White Android Icon */}
          <span className="text-xl sm:text-2xl text-white">🤖</span>

          <span className="font-sans font-black text-sm sm:text-lg uppercase tracking-wider text-slate-950">
            {isGameOpen ? 'SPIN & WIN INSTANT CASH' : 'PLAY 365 SLOTS NOW'}
          </span>

          {/* Download Arrow */}
          <span className="flex h-7 w-7 rounded-full bg-slate-950/20 items-center justify-center text-sm font-black text-white group-hover:translate-y-0.5 transition-transform">
            ⬇
          </span>
        </button>
      </div>
    </div>
  );
}
