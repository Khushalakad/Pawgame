'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { formatCoins } from '@/lib/slotMath';
import { slotAudio } from '@/lib/slotAudio';
import AnimatedWalkingLion from './AnimatedWalkingLion';

/**
 * LionWinRoarOverlay Component
 * Triggered on every winning spin:
 * Renders an articulated 4-legged lion using CSS Animations + the Web Animations API
 * that walks out from the slot machine on all four legs, plants its paws, opens its jaw, and roars.
 */
export default function LionWinRoarOverlay({
  animal = 'lion',
  roarLabel,
  winAmount,
  mult = 1,
  onDismiss
}) {
  if (!winAmount || winAmount <= 0 || typeof document === 'undefined') return null;

  return createPortal(
    <div
      onClick={onDismiss}
      style={{ perspective: '1000px' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4 select-none cursor-pointer"
      role="status"
      aria-label="Winning Animal Walk and Celebration"
    >
      {/* Floating Gold Coins & Sparks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xl sm:text-2xl animate-float-coin"
            style={{
              left: `${8 + (i * 6.5) % 85}%`,
              top: `${20 + (i % 4) * 18}%`,
              animationDelay: `${i * 75}ms`,
              animationDuration: `${1100 + (i % 4) * 220}ms`
            }}
          >
            {['🪙', '✨', '⭐', '💎'][i % 4]}
          </div>
        ))}
      </div>

      {/* Articulated Walking & Cheering 4-Legged Animal + Win Payout */}
      <div className="relative flex flex-col items-center justify-center">
        <AnimatedWalkingLion
          animal={animal}
          roarLabel={roarLabel}
          mode="walk-and-roar"
          onRoarStart={() => slotAudio.playAnimalSound(animal, mult)}
        />

        {/* Win Payout Badge */}
        <div className="mt-2 z-20 px-5 py-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-[#003c3b] via-[#09332f] to-[#003c3b] shadow-[0_0_30px_rgba(251,191,36,0.85)] text-center">
          <div className="text-xl sm:text-3xl font-black font-mono text-amber-300 drop-shadow">
            +{formatCoins(winAmount)} COINS {mult > 1 ? `(x${mult})` : ''}
          </div>
          <div className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider mt-0.5">
            Tap anywhere to continue
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
