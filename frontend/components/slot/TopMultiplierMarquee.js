'use client';

import React from 'react';

/**
 * TopMultiplierMarquee Component
 * Matches the festive top section seen in the video:
 * - Hanging colorful bunting flags
 * - Swaying mascot (Royal Lion / Fiesta Star Mascot)
 * - Dynamic Star Multiplier badge (x1, x2, x5, up to x100)
 * - Energy sparks and radiant pulse on win
 */
export default function TopMultiplierMarquee({ multiplier = 1, isWinning = false, isFreeSpins = false }) {
  const flags = ['#ef4444', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ec4899', '#f97316'];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-amber-950/60 via-slate-950/80 to-slate-950/90 border border-amber-500/30 p-2 sm:p-3 mb-3 shadow-lg select-none">
      {/* Festive Hanging Bunting Flags */}
      <div className="absolute inset-x-0 top-0 flex justify-around px-2 pointer-events-none">
        {flags.map((color, i) => (
          <div
            key={i}
            className="w-4 sm:w-6 h-3 sm:h-5"
            style={{
              backgroundColor: color,
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
              opacity: 0.85
            }}
          />
        ))}
      </div>

      {/* Ambient Radial Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-radial from-amber-500/15 via-transparent to-transparent opacity-75" />

      {/* Main Center Content: Swaying Mascot & Multiplier Star */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-2 sm:px-4 pt-2">
        {/* Left Sub-banner / Info */}
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 font-bold">
            {isFreeSpins ? '⚡ BONUS MULTIPLIER' : '★ FEATURE MULTIPLIER'}
          </span>
          <span className="text-[9px] font-mono text-slate-400">
            x2 to x100 Boost on Wins
          </span>
        </div>

        {/* Center: Hanging & Swaying Mascot with Multiplier Star */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Swaying Rope & Mascot */}
          <div className="animate-mascot-sway flex flex-col items-center">
            {/* Hanging String */}
            <div className="w-0.5 h-3 bg-amber-400/80 shadow-[0_0_4px_rgba(251,191,36,0.8)]" />

            {/* Glowing Star Multiplier Badge (Video style) */}
            <div
              className={`relative flex items-center justify-center rounded-2xl transition-all duration-300 ${
                isWinning
                  ? 'scale-115 shadow-[0_0_35px_rgba(251,191,36,0.9)] animate-pulse'
                  : 'shadow-[0_0_15px_rgba(245,158,11,0.4)]'
              }`}
            >
              {/* Star Background Graphic */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]">
                  <defs>
                    <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="35%" stopColor="#f59e0b" />
                      <stop offset="70%" stopColor="#dc2626" />
                      <stop offset="100%" stopColor="#831843" />
                    </linearGradient>
                    <linearGradient id="starInner" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fde047" />
                      <stop offset="100%" stopColor="#ea580c" />
                    </linearGradient>
                  </defs>
                  {/* Outer Festive Star Shape */}
                  <polygon
                    points="50,5 63,33 94,36 71,57 78,88 50,72 22,88 29,57 6,36 37,33"
                    fill="url(#starGrad)"
                    stroke="#ca8a04"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  {/* Inner Star */}
                  <polygon
                    points="50,15 59,36 82,38 65,54 70,77 50,65 30,77 35,54 18,38 41,36"
                    fill="url(#starInner)"
                    opacity="0.9"
                  />
                </svg>

                {/* Big Multiplier Text (e.g. x1, x2, x5) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-sm sm:text-lg font-black font-mono text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] tracking-tighter">
                    x{multiplier}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Info / Feature status */}
        <div className="text-right">
          <span className="inline-block px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-black font-mono tracking-wider uppercase border border-amber-400/50 bg-amber-500/20 text-amber-300">
            {isFreeSpins ? '🔥 FREE SPINS' : '★ ACTIVE'}
          </span>
        </div>
      </div>
    </div>
  );
}
