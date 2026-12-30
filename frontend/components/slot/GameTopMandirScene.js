'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useId, useState } from 'react';
import Character3DModel from './Character3DModel';
import { slotAudio } from '@/lib/slotAudio';

const FLYING_BIRDS = [
  { top: '10%', delay: '0s', duration: '10s', size: 'w-7 h-5', wingDelay: '0s' },
  { top: '18%', delay: '-3.4s', duration: '12s', size: 'w-6 h-4', wingDelay: '0.16s' },
  { top: '7%', delay: '-6.2s', duration: '9.2s', size: 'w-5 h-3.5', wingDelay: '0.3s' },
  { top: '24%', delay: '-8.1s', duration: '13s', size: 'w-6 h-4', wingDelay: '0.08s' }
];

const SCENE_WORLDS = {
  Animals: {
    skyGrad: 'from-[#2e1905] via-[#5c3209] to-[#0d1f18]',
    rayColor: 'rgba(253, 224, 71, 0.20)',
    glowColor: 'rgba(251, 191, 36, 0.50)',
    archTop: '#d97706',
    archMid: '#78350f',
    trimColor: '#fef08a',
    foliage: '#062c21',
    silhouetteType: 'mandir',
    flyerType: 'bird'
  },
  Birds: {
    skyGrad: 'from-[#062b3d] via-[#0c4a6e] to-[#081c28]',
    rayColor: 'rgba(125, 211, 252, 0.22)',
    glowColor: 'rgba(56, 189, 248, 0.50)',
    archTop: '#0284c7',
    archMid: '#075985',
    trimColor: '#bae6fd',
    foliage: '#052e2b',
    silhouetteType: 'mandir',
    flyerType: 'bird'
  },
  'Mythic Gods': {
    skyGrad: 'from-[#331307] via-[#6d280b] to-[#120b1f]',
    rayColor: 'rgba(251, 191, 36, 0.25)',
    glowColor: 'rgba(245, 158, 11, 0.56)',
    archTop: '#f59e0b',
    archMid: '#7c2d12',
    trimColor: '#fef08a',
    foliage: '#1e1b4b',
    silhouetteType: 'mandir',
    flyerType: 'bird'
  },
  'Hero Legends': {
    skyGrad: 'from-[#091638] via-[#1e1b4b] to-[#090d1e]',
    rayColor: 'rgba(56, 189, 248, 0.22)',
    glowColor: 'rgba(244, 63, 94, 0.45)',
    archTop: '#3b82f6',
    archMid: '#1e293b',
    trimColor: '#67e8f9',
    foliage: '#0f172a',
    silhouetteType: 'skyline',
    flyerType: 'jet'
  },
  'Mecha Bots': {
    skyGrad: 'from-[#071f33] via-[#0e2a47] to-[#061121]',
    rayColor: 'rgba(34, 211, 238, 0.22)',
    glowColor: 'rgba(34, 211, 238, 0.5)',
    archTop: '#06b6d4',
    archMid: '#0f172a',
    trimColor: '#a5f3fc',
    foliage: '#082f49',
    silhouetteType: 'skyline',
    flyerType: 'jet'
  },
  'Cartoon Stars': {
    skyGrad: 'from-[#0d3b2e] via-[#134e4a] to-[#0a1e1c]',
    rayColor: 'rgba(163, 230, 53, 0.20)',
    glowColor: 'rgba(74, 222, 128, 0.48)',
    archTop: '#10b981',
    archMid: '#065f46',
    trimColor: '#fde047',
    foliage: '#042f2e',
    silhouetteType: 'mandir',
    flyerType: 'bird'
  }
};

/**
 * GameTopMandirScene Component
 * Renders a category-tailored scenic top backdrop with flying birds / sky jets
 * and an interactive animated roaring/action hero character for every game.
 */
export default function GameTopMandirScene({ game, isSpinning = false, isWinning = false }) {
  const uid = useId().replace(/:/g, '');
  const mandirBodyId = `mandirBody_${uid}`;
  const mandirTrimId = `mandirTrim_${uid}`;

  const [manualRoar, setManualRoar] = useState(false);

  // Brief start battle-cry / roar whenever spinning begins
  useEffect(() => {
    if (!isSpinning) return;
    const startT = setTimeout(() => setManualRoar(true), 20);
    const endT = setTimeout(() => setManualRoar(false), 1200);
    return () => {
      clearTimeout(startT);
      clearTimeout(endT);
    };
  }, [isSpinning]);

  const world = SCENE_WORLDS[game?.category] || SCENE_WORLDS.Animals;
  const borderHex = game?.theme?.card?.borderHex || '#fbbf24';
  const isRoaring = isWinning || manualRoar;
  const particles = game?.particles || ['✨', '🪙', '⭐'];

  const handleHeroRoarClick = () => {
    slotAudio.playAnimalSound(game?.animal || 'lion', 1.0);
    setManualRoar(true);
    setTimeout(() => setManualRoar(false), 1500);
  };

  return (
    <div
      className={`relative w-full h-40 sm:h-48 overflow-hidden rounded-2xl bg-gradient-to-b ${world.skyGrad} shadow-[inset_0_-18px_28px_rgba(0,0,0,0.65)] select-none`}
    >
      {/* 1. Ambient Sunset / Cyber Glow & Rotating Rays */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${world.glowColor} 0%, rgba(15, 23, 42, 0.22) 44%, rgba(6, 14, 18, 0.92) 88%)`
        }}
      />
      <div
        className="pointer-events-none absolute -inset-12 animate-temple-rays opacity-55"
        style={{
          background: `repeating-conic-gradient(from 0deg at 50% 52%, ${world.rayColor} 0deg 10deg, transparent 10deg 26deg)`
        }}
      />

      {/* 2. Drifting Mist Clouds */}
      <div className="pointer-events-none absolute top-2 left-4 w-24 h-6 rounded-full bg-white/15 blur-md animate-cloud-drift" />
      <div
        className="pointer-events-none absolute top-5 right-6 w-28 h-6 rounded-full bg-amber-100/15 blur-md animate-cloud-drift"
        style={{ animationDelay: '-3.2s' }}
      />

      {/* 3. Category-Specific Skyline: Ornate Mandir OR Cyber Skyline */}
      <svg
        viewBox="0 0 440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={mandirBodyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={world.archTop} stopOpacity="0.95" />
            <stop offset="60%" stopColor={world.archMid} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#090d16" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id={mandirTrimId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={world.archTop} />
            <stop offset="50%" stopColor={world.trimColor} />
            <stop offset="100%" stopColor={world.archTop} />
          </linearGradient>
        </defs>

        {world.silhouetteType === 'skyline' ? (
          <>
            <path d="M0,160 L0,85 L36,75 L36,160 Z" fill={world.foliage} opacity="0.9" />
            <path d="M440,160 L440,85 L404,75 L404,160 Z" fill={world.foliage} opacity="0.9" />
            <rect x="64" y="72" width="38" height="88" rx="3" fill={`url(#${mandirBodyId})`} opacity="0.85" />
            <rect x="338" y="72" width="38" height="88" rx="3" fill={`url(#${mandirBodyId})`} opacity="0.85" />
            <path
              d="M152,160 L166,64 L196,46 L220,24 L244,46 L274,64 L288,160 Z"
              fill={`url(#${mandirBodyId})`}
            />
            <line x1="220" y1="8" x2="220" y2="25" stroke={world.trimColor} strokeWidth="2.5" />
            <circle cx="220" cy="10" r="3" fill={world.trimColor} />
            <path d="M168,78 L272,78" stroke={`url(#${mandirTrimId})`} strokeWidth="2" opacity="0.85" />
            <path d="M158,108 L282,108" stroke={`url(#${mandirTrimId})`} strokeWidth="2" opacity="0.8" />
          </>
        ) : (
          <>
            <path d="M0,160 L0,95 Q35,88 65,118 L90,160 Z" fill={world.foliage} opacity="0.9" />
            <path d="M440,160 L440,95 Q405,88 375,118 L350,160 Z" fill={world.foliage} opacity="0.9" />
            <path d="M62,160 L72,102 L92,84 L112,102 L122,160 Z" fill={`url(#${mandirBodyId})`} opacity="0.88" />
            <path d="M318,160 L328,102 L348,84 L368,102 L378,160 Z" fill={`url(#${mandirBodyId})`} opacity="0.88" />
            <circle cx="92" cy="80" r="2.8" fill={world.trimColor} />
            <circle cx="348" cy="80" r="2.8" fill={world.trimColor} />
            <path
              d="M138,160 L152,108 L170,95 L186,62 L205,40 L220,22 L235,40 L254,62 L270,95 L288,108 L302,160 Z"
              fill={`url(#${mandirBodyId})`}
            />
            <line x1="220" y1="10" x2="220" y2="23" stroke={world.trimColor} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="220" cy="18" r="3" fill={world.trimColor} />
            <path d="M188,64 L252,64" stroke={`url(#${mandirTrimId})`} strokeWidth="1.8" opacity="0.85" />
            <path d="M172,95 L268,95" stroke={`url(#${mandirTrimId})`} strokeWidth="2" opacity="0.85" />
            <path d="M150,115 L290,115" stroke={`url(#${mandirTrimId})`} strokeWidth="2" opacity="0.8" />
            <path d="M202,160 L202,126 Q220,108 238,126 L238,160 Z" fill={world.trimColor} opacity="0.22" />
          </>
        )}
      </svg>

      {/* 4. Animated Flying Birds Over Mandir / Cyber Drones in Skyline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 overflow-hidden z-10">
        {FLYING_BIRDS.map((bird, idx) => (
          <div
            key={idx}
            className="absolute left-0 animate-bird-across"
            style={{
              top: bird.top,
              animationDelay: bird.delay,
              animationDuration: bird.duration
            }}
          >
            {world.flyerType === 'jet' ? (
              <svg
                viewBox="0 0 32 16"
                className={`${bird.size} drop-shadow-[0_0_6px_rgba(103,232,249,0.9)]`}
                aria-hidden="true"
              >
                <polygon points="2,8 26,3 31,8 26,13" fill={world.trimColor} />
                <polygon points="10,8 4,2 14,6" fill="#f43f5e" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 32 18"
                className={`${bird.size} animate-bird-wings drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]`}
                style={{ animationDelay: bird.wingDelay }}
                aria-hidden="true"
              >
                <path d="M2,11 Q9,2 16,10 Q23,2 30,11 Q23,7 16,12 Q9,7 2,11 Z" fill="#fef3c7" />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* 5. Animated Roaring / Action Hero Character Seated on Center Stage */}
      <div className="relative z-20 flex h-full w-full items-end justify-center pb-1.5">
        <button
          type="button"
          onClick={handleHeroRoarClick}
          title={`Tap ${game?.animalName || 'Hero'} (${game?.soundLabel || 'ROAR!'})`}
          className="group relative flex items-center justify-center cursor-pointer focus:outline-none"
        >
          {/* Expanding Sonic Roar Shockwave Rings */}
          {isRoaring && (
            <>
              <span
                style={{ borderColor: borderHex }}
                className="pointer-events-none absolute h-32 w-32 sm:h-36 sm:w-36 rounded-full border-2 animate-paw-shockwave"
              />
              <span
                style={{ borderColor: borderHex, animationDelay: '0.35s' }}
                className="pointer-events-none absolute h-32 w-32 sm:h-36 sm:w-36 rounded-full border-2 animate-paw-shockwave"
              />
            </>
          )}

          {/* Hero Image OR Live 3D Sculpted Model with Roar Motion */}
          <div
            className={`relative flex items-center justify-center transition-transform duration-300 ${
              isRoaring ? 'animate-lion-roar scale-110' : 'animate-card-backdrop-float group-hover:scale-105'
            }`}
          >
            {game?.bgImage ? (
              <div
                style={{
                  boxShadow: isRoaring
                    ? `0 0 34px ${borderHex}, 0 8px 26px rgba(0,0,0,0.92)`
                    : '0 8px 24px rgba(0,0,0,0.85), 0 0 22px rgba(251,191,36,0.6)'
                }}
                className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-full overflow-hidden transition-shadow duration-300"
              >
                <img
                  src={game.bgImage}
                  alt={`${game.displayName} hero`}
                  className="h-full w-full object-cover object-top scale-110 brightness-110"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle, transparent 58%, rgba(251,191,36,0.32) 90%, rgba(8,18,16,0.85) 100%)'
                  }}
                />
              </div>
            ) : (
              <div className="h-32 w-32 sm:h-36 sm:w-36 drop-shadow-[0_10px_24px_rgba(0,0,0,0.9)]">
                <Character3DModel animal={game?.animal || 'lion'} isHovered={isRoaring} className="w-full h-full" />
              </div>
            )}
          </div>

          {/* Floating Roar / Battle-Cry Speech Pill (pops when roaring or on hover) */}
          <span
            style={{
              borderColor: borderHex,
              background: isRoaring ? 'linear-gradient(90deg, #f97316, #dc2626)' : 'rgba(0,0,0,0.82)'
            }}
            className={`pointer-events-none absolute -right-16 sm:-right-20 top-2 rounded-full border-2 px-3 py-1 text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-white shadow-lg transition-all duration-300 ${
              isRoaring ? 'opacity-100 scale-110 -rotate-3' : 'opacity-85 scale-95 group-hover:opacity-100 group-hover:scale-105'
            }`}
          >
            {game?.soundLabel || 'ROAR!'}
          </span>

          {/* Floating Species-Specific Particle Sparks */}
          <span className="pointer-events-none absolute -top-1 -left-4 text-sm animate-ember-rise">
            {particles[0]}
          </span>
          <span
            className="pointer-events-none absolute top-4 -right-5 text-xs animate-ember-rise"
            style={{ animationDelay: '0.55s' }}
          >
            {particles[1] || '🪙'}
          </span>
        </button>
      </div>

      {/* Bottom Fade into Jackpots & Reels */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#08120e]/95 to-transparent z-20" />
    </div>
  );
}
