'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { formatCoins } from '@/lib/slotMath';
import AnimatedWalkingLion from './AnimatedWalkingLion';

/**
 * BigWinCelebrationModal Component
 * Full-screen celebratory Big Win pop-up with the full-body 4-legged 3D lion roaring.
 */
export default function BigWinCelebrationModal({
  animal = 'lion',
  roarLabel,
  winAmount,
  onCollect
}) {
  const [displayedAmount, setDisplayedAmount] = useState(0);

  // Fast count-up ticker
  useEffect(() => {
    const startTime = performance.now();
    const duration = 1200;
    const target = Number(winAmount) || 0;

    const step = (now) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      // Ease out cubic
      const progress = 1 - Math.pow(1 - elapsed, 3);
      setDisplayedAmount(Math.round(target * progress));

      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayedAmount(target);
      }
    };

    requestAnimationFrame(step);
  }, [winAmount]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      onClick={onCollect}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in select-none cursor-pointer"
    >
      {/* Radiant Emerald & Golden Spotlight */}
      <div className="absolute inset-0 bg-radial from-emerald-600/30 via-slate-950/80 to-slate-950 pointer-events-none animate-pulse" />

      {/* Floating Confetti & Gold Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xl sm:text-3xl animate-float-coin"
            style={{
              left: `${(i * 4.2) % 100}%`,
              top: `${10 + (i % 6) * 14}%`,
              animationDelay: `${i * 80}ms`,
              animationDuration: `${1200 + (i % 5) * 250}ms`
            }}
          >
            {['🪙', '✨', '🎉', '⭐', '💎', '🎊'][i % 6]}
          </div>
        ))}
      </div>

      {/* Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center p-6 sm:p-8"
      >
        {/* Articulated 4-Legged Animal Walking Out & Celebratory Call */}
        <div className="mb-2 relative flex items-center justify-center">
          <AnimatedWalkingLion animal={animal} roarLabel={roarLabel} mode="walk-and-roar" />
        </div>

        {/* 3D Embossed "BIG WIN" Banner */}
        <div className="relative mb-4">
          <div className="px-6 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500 border-2 border-emerald-300 shadow-[0_0_35px_rgba(16,185,129,0.6)] transform -rotate-1 scale-105">
            <h2 className="text-3xl sm:text-5xl font-black tracking-widest text-white drop-shadow-[0_3px_5px_rgba(0,0,0,0.8)] uppercase">
              BIG WIN
            </h2>
          </div>
        </div>

        {/* Animated Count-up Ticker Display */}
        <div className="my-5">
          <div className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-amber-300 drop-shadow-[0_0_25px_rgba(251,191,36,0.9)]">
            {formatCoins(displayedAmount)}
          </div>
          <span className="text-xs sm:text-sm font-mono text-emerald-300 font-bold uppercase tracking-widest mt-1 block">
            COINS WON
          </span>
        </div>

        {/* Glowing Ornate Collect Button */}
        <button
          onClick={onCollect}
          className="mt-4 px-8 py-3.5 rounded-full font-black text-sm sm:text-base font-mono uppercase tracking-widest bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 border-2 border-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          COLLECT
        </button>
      </div>
    </div>,
    document.body
  );
}
