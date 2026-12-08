'use client';

import React from 'react';
import CircleAnimatedLion from './CircleAnimatedLion';

/**
 * CornerRoaringLion Component
 * Places the animated lion-in-a-circle (walks in, wags tail, and roars)
 * at the top-left corner of the game card.
 */
export default function CornerRoaringLion({
  animal = 'lion',
  roarLabel = 'ROAR!',
  cardTheme = null,
  isHovered = false
}) {
  return (
    <div className="absolute -top-6 -left-5 z-30">
      <CircleAnimatedLion
        animal={animal}
        roarLabel={roarLabel}
        cardTheme={cardTheme}
        sizeClass="w-[74px] h-[74px] sm:w-20 sm:h-20"
        isHovered={isHovered}
        showRoarPill={true}
      />
    </div>
  );
}
