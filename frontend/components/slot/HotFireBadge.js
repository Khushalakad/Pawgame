'use client';

import React, { useId } from 'react';

/**
 * HotFireBadge Component
 * Renders an animated burning fire flame emblem with bold "HOT" typography
 * using smooth ease-in-out flame flicker, unique SVG gradient IDs per instance,
 * and responsive sizing legible on both mobile phones and laptops.
 */
export default function HotFireBadge({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const outerId = `hotFlameOuter_${uid}`;
  const innerId = `hotFlameInner_${uid}`;
  const hasExplicitPosition = /\b(absolute|fixed|sticky|static)\b/.test(className);

  return (
    <div
      className={`pointer-events-none ${hasExplicitPosition ? '' : 'relative'} inline-flex items-center justify-center select-none ${className}`}
    >
      <div className="relative flex items-center justify-center animate-hot-tag">
        <svg
          viewBox="0 0 68 44"
          className="w-14 h-9 sm:w-16 sm:h-10 lg:w-[70px] lg:h-11 overflow-visible drop-shadow-[0_3px_10px_rgba(239,68,68,0.9)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={outerId} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
            <linearGradient id={innerId} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
          </defs>

          {/* Outer Dancing Fire Tongues */}
          <path
            d="M8,38 C3,27 8,16 14,11 C13,17 18,18 20,12 C23,3 30,0 34,7 C37,1 45,2 47,12 C50,16 54,12 54,7 C62,15 65,28 58,38 C51,43 16,43 8,38 Z"
            fill={`url(#${outerId})`}
            className="animate-fire-flicker"
          />

          {/* Inner Bright Yellow Fire Core */}
          <path
            d="M16,37 C13,29 17,22 22,19 C23,23 26,23 28,16 C31,11 37,12 39,19 C41,22 46,20 47,16 C52,22 53,30 49,37 Z"
            fill={`url(#${innerId})`}
            className="animate-fire-inner"
          />

          {/* Rising Ember Sparks */}
          <circle cx="19" cy="8" r="1.9" fill="#fef08a" className="animate-ember-rise" />
          <circle
            cx="35"
            cy="3"
            r="1.6"
            fill="#fed7aa"
            className="animate-ember-rise"
            style={{ animationDelay: '0.45s' }}
          />
          <circle
            cx="50"
            cy="9"
            r="1.8"
            fill="#fde047"
            className="animate-ember-rise"
            style={{ animationDelay: '0.9s' }}
          />
        </svg>

        {/* Bold Responsive HOT Typography */}
        <span
          className="absolute bottom-[2px] sm:bottom-[3px] font-serif font-black italic tracking-wide text-[13px] sm:text-[15px] lg:text-base text-white leading-none"
          style={{
            WebkitTextStroke: '1px #7f1d1d',
            textShadow: '0 2px 0 #7f1d1d, 0 0 10px rgba(254, 240, 138, 0.98)'
          }}
        >
          HOT
        </span>
      </div>
    </div>
  );
}
