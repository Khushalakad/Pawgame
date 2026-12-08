'use client';

import React from 'react';

export const ANIMAL_META = {
  lion: {
    icon: '🦁',
    name: 'Royal Lion',
    sound: 'ROAR!',
    winSound: 'ROAAAR! YOU WIN!',
    accentBorder: 'border-amber-300',
    faceStops: ['#fef08a', '#fbbf24', '#d97706'],
    bodyStops: ['#fde047', '#f59e0b', '#b45309'],
    legBackStops: ['#d97706', '#92400e'],
    maneStops: ['#fb923c', '#ea580c', '#7c2d12'],
    creamStops: ['#fffbeb', '#fde68a'],
    strokeDark: '#7c2d12',
    strokeMid: '#92400e',
    eyeIris: '#92400e',
    noseColor: '#b91c1c',
    pawColor: '#fde68a'
  },
  cat: {
    icon: '🐱',
    name: 'Lucky Cat',
    sound: 'MEOW!',
    winSound: 'MEEEOW! LUCKY WIN!',
    accentBorder: 'border-emerald-300',
    faceStops: ['#fffbeb', '#fde68a', '#f59e0b'],
    bodyStops: ['#fef9c3', '#fcd34d', '#d97706'],
    legBackStops: ['#f59e0b', '#b45309'],
    maneStops: ['#10b981', '#059669', '#065f46'],
    creamStops: ['#ffffff', '#fef3c7'],
    strokeDark: '#78350f',
    strokeMid: '#b45309',
    eyeIris: '#059669',
    noseColor: '#f43f5e',
    pawColor: '#ffffff'
  },
  dog: {
    icon: '🐶',
    name: 'Golden Pup',
    sound: 'WOOF!',
    winSound: 'WOOF WOOF! YOU WIN!',
    accentBorder: 'border-amber-200',
    faceStops: ['#fef3c7', '#fbbf24', '#b45309'],
    bodyStops: ['#fde68a', '#d97706', '#92400e'],
    legBackStops: ['#b45309', '#78350f'],
    maneStops: ['#e11d48', '#be123c', '#881337'],
    creamStops: ['#fffbeb', '#fde68a'],
    strokeDark: '#451a03',
    strokeMid: '#78350f',
    eyeIris: '#78350f',
    noseColor: '#1c1917',
    pawColor: '#fef3c7'
  },
  elephant: {
    icon: '🐘',
    name: 'Royal Elephant',
    sound: 'PAWOO!',
    winSound: 'PAWOOO! JACKPOT!',
    accentBorder: 'border-cyan-300',
    faceStops: ['#e2e8f0', '#94a3b8', '#475569'],
    bodyStops: ['#cbd5e1', '#64748b', '#334155'],
    legBackStops: ['#64748b', '#1e293b'],
    maneStops: ['#fde047', '#f59e0b', '#b45309'],
    creamStops: ['#f8fafc', '#cbd5e1'],
    strokeDark: '#1e293b',
    strokeMid: '#334155',
    eyeIris: '#0284c7',
    noseColor: '#64748b',
    pawColor: '#e2e8f0'
  },
  wolf: {
    icon: '🐺',
    name: 'Cyber Wolf',
    sound: 'AWOO!',
    winSound: 'AWOOOO! MOON WIN!',
    accentBorder: 'border-sky-300',
    faceStops: ['#f1f5f9', '#94a3b8', '#334155'],
    bodyStops: ['#e2e8f0', '#64748b', '#1e293b'],
    legBackStops: ['#475569', '#0f172a'],
    maneStops: ['#7dd3fc', '#0ea5e9', '#1e3a8a'],
    creamStops: ['#ffffff', '#e2e8f0'],
    strokeDark: '#0f172a',
    strokeMid: '#334155',
    eyeIris: '#0ea5e9',
    noseColor: '#0f172a',
    pawColor: '#f1f5f9'
  }
};

function charMeta(archetype, icon, name, sound, winSound, accentBorder, faceStops, bodyStops, maneStops, eyeIris, accentColor = '#fde047') {
  return {
    archetype,
    icon,
    name,
    sound,
    winSound,
    accentBorder,
    faceStops,
    bodyStops,
    legBackStops: [bodyStops[1], bodyStops[2]],
    maneStops,
    creamStops: ['#f8fafc', faceStops[0]],
    strokeDark: '#0f172a',
    strokeMid: bodyStops[2],
    eyeIris,
    noseColor: accentColor,
    pawColor: faceStops[0]
  };
}

export const EXTRA_CHARACTER_META = {
  // 6 Birds
  'bird-eagle': charMeta('bird', '🦅', 'Golden Eagle', 'SCREECH!', 'SOARING WIN!', 'border-amber-300', ['#fef3c7', '#d97706', '#78350f'], ['#b45309', '#78350f', '#451a03'], ['#fef08a', '#f59e0b', '#92400e'], '#fbbf24'),
  'bird-phoenix': charMeta('bird', '🔥', 'Crimson Phoenix', 'FLARE!', 'PHOENIX REBIRTH!', 'border-orange-300', ['#fed7aa', '#f97316', '#b91c1c'], ['#fb7185', '#dc2626', '#7f1d1d'], ['#fde047', '#f97316', '#dc2626'], '#fde047'),
  'bird-parrot': charMeta('bird', '🦜', 'Emerald Parrot', 'SQUAWK!', 'TROPICAL WIN!', 'border-emerald-300', ['#d1fae5', '#10b981', '#047857'], ['#34d399', '#059669', '#065f46'], ['#fde047', '#f43f5e', '#2563eb'], '#fbbf24'),
  'bird-owl': charMeta('bird', '🦉', 'Midnight Owl', 'HOOT!', 'WISE JACKPOT!', 'border-indigo-300', ['#e0e7ff', '#818cf8', '#4338ca'], ['#94a3b8', '#475569', '#1e293b'], ['#c084fc', '#6366f1', '#312e81'], '#facc15'),
  'bird-peacock': charMeta('bird', '🦚', 'Royal Peacock', 'CHIRP!', 'ROYAL PLUME!', 'border-teal-300', ['#ccfbf1', '#14b8a6', '#0f766e'], ['#2dd4bf', '#0284c7', '#1e3a8a'], ['#6ee7b7', '#06b6d4', '#4f46e5'], '#22d3ee'),
  'bird-falcon': charMeta('bird', '🪽', 'Frost Falcon', 'KREE!', 'SONIC DIVE!', 'border-sky-300', ['#f0f9ff', '#38bdf8', '#0369a1'], ['#bae6fd', '#0284c7', '#0c4a6e'], ['#e0f2fe', '#7dd3fc', '#1d4ed8'], '#38bdf8'),

  // 8 Mythic Gods
  'god-zeus': charMeta('god', '⚡', 'Thunder King', 'BOOM!', 'THUNDER WIN!', 'border-yellow-300', ['#fef9c3', '#fde047', '#ca8a04'], ['#f8fafc', '#cbd5e1', '#475569'], ['#fef08a', '#38bdf8', '#1d4ed8'], '#38bdf8'),
  'god-ra': charMeta('god', '☀️', 'Solar Ra', 'RADIANCE!', 'SOLAR JACKPOT!', 'border-amber-300', ['#fef3c7', '#fbbf24', '#b45309'], ['#fde047', '#d97706', '#78350f'], ['#fef08a', '#f59e0b', '#92400e'], '#fbbf24'),
  'god-poseidon': charMeta('god', '🔱', 'Ocean Lord', 'SPLASH!', 'TIDAL WIN!', 'border-cyan-300', ['#cffafe', '#22d3ee', '#0e7490'], ['#38bdf8', '#0284c7', '#0c4a6e'], ['#a5f3fc', '#06b6d4', '#164e63'], '#22d3ee'),
  'god-bajrang': charMeta('god', '☸️', 'Mighty Bajrang', 'JAI HO!', 'POWER BLESSING!', 'border-orange-300', ['#ffedd5', '#fb923c', '#c2410c'], ['#fdba74', '#ea580c', '#9a3412'], ['#fde047', '#f97316', '#7c2d12'], '#fb923c'),
  'god-lotus': charMeta('god', '🪷', 'Lotus Deity', 'CHIME!', 'DIVINE FORTUNE!', 'border-fuchsia-300', ['#e0e7ff', '#60a5fa', '#2563eb'], ['#fde047', '#eab308', '#a16207'], ['#f0abfc', '#c084fc', '#6b21a8'], '#f472b6'),
  'god-thor': charMeta('god', '🔨', 'Valhalla Thor', 'THUNDER!', 'VALHALLA WIN!', 'border-sky-300', ['#ffe4e6', '#fda4af', '#be123c'], ['#94a3b8', '#334155', '#0f172a'], ['#ef4444', '#60a5fa', '#1e3a8a'], '#38bdf8'),
  'god-anubis': charMeta('god', '🐺', 'Golden Anubis', 'HOWL!', 'PHARAOH VAULT!', 'border-amber-400', ['#334155', '#1e293b', '#020617'], ['#fde047', '#d97706', '#78350f'], ['#facc15', '#b45309', '#451a03'], '#facc15'),
  'god-agni': charMeta('god', '🔥', 'Blazing Agni', 'BLAZE!', 'INFERNO WIN!', 'border-rose-400', ['#fed7aa', '#fb923c', '#dc2626'], ['#f87171', '#b91c1c', '#450a0a'], ['#fde047', '#f97316', '#991b1b'], '#fde047'),

  // 8 Hero Legends (Marvel-style Archetypes)
  'hero-iron': charMeta('hero', '🛡️', 'Iron Reactor', 'BLAST!', 'REACTOR OVERDRIVE!', 'border-red-400', ['#fecaca', '#ef4444', '#991b1b'], ['#dc2626', '#991b1b', '#facc15'], ['#38bdf8', '#facc15', '#b91c1c'], '#38bdf8'),
  'hero-spider': charMeta('hero', '🕸️', 'Web Striker', 'THWIP!', 'WEB COMBO WIN!', 'border-rose-400', ['#fca5a5', '#dc2626', '#7f1d1d'], ['#ef4444', '#2563eb', '#1e3a8a'], ['#ffffff', '#e2e8f0', '#94a3b8'], '#ffffff'),
  'hero-panther': charMeta('hero', '🐾', 'Shadow Panther', 'CLAW!', 'VIBRANIUM WIN!', 'border-purple-400', ['#475569', '#1e293b', '#020617'], ['#334155', '#0f172a', '#581c87'], ['#c084fc', '#9333ea', '#3b0764'], '#c084fc'),
  'hero-gamma': charMeta('hero', '💚', 'Gamma Titan', 'SMASH!', 'TITAN SMASH WIN!', 'border-lime-400', ['#bef264', '#4ade80', '#15803d'], ['#22c55e', '#16a34a', '#14532d'], ['#a855f7', '#6b21a8', '#3b0764'], '#fef08a'),
  'hero-shield': charMeta('hero', '⭐', 'Shield Valor', 'CLANG!', 'VALOR STRIKE!', 'border-blue-400', ['#bfdbfe', '#3b82f6', '#1d4ed8'], ['#2563eb', '#1e40af', '#dc2626'], ['#f8fafc', '#ef4444', '#1d4ed8'], '#60a5fa'),
  'hero-mystic': charMeta('hero', '🌀', 'Portal Mystic', 'WARP!', 'MULTIVERSE WIN!', 'border-amber-400', ['#fed7aa', '#f59e0b', '#7c2d12'], ['#4f46e5', '#312e81', '#be123c'], ['#fbbf24', '#f43f5e', '#7e22ce'], '#fde047'),
  'hero-chaos': charMeta('hero', '🔮', 'Scarlet Nova', 'HEX!', 'CHAOS JACKPOT!', 'border-pink-400', ['#fecdd3', '#fb7185', '#be123c'], ['#e11d48', '#881337', '#4c0519'], ['#f43f5e', '#fb7185', '#881337'], '#fb7185'),
  'hero-cosmic': charMeta('hero', '🌟', 'Cosmic Captain', 'NOVA!', 'COSMIC BLAST!', 'border-yellow-300', ['#fef08a', '#eab308', '#1d4ed8'], ['#ef4444', '#1d4ed8', '#facc15'], ['#fde047', '#38bdf8', '#dc2626'], '#fef08a'),

  // 8 Mecha Transformers
  'mecha-prime': charMeta('mecha', '🤖', 'Cyber Prime', 'ROLL OUT!', 'AUTOBOT VICTORY!', 'border-blue-400', ['#cbd5e1', '#64748b', '#1e293b'], ['#ef4444', '#2563eb', '#0f172a'], ['#38bdf8', '#dc2626', '#1e3a8a'], '#38bdf8'),
  'mecha-bee': charMeta('mecha', '🐝', 'Volt Racer', 'BZZT!', 'TURBO TRANSFORM!', 'border-yellow-400', ['#fef08a', '#eab308', '#713f12'], ['#facc15', '#eab308', '#1c1917'], ['#38bdf8', '#fde047', '#0f172a'], '#38bdf8'),
  'mecha-mega': charMeta('mecha', '⚙️', 'Chrome Core', 'CRUSH!', 'FUSION CANNON WIN!', 'border-slate-300', ['#f1f5f9', '#94a3b8', '#334155'], ['#cbd5e1', '#64748b', '#1e293b'], ['#c084fc', '#ef4444', '#334155'], '#ef4444'),
  'mecha-dino': charMeta('mecha', '🦖', 'Rex Mecha', 'STOMP!', 'DINO TRANSFORM!', 'border-amber-400', ['#fde68a', '#94a3b8', '#475569'], ['#cbd5e1', '#f59e0b', '#334155'], ['#fbbf24', '#ef4444', '#1e293b'], '#ef4444'),
  'mecha-jet': charMeta('mecha', '✈️', 'Star Seeker', 'SONIC!', 'MACH 5 WIN!', 'border-cyan-400', ['#e0f2fe', '#94a3b8', '#334155'], ['#e2e8f0', '#dc2626', '#1e3a8a'], ['#38bdf8', '#ef4444', '#0f172a'], '#38bdf8'),
  'mecha-wave': charMeta('mecha', '🔊', 'Sonic Wave', 'PULSE!', 'SONIC WAVE WIN!', 'border-indigo-400', ['#c7d2fe', '#6366f1', '#1e1b4b'], ['#4f46e5', '#312e81', '#0f172a'], ['#22d3ee', '#818cf8', '#1e1b4b'], '#22d3ee'),
  'mecha-drift': charMeta('mecha', '⚔️', 'Shadow Drift', 'SLASH!', 'BLADE STRIKE WIN!', 'border-emerald-400', ['#e2e8f0', '#475569', '#0f172a'], ['#334155', '#0f172a', '#065f46'], ['#34d399', '#10b981', '#064e3b'], '#34d399'),
  'mecha-omega': charMeta('mecha', '🔋', 'Omega Core', 'CHARGE!', 'MATRIX OVERLOAD!', 'border-amber-300', ['#fef9c3', '#fbbf24', '#92400e'], ['#f59e0b', '#0ea5e9', '#1e293b'], ['#22d3ee', '#fbbf24', '#0f172a'], '#22d3ee')
};

export function getAnimalMeta(animal = 'lion') {
  return ANIMAL_META[animal] || EXTRA_CHARACTER_META[animal] || ANIMAL_META.lion;
}

/**
 * Shared <defs> and articulated 4-legged SVG body for all 5 arcade animals.
 * Keeps all WAAPI refs intact so walking, tail-wagging, blinking, and jaw animations
 * work uniformly without duplicating SVG markup.
 */
export function AnimalSvgBody({
  animal = 'lion',
  idPrefix = 'ani',
  refs,
  detailed = false
}) {
  const m = getAnimalMeta(animal);
  const {
    bodyRef,
    tailRef,
    backLeftLegRef,
    frontLeftLegRef,
    backRightLegRef,
    frontRightLegRef,
    headRef,
    maneRef,
    eyesRef,
    jawRef,
    trunkRef,
    waterSprayRef
  } = refs;

  const faceId = `${idPrefix}-face`;
  const bodyId = `${idPrefix}-body`;
  const legBackId = `${idPrefix}-legb`;
  const legFrontId = `${idPrefix}-legf`;
  const maneId = `${idPrefix}-mane`;
  const creamId = `${idPrefix}-cream`;

  return (
    <>
      <defs>
        <radialGradient id={faceId} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor={m.faceStops[0]} />
          <stop offset="55%" stopColor={m.faceStops[1]} />
          <stop offset="100%" stopColor={m.faceStops[2]} />
        </radialGradient>
        <linearGradient id={bodyId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={m.bodyStops[0]} />
          <stop offset="55%" stopColor={m.bodyStops[1]} />
          <stop offset="100%" stopColor={m.bodyStops[2]} />
        </linearGradient>
        <linearGradient id={legBackId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={m.legBackStops[0]} />
          <stop offset="100%" stopColor={m.legBackStops[1]} />
        </linearGradient>
        <linearGradient id={legFrontId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={m.bodyStops[0]} />
          <stop offset="60%" stopColor={m.bodyStops[1]} />
          <stop offset="100%" stopColor={m.bodyStops[2]} />
        </linearGradient>
        <radialGradient id={maneId} cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor={m.maneStops[0]} />
          <stop offset="50%" stopColor={m.maneStops[1]} />
          <stop offset="100%" stopColor={m.maneStops[2]} />
        </radialGradient>
        <linearGradient id={creamId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={m.creamStops[0]} />
          <stop offset="100%" stopColor={m.creamStops[1]} />
        </linearGradient>
      </defs>

      {m.archetype === 'bird' ? (
        <g ref={bodyRef} style={{ transformOrigin: '180px 185px' }}>
          {/* Wagging Tail Feathers */}
          <g ref={tailRef} style={{ transformOrigin: '238px 195px' }}>
            <path d="M 236 196 L 314 148 L 306 184 L 324 188 L 284 216 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 238 202 L 306 206 L 284 232 Z" fill={`url(#${bodyId})`} stroke={m.strokeDark} strokeWidth="2" strokeLinejoin="round" />
          </g>

          {/* Talons / Legs */}
          <g ref={backLeftLegRef} style={{ transformOrigin: '202px 232px' }}>
            <path d="M 196 226 L 200 278 L 182 284 M 200 278 L 204 288 M 200 278 L 216 284" fill="none" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g ref={backRightLegRef} style={{ transformOrigin: '164px 232px' }}>
            <path d="M 160 226 L 164 280 L 146 286 M 164 280 L 168 290 M 164 280 L 180 286" fill="none" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Far Flapping Wing */}
          <g ref={frontLeftLegRef} style={{ transformOrigin: '162px 158px' }}>
            <path d="M 160 156 C 192 98, 266 96, 286 144 C 248 164, 200 172, 160 174 Z" fill={`url(#${legBackId})`} stroke={m.strokeDark} strokeWidth="2.4" />
          </g>

          {/* Plump Feathered Bird Torso */}
          <ellipse cx="184" cy="186" rx="64" ry="54" fill={`url(#${bodyId})`} stroke={m.strokeDark} strokeWidth="2.6" />
          <ellipse cx="164" cy="196" rx="38" ry="38" fill={`url(#${creamId})`} opacity="0.88" />

          {/* Near Flapping Wing */}
          <g ref={frontRightLegRef} style={{ transformOrigin: '188px 168px' }}>
            <path d="M 184 162 C 228 118, 294 128, 304 176 C 266 196, 214 202, 180 192 Z" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.4" />
            <path d="M 214 156 Q 252 152 282 170" fill="none" stroke={`url(#${maneId})`} strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* Bird Head, Crown Crest & Animated Beak */}
          <g ref={headRef} style={{ transformOrigin: '146px 134px' }}>
            <g ref={maneRef} style={{ transformOrigin: '148px 72px' }}>
              <path d="M 134 62 Q 144 20 176 28 Q 160 48 164 62 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
              <path d="M 152 64 Q 178 30 202 48 Q 176 62 168 72 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
            </g>
            <circle cx="148" cy="108" r="46" fill={`url(#${faceId})`} stroke={m.strokeDark} strokeWidth="2.4" />
            <g ref={eyesRef} style={{ transformOrigin: '146px 96px' }}>
              <circle cx="128" cy="96" r="11" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.6" />
              <circle cx="127" cy="96" r="6" fill={m.eyeIris} />
              <circle cx="127" cy="96" r="3.2" fill="#0f172a" />
              <circle cx="125" cy="93" r="2.2" fill="#ffffff" />
              <circle cx="164" cy="96" r="11" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.6" />
              <circle cx="163" cy="96" r="6" fill={m.eyeIris} />
              <circle cx="163" cy="96" r="3.2" fill="#0f172a" />
              <circle cx="161" cy="93" r="2.2" fill="#ffffff" />
            </g>
            {/* Upper Beak */}
            <path d="M 108 106 Q 74 114 82 126 L 126 122 Z" fill="#facc15" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
            {/* Lower Animated Beak */}
            <g ref={jawRef} style={{ transformOrigin: '122px 122px' }}>
              <path d="M 92 124 L 126 122 L 116 138 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      ) : (m.archetype === 'god' || m.archetype === 'hero' || m.archetype === 'mecha') ? (
        <g ref={bodyRef} style={{ transformOrigin: '180px 185px' }}>
          {/* Flowing Cape / Jet Wings (animated via tailRef) */}
          <g ref={tailRef} style={{ transformOrigin: '180px 144px' }}>
            {m.archetype === 'mecha' ? (
              <>
                <polygon points="150,150 56,92 84,186 150,178" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
                <polygon points="210,150 304,92 276,186 210,178" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
              </>
            ) : (
              <path d="M 136 142 L 88 264 Q 180 248 272 264 L 224 142 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.4" strokeLinejoin="round" opacity="0.92" />
            )}
          </g>

          {/* Back / Stepping Legs */}
          <g ref={backLeftLegRef} style={{ transformOrigin: '154px 218px' }}>
            <rect x="138" y="216" width="28" height="66" rx="10" fill={`url(#${legBackId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <ellipse cx="150" cy="284" rx="18" ry="9" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          <g ref={backRightLegRef} style={{ transformOrigin: '206px 218px' }}>
            <rect x="194" y="216" width="28" height="66" rx="10" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <ellipse cx="208" cy="284" rx="18" ry="9" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>

          {/* Heroic / Armored Torso + Chest Core */}
          <path
            d={m.archetype === 'mecha'
              ? 'M 122 140 L 238 140 L 222 224 L 138 224 Z'
              : 'M 126 142 C 154 134, 206 134, 234 142 L 218 224 Q 180 232 142 224 Z'}
            fill={`url(#${bodyId})`}
            stroke={m.strokeDark}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Glowing Reactor / Chakra / Emblem Core */}
          <circle cx="180" cy="176" r="16" fill={`url(#${creamId})`} stroke={m.strokeDark} strokeWidth="2" />
          <circle cx="180" cy="176" r="9" fill={m.eyeIris} />
          <circle cx="180" cy="176" r="4" fill="#ffffff" />

          {/* Articulated Arms / Power Gauntlets */}
          <g ref={frontLeftLegRef} style={{ transformOrigin: '126px 150px' }}>
            <rect x="96" y="146" width="28" height="68" rx="12" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <circle cx="110" cy="216" r="13" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          <g ref={frontRightLegRef} style={{ transformOrigin: '234px 150px' }}>
            <rect x="236" y="146" width="28" height="68" rx="12" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <circle cx="250" cy="216" r="13" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>

          {/* Head, Divine Halo / Cyber Helmet / Superhero Cowl & Animated Mouth/Visor */}
          <g ref={headRef} style={{ transformOrigin: '180px 104px' }}>
            <g ref={maneRef} style={{ transformOrigin: '180px 88px' }}>
              {m.archetype === 'god' && (
                <>
                  <circle cx="180" cy="88" r="56" fill="none" stroke="#fde047" strokeWidth="5" strokeDasharray="10 6" opacity="0.88" />
                  <path d="M 148 56 L 156 22 L 172 44 L 180 16 L 188 44 L 204 22 L 212 56 Z" fill="#facc15" stroke="#92400e" strokeWidth="2" />
                </>
              )}
              {m.archetype === 'mecha' && (
                <>
                  <polygon points="136,78 122,28 156,56" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.2" />
                  <polygon points="224,78 238,28 204,56" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.2" />
                  <rect x="168" y="32" width="24" height="24" rx="4" fill="#fde047" stroke={m.strokeDark} strokeWidth="2" />
                </>
              )}
              {m.archetype === 'hero' && (
                <path d="M 134 94 C 132 46, 228 46, 226 94 L 218 52 L 180 42 L 142 52 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.2" />
              )}
            </g>

            {/* Face / Helmet */}
            {m.archetype === 'mecha' ? (
              <polygon points="140,62 220,62 226,112 206,136 154,136 134,112" fill={`url(#${faceId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
            ) : (
              <rect x="138" y="54" width="84" height="82" rx="34" fill={`url(#${faceId})`} stroke={m.strokeDark} strokeWidth="2.4" />
            )}

            {/* Glowing Eyes / Cyber Optic Visor */}
            <g ref={eyesRef} style={{ transformOrigin: '180px 92px' }}>
              {m.archetype === 'mecha' ? (
                <>
                  <polygon points="148,84 176,90 172,102 150,98" fill={m.eyeIris} stroke="#ffffff" strokeWidth="1.5" />
                  <polygon points="212,84 184,90 188,102 210,98" fill={m.eyeIris} stroke="#ffffff" strokeWidth="1.5" />
                </>
              ) : (
                <>
                  <ellipse cx="160" cy="92" rx="11" ry="12" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.5" />
                  <circle cx="160" cy="93" r="6" fill={m.eyeIris} />
                  <circle cx="158" cy="89" r="2.2" fill="#ffffff" />
                  <ellipse cx="200" cy="92" rx="11" ry="12" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.5" />
                  <circle cx="200" cy="93" r="6" fill={m.eyeIris} />
                  <circle cx="198" cy="89" r="2.2" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Animated Battle Call Jaw / Faceplate */}
            <g ref={jawRef} style={{ transformOrigin: '180px 118px' }}>
              {m.archetype === 'mecha' ? (
                <polygon points="158,112 202,112 194,132 166,132" fill={`url(#${creamId})`} stroke={m.strokeDark} strokeWidth="2" />
              ) : (
                <path d="M 160 116 Q 180 134 200 116 Z" fill="#ffffff" stroke={m.strokeDark} strokeWidth="2" />
              )}
            </g>
          </g>
        </g>
      ) : (
      <g ref={bodyRef} style={{ transformOrigin: '185px 200px' }}>
        {/* Wagging Tail — species specific */}
        <g ref={tailRef} style={{ transformOrigin: '248px 186px' }}>
          {animal === 'wolf' ? (
            <>
              <path
                d="M 244 186 C 280 162, 314 148, 326 112 C 304 108, 272 132, 246 168 Z"
                fill={`url(#${bodyId})`}
                stroke={m.strokeDark}
                strokeWidth="2.5"
              />
              <path d="M 294 128 C 308 120, 320 116, 326 112 C 314 140, 298 152, 286 154 Z" fill="#f8fafc" />
            </>
          ) : animal === 'dog' ? (
            <path
              d="M 246 184 Q 294 166 306 122 Q 312 104 294 108 Q 282 142 246 172 Z"
              fill={`url(#${bodyId})`}
              stroke={m.strokeMid}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ) : animal === 'cat' ? (
            <path
              d="M 246 186 Q 302 184 308 134 Q 312 104 288 102 Q 272 102 276 118"
              fill="none"
              stroke={m.bodyStops[1]}
              strokeWidth="12"
              strokeLinecap="round"
            />
          ) : (
            <>
              <path
                d="M 246 186 Q 302 188 312 138 Q 317 112 296 102"
                fill="none"
                stroke={animal === 'elephant' ? m.bodyStops[2] : '#f59e0b'}
                strokeWidth={animal === 'elephant' ? '8' : '12'}
                strokeLinecap="round"
              />
              <path
                d="M 294 105 C 274 92, 280 70, 302 72 C 314 80, 314 98, 294 105 Z"
                fill={`url(#${maneId})`}
                stroke={m.strokeDark}
                strokeWidth="2"
              />
            </>
          )}
        </g>

        {/* Back-Left Leg */}
        <g ref={backLeftLegRef} style={{ transformOrigin: '234px 195px' }}>
          <path
            d="M 222 192 C 242 190, 255 215, 246 244 L 244 274 C 244 282, 218 282, 218 274 L 222 238 C 216 222, 212 204, 222 192 Z"
            fill={`url(#${legBackId})`}
            stroke={m.strokeDark}
            strokeWidth="2"
          />
          <ellipse cx="228" cy="276" rx="18" ry="10" fill={m.pawColor} stroke={m.strokeMid} strokeWidth="2" />
        </g>

        {/* Front-Left Leg */}
        <g ref={frontLeftLegRef} style={{ transformOrigin: '154px 192px' }}>
          <path
            d="M 144 188 L 166 190 L 162 272 C 162 280, 138 280, 138 272 Z"
            fill={`url(#${legBackId})`}
            stroke={m.strokeDark}
            strokeWidth="2"
          />
          <ellipse cx="148" cy="275" rx="19" ry="10" fill={m.pawColor} stroke={m.strokeMid} strokeWidth="2" />
        </g>

        {/* Torso */}
        <path
          d="M 126 164 C 150 148, 225 148, 250 174 C 266 192, 258 224, 232 228 C 194 234, 148 232, 126 214 C 110 198, 110 176, 126 164 Z"
          fill={`url(#${bodyId})`}
          stroke={m.strokeMid}
          strokeWidth="2.5"
        />
        <path
          d="M 132 204 C 158 218, 206 218, 234 206 C 224 226, 162 230, 132 204 Z"
          fill={`url(#${creamId})`}
          opacity="0.92"
        />
        <path
          d="M 110 172 C 102 198, 124 226, 150 220 C 166 206, 164 178, 144 164 Z"
          fill={`url(#${creamId})`}
          stroke={m.strokeMid}
          strokeWidth="1.5"
        />

        {/* Cute collar for Cat / Dog / Elephant royal blanket accent */}
        {(animal === 'cat' || animal === 'dog') && (
          <g>
            <path d="M 112 162 Q 134 178 158 164" fill="none" stroke={`url(#${maneId})`} strokeWidth="8" strokeLinecap="round" />
            <circle cx="132" cy="176" r="8" fill="#facc15" stroke="#92400e" strokeWidth="1.8" />
          </g>
        )}
        {animal === 'elephant' && (
          <path
            d="M 156 154 C 184 148, 218 154, 236 172 L 222 198 C 194 196, 172 192, 154 178 Z"
            fill="#0f766e"
            stroke="#fbbf24"
            strokeWidth="2.5"
          />
        )}

        {/* Back-Right Leg */}
        <g ref={backRightLegRef} style={{ transformOrigin: '212px 202px' }}>
          <path
            d="M 196 198 C 220 194, 234 218, 224 248 L 222 280 C 222 288, 194 288, 194 280 L 198 242 C 190 224, 186 208, 196 198 Z"
            fill={`url(#${legFrontId})`}
            stroke={m.strokeMid}
            strokeWidth="2.2"
          />
          <ellipse cx="204" cy="283" rx="20" ry="11" fill={`url(#${creamId})`} stroke={m.strokeMid} strokeWidth="2" />
        </g>

        {/* Front-Right Leg */}
        <g ref={frontRightLegRef} style={{ transformOrigin: '124px 194px' }}>
          <path
            d="M 112 188 L 138 190 L 132 280 C 132 288, 104 288, 104 280 Z"
            fill={`url(#${legFrontId})`}
            stroke={m.strokeMid}
            strokeWidth="2.2"
          />
          <ellipse cx="114" cy="284" rx="21" ry="11.5" fill={`url(#${creamId})`} stroke={m.strokeMid} strokeWidth="2" />
        </g>

        {/* Head, Mane/Crown/Collar, Ears & Animated Jaw */}
        <g ref={headRef} style={{ transformOrigin: '132px 140px' }}>
          {/* Mane / Fur Ruff / Royal Crown */}
          <g ref={maneRef} style={{ transformOrigin: '132px 114px' }}>
            {animal === 'lion' && (
              <>
                <path
                  d="M 64 128 C 44 106, 52 72, 78 62 C 74 36, 106 20, 128 34 C 138 12, 174 16, 178 44 C 204 42, 222 72, 206 98 C 226 122, 212 158, 184 164 C 168 188, 134 196, 114 182 C 92 192, 62 170, 64 128 Z"
                  fill={`url(#${maneId})`}
                  stroke={m.strokeDark}
                  strokeWidth="2.5"
                />
                <path
                  d="M 102 44 C 118 14, 152 8, 168 28 C 154 32, 146 42, 150 52 C 134 42, 116 44, 102 44 Z"
                  fill="#fb923c"
                  opacity="0.7"
                />
              </>
            )}
            {animal === 'wolf' && (
              <path
                d="M 74 134 L 58 108 L 76 92 L 66 70 L 100 54 L 132 40 L 166 54 L 200 70 L 188 94 L 208 112 L 188 138 L 166 168 L 132 176 L 98 168 Z"
                fill={`url(#${maneId})`}
                stroke={m.strokeDark}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            )}
            {animal === 'elephant' && (
              <g>
                {/* Royal Crown */}
                <path
                  d="M 104 58 L 108 28 L 122 44 L 132 20 L 142 44 L 156 28 L 160 58 Z"
                  fill={`url(#${maneId})`}
                  stroke="#92400e"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <circle cx="132" cy="46" r="4.5" fill="#10b981" />
              </g>
            )}
          </g>

          {/* Species-Specific Ears */}
          {animal === 'lion' && (
            <>
              <circle cx="80" cy="68" r="17" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
              <circle cx="80" cy="69" r="9.5" fill="#fde68a" />
              <circle cx="184" cy="68" r="17" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
              <circle cx="184" cy="69" r="9.5" fill="#fde68a" />
            </>
          )}
          {(animal === 'cat' || animal === 'wolf') && (
            <>
              <polygon
                points="80,82 70,32 114,58"
                fill={`url(#${faceId})`}
                stroke={m.strokeMid}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <polygon
                points="84,74 78,44 106,60"
                fill={animal === 'cat' ? '#fda4af' : '#38bdf8'}
              />
              <polygon
                points="184,82 194,32 150,58"
                fill={`url(#${faceId})`}
                stroke={m.strokeMid}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <polygon
                points="180,74 186,44 158,60"
                fill={animal === 'cat' ? '#fda4af' : '#38bdf8'}
              />
            </>
          )}
          {animal === 'dog' && (
            <>
              {/* Floppy Golden Pup Ears */}
              <path
                d="M 86 68 C 56 66, 50 118, 72 132 C 84 128, 90 100, 90 80 Z"
                fill="#b45309"
                stroke="#451a03"
                strokeWidth="2.2"
              />
              <path
                d="M 178 68 C 208 66, 214 118, 192 132 C 180 128, 174 100, 174 80 Z"
                fill="#b45309"
                stroke="#451a03"
                strokeWidth="2.2"
              />
            </>
          )}
          {animal === 'elephant' && (
            <>
              {/* Big Royal Fanning Elephant Ears */}
              <path
                d="M 94 74 C 44 50, 34 126, 66 154 C 86 158, 96 130, 96 102 Z"
                fill={`url(#${bodyId})`}
                stroke={m.strokeDark}
                strokeWidth="2.4"
              />
              <path
                d="M 88 84 C 58 68, 52 120, 72 138"
                fill="#fda4af"
                opacity="0.55"
              />
              <path
                d="M 170 74 C 220 50, 230 126, 198 154 C 178 158, 168 130, 168 102 Z"
                fill={`url(#${bodyId})`}
                stroke={m.strokeDark}
                strokeWidth="2.4"
              />
              <path
                d="M 176 84 C 206 68, 212 120, 192 138"
                fill="#fda4af"
                opacity="0.55"
              />
            </>
          )}

          {/* Sculpted Head Dome */}
          <path
            d="M 84 108 C 80 72, 108 54, 132 54 C 158 54, 184 72, 180 108 C 178 134, 160 156, 132 156 C 104 156, 86 134, 84 108 Z"
            fill={`url(#${faceId})`}
            stroke={m.strokeMid}
            strokeWidth="2"
          />

          {/* Cat forehead lucky stripes / Wolf cyber markings */}
          {animal === 'cat' && (
            <path d="M 132 58 V 70 M 120 62 L 123 71 M 144 62 L 141 71" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
          )}
          {animal === 'wolf' && (
            <path d="M 132 56 L 126 74 L 132 70 L 138 74 Z" fill="#38bdf8" />
          )}

          {/* Friendly Eyebrows */}
          <path d="M 98 80 Q 108 72 119 79" fill="none" stroke={m.strokeDark} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 145 79 Q 156 72 166 80" fill="none" stroke={m.strokeDark} strokeWidth="4.5" strokeLinecap="round" />

          {/* Expressive Eyes with natural WAAPI blink */}
          <g ref={eyesRef} style={{ transformOrigin: '132px 94px' }}>
            <ellipse cx="109" cy="94" rx="12" ry="13.5" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.5" />
            <circle cx="110" cy="95" r="7.5" fill={m.eyeIris} />
            <circle cx="110" cy="95" r="4.2" fill="#1c1917" />
            <circle cx="107" cy="91" r="2.8" fill="#ffffff" />

            <ellipse cx="155" cy="94" rx="12" ry="13.5" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.5" />
            <circle cx="154" cy="95" r="7.5" fill={m.eyeIris} />
            <circle cx="154" cy="95" r="4.2" fill="#1c1917" />
            <circle cx="151" cy="91" r="2.8" fill="#ffffff" />
          </g>

          {/* Mouth Interior */}
          <path d="M 106 126 Q 132 122 158 126 L 154 152 Q 132 162 110 152 Z" fill="#450a0a" />
          <polygon points="113,126 117,136 121,126" fill="#ffffff" />
          <polygon points="143,126 147,136 151,126" fill="#ffffff" />

          {/* Animated Jaw (or Elephant Ivory Tusks) */}
          <g ref={jawRef} style={{ transformOrigin: '132px 132px' }}>
            {animal === 'elephant' ? (
              <>
                <path
                  d="M 110 132 Q 132 146 154 132 Q 150 152 132 154 Q 114 152 110 132 Z"
                  fill={`url(#${faceId})`}
                  stroke={m.strokeDark}
                  strokeWidth="1.8"
                />
                <ellipse cx="132" cy="136" rx="12" ry="7" fill="#fb7185" />
                {/* Cute Ivory Tusks */}
                <path d="M 106 126 Q 94 146 108 156 Q 114 142 114 128 Z" fill="#fefce8" stroke="#cbd5e1" strokeWidth="1.5" />
                <path d="M 158 126 Q 170 146 156 156 Q 150 142 150 128 Z" fill="#fefce8" stroke="#cbd5e1" strokeWidth="1.5" />
              </>
            ) : (
              <>
                <path
                  d="M 110 132 Q 132 148 154 132 Q 150 156 132 158 Q 114 156 110 132 Z"
                  fill={`url(#${creamId})`}
                  stroke={m.strokeMid}
                  strokeWidth="1.8"
                />
                <ellipse cx="132" cy="136" rx="14" ry="8" fill="#fb7185" />
                {detailed && (
                  <path d="M 132 131 L 132 140" stroke="#e11d48" strokeWidth="1.5" strokeLinecap="round" />
                )}
                <polygon points="117,134 120,127 123,134" fill="#ffffff" />
                <polygon points="141,134 144,127 147,134" fill="#ffffff" />
              </>
            )}
          </g>

          {/* Elephant Articulated Raising Trunk + Outward Water Spray Fountain */}
          {animal === 'elephant' && (
            <>
              <g ref={trunkRef} style={{ transformOrigin: '128px 114px' }}>
                <path
                  d="M 121 108 Q 116 134 106 150 Q 98 156 112 158 Q 130 146 140 110 Z"
                  fill={`url(#${faceId})`}
                  stroke={m.strokeDark}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                {/* Trunk Crease Rings */}
                <path d="M 119 124 Q 127 126 134 122" fill="none" stroke={m.strokeDark} strokeWidth="1.4" opacity="0.55" />
                <path d="M 114 136 Q 122 138 128 134" fill="none" stroke={m.strokeDark} strokeWidth="1.4" opacity="0.55" />
                <ellipse cx="105" cy="152" rx="6" ry="4.5" fill="#fda4af" stroke={m.strokeDark} strokeWidth="1.2" />
              </g>

              {/* Water Spray Streams & Droplets Pouring Outside the Raised Trunk */}
              <g ref={waterSprayRef} style={{ transformOrigin: '96px 76px', opacity: 0 }}>
                <path
                  d="M 96 76 Q 74 22 44 48 Q 30 62 24 88"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.92"
                />
                <path
                  d="M 96 76 Q 86 14 62 26 Q 48 34 40 58"
                  fill="none"
                  stroke="#bae6fd"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                <path
                  d="M 96 76 Q 64 36 32 76 Q 22 92 20 112"
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <circle cx="36" cy="40" r="5" fill="#7dd3fc" />
                <circle cx="58" cy="20" r="4.5" fill="#e0f2fe" />
                <circle cx="22" cy="70" r="5.5" fill="#38bdf8" />
                <circle cx="16" cy="96" r="4" fill="#bae6fd" />
                <circle cx="48" cy="64" r="3.8" fill="#ffffff" opacity="0.9" />
                <path d="M 74 20 L 70 10 M 52 28 L 44 18 M 32 52 L 22 46" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </>
          )}

          {/* Muzzle Pads + Nose (hidden/adjusted cleanly on elephant) */}
          {animal !== 'elephant' && (
            <>
              <ellipse cx="117" cy="122" rx="16" ry="11" fill={`url(#${creamId})`} />
              <ellipse cx="147" cy="122" rx="16" ry="11" fill={`url(#${creamId})`} />
              <path
                d="M 120 109 Q 132 105 144 109 Q 142 120 132 122 Q 122 120 120 109 Z"
                fill={m.noseColor}
                stroke={m.strokeDark}
                strokeWidth="1.5"
              />
              {detailed && (
                <>
                  <path d="M 104 120 L 76 116 M 104 125 L 78 128" stroke="#fef3c7" strokeWidth="1.4" opacity="0.8" />
                  <path d="M 160 120 L 188 116 M 160 125 L 186 128" stroke="#fef3c7" strokeWidth="1.4" opacity="0.8" />
                </>
              )}
            </>
          )}
        </g>
      </g>
      )}
    </>
  );
}

/**
 * Compact reusable 3D-shaded SVG portrait for lobby card showcase backgrounds.
 */
export function CharacterPortraitSvg({ animal = 'lion', idPrefix = 'portrait', className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 360 320" className={className} aria-hidden="true">
      <AnimalSvgBody
        animal={animal}
        idPrefix={idPrefix}
        detailed={true}
        refs={{}}
      />
    </svg>
  );
}
