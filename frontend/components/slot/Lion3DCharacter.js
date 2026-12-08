'use client';

import React from 'react';
import CircleAnimatedLion from './CircleAnimatedLion';

/**
 * Lion3DCharacter Component
 * Renders the animated lion inside a circular emerald & gold frame:
 * lion walks into the circle, continuously wags its tail, and roars on tap or win.
 */
export default function Lion3DCharacter({
  animal = 'lion',
  roarLabel = 'ROAR!',
  cardTheme = null,
  variant = 'mascot', // 'card' | 'mascot' | 'compact' | 'celebration'
  interactive = true,
  isWinning = false,
  className = ''
}) {
  const isCard = variant === 'card';
  const isMascot = variant === 'mascot';
  const isCelebration = variant === 'celebration';
  const isCompact = variant === 'compact';

  const sizeClass = isCard
    ? 'w-40 h-40 sm:w-48 sm:h-48'
    : isCelebration
    ? 'w-48 h-48 sm:w-56 sm:h-56'
    : isCompact
    ? 'w-12 h-12'
    : 'w-24 h-24 sm:w-28 sm:h-28';

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      <CircleAnimatedLion
        animal={animal}
        roarLabel={roarLabel}
        cardTheme={cardTheme}
        sizeClass={sizeClass}
        isWinning={isWinning}
        playSoundOnClick={interactive}
        showRoarPill={false}
      />

      {isMascot && (
        <div className="mt-1.5 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 border border-amber-400/40">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] font-mono font-black uppercase text-amber-300 tracking-wider">
            {isWinning ? 'ROARING!' : 'TAP LION TO ROAR'}
          </span>
        </div>
      )}
    </div>
  );
}
