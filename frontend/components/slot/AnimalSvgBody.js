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

  // 3 Iconic Mecha Transformers + 5 Cartoon Stars
  'mecha-prime': charMeta('mecha', '🤖', 'Cyber Prime', 'ROLL OUT!', 'AUTOBOT VICTORY!', 'border-blue-400', ['#cbd5e1', '#64748b', '#1e293b'], ['#ef4444', '#2563eb', '#0f172a'], ['#38bdf8', '#dc2626', '#1e3a8a'], '#38bdf8'),
  'mecha-bee': charMeta('mecha', '🐝', 'Volt Racer', 'BZZT!', 'TURBO TRANSFORM!', 'border-yellow-400', ['#fef08a', '#eab308', '#713f12'], ['#facc15', '#eab308', '#1c1917'], ['#38bdf8', '#fde047', '#0f172a'], '#38bdf8'),
  'mecha-dino': charMeta('mecha', '🦖', 'Rex Mecha', 'STOMP!', 'DINO TRANSFORM!', 'border-amber-400', ['#fde68a', '#94a3b8', '#475569'], ['#cbd5e1', '#f59e0b', '#334155'], ['#fbbf24', '#ef4444', '#1e293b'], '#ef4444'),
  'cartoon-ben10': charMeta('cartoon', '⌚', 'Alien Omnitrix', 'HERO TIME!', 'OMNITRIX SURGE!', 'border-lime-400', ['#fde2c4', '#f3c195', '#b77b52'], ['#16a34a', '#15803d', '#09090b'], ['#4ade80', '#22c55e', '#14532d'], '#22c55e'),
  'cartoon-bheem': charMeta('cartoon', '🟠', 'Chhota Bheem', 'SHAKTI!', 'DHOLAKPUR JACKPOT!', 'border-orange-400', ['#f3b78b', '#d98c5f', '#9c522c'], ['#f3b78b', '#ea580c', '#9a3412'], ['#fbbf24', '#f97316', '#7c2d12'], '#1e293b'),
  'cartoon-robo': charMeta('cartoon', '🔔', 'Pocket Bot', 'GADGET!', 'FUTURE GADGET WIN!', 'border-sky-300', ['#38bdf8', '#0ea5e9', '#0369a1'], ['#38bdf8', '#0284c7', '#075985'], ['#fde047', '#ef4444', '#b91c1c'], '#0f172a'),
  'cartoon-pika': charMeta('cartoon', '⚡', 'Spark Pika', 'PIKAAA!', 'THUNDERBOLT WIN!', 'border-yellow-300', ['#fef08a', '#facc15', '#ca8a04'], ['#facc15', '#eab308', '#a16207'], ['#fde047', '#ef4444', '#92400e'], '#0f172a'),
  'cartoon-motu': charMeta('cartoon', '🥟', 'Motu Samosa', 'SAMOSA!', 'FURFURI MEGA WIN!', 'border-amber-400', ['#f3b78b', '#e09d70', '#a35d35'], ['#ef4444', '#dc2626', '#7f1d1d'], ['#fde047', '#f59e0b', '#92400e'], '#0f172a')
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

          {/* Species-Specific Tail Train (Peacock Royal Fan / Phoenix Flame Plumes) */}
          {animal === 'bird-peacock' && (
            <g opacity="0.95">
              {[-40, -20, 0, 20, 40].map((deg, idx) => (
                <g key={deg} transform={`rotate(${deg} 195 190)`}>
                  <ellipse cx="264" cy="145" rx="22" ry="12" fill="#0d9488" stroke="#fde047" strokeWidth="1.5" />
                  <circle cx="270" cy="145" r="6" fill="#1d4ed8" stroke="#6ee7b7" strokeWidth="1.5" />
                  <circle cx="271" cy="145" r="2.5" fill="#0f172a" key={idx} />
                </g>
              ))}
            </g>
          )}
          {animal === 'bird-phoenix' && (
            <g opacity="0.92">
              <path d="M 232 194 C 280 184, 316 142, 336 108 C 318 156, 294 204, 240 218 Z" fill="#f97316" stroke="#fde047" strokeWidth="2" />
              <path d="M 238 206 C 288 214, 326 188, 344 162 C 322 204, 286 232, 232 224 Z" fill="#ef4444" stroke="#fed7aa" strokeWidth="1.8" />
            </g>
          )}

          {/* Near Flapping Wing */}
          <g ref={frontRightLegRef} style={{ transformOrigin: '188px 168px' }}>
            <path
              d={animal === 'bird-falcon'
                ? 'M 184 162 L 310 124 L 284 176 L 180 192 Z'
                : 'M 184 162 C 228 118, 294 128, 304 176 C 266 196, 214 202, 180 192 Z'}
              fill={`url(#${legFrontId})`}
              stroke={m.strokeDark}
              strokeWidth="2.4"
            />
            <path d="M 214 156 Q 252 152 282 170" fill="none" stroke={`url(#${maneId})`} strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* Distinct Bird Head, Crest/Ears, Eyes & Beak per Species */}
          <g ref={headRef} style={{ transformOrigin: '146px 134px' }}>
            <g ref={maneRef} style={{ transformOrigin: '148px 72px' }}>
              {animal === 'bird-peacock' ? (
                <>
                  <line x1="142" y1="66" x2="132" y2="26" stroke="#fbbf24" strokeWidth="2.5" />
                  <line x1="152" y1="62" x2="152" y2="20" stroke="#fbbf24" strokeWidth="2.5" />
                  <line x1="162" y1="66" x2="174" y2="28" stroke="#fbbf24" strokeWidth="2.5" />
                  <circle cx="132" cy="26" r="5" fill="#22d3ee" stroke="#fef08a" strokeWidth="1.5" />
                  <circle cx="152" cy="20" r="5.5" fill="#fde047" stroke="#0d9488" strokeWidth="1.5" />
                  <circle cx="174" cy="28" r="5" fill="#22d3ee" stroke="#fef08a" strokeWidth="1.5" />
                </>
              ) : animal === 'bird-owl' ? (
                <>
                  {/* Pointed Owl Ear Tufts */}
                  <polygon points="116,74 100,34 134,58" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
                  <polygon points="180,74 196,34 162,58" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
                </>
              ) : animal === 'bird-phoenix' ? (
                <>
                  {/* Blazing Triple Fire Crown */}
                  <path d="M 134 66 Q 124 22 152 16 Q 148 44 154 62 Z" fill="#fde047" stroke="#ea580c" strokeWidth="2" />
                  <path d="M 150 64 Q 168 18 198 30 Q 174 52 166 68 Z" fill="#f97316" stroke="#991b1b" strokeWidth="2" />
                </>
              ) : animal === 'bird-eagle' ? (
                /* Bold White Bald Eagle Crown Cap */
                <path d="M 102 104 C 106 54, 192 54, 194 104 L 180 120 L 148 110 L 116 122 Z" fill="#f8fafc" stroke="#92400e" strokeWidth="2" />
              ) : (
                <>
                  <path d="M 134 62 Q 144 20 176 28 Q 160 48 164 62 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
                  <path d="M 152 64 Q 178 30 202 48 Q 176 62 168 72 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
                </>
              )}
            </g>

            <circle
              cx="148"
              cy="108"
              r="46"
              fill={animal === 'bird-eagle' ? '#f8fafc' : `url(#${faceId})`}
              stroke={m.strokeDark}
              strokeWidth="2.4"
            />

            {/* Owl Face Disc Rings */}
            {animal === 'bird-owl' && (
              <>
                <circle cx="128" cy="100" r="20" fill="#fef3c7" stroke="#6366f1" strokeWidth="2" />
                <circle cx="166" cy="100" r="20" fill="#fef3c7" stroke="#6366f1" strokeWidth="2" />
              </>
            )}

            <g ref={eyesRef} style={{ transformOrigin: '146px 96px' }}>
              <circle cx="128" cy="96" r={animal === 'bird-owl' ? '13' : '11'} fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.6" />
              <circle cx="127" cy="96" r="6.5" fill={m.eyeIris} />
              <circle cx="127" cy="96" r="3.4" fill="#0f172a" />
              <circle cx="125" cy="93" r="2.2" fill="#ffffff" />
              <circle cx="164" cy="96" r={animal === 'bird-owl' ? '13' : '11'} fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.6" />
              <circle cx="163" cy="96" r="6.5" fill={m.eyeIris} />
              <circle cx="163" cy="96" r="3.4" fill="#0f172a" />
              <circle cx="161" cy="93" r="2.2" fill="#ffffff" />
            </g>

            {/* Eagle Fierce Brow */}
            {(animal === 'bird-eagle' || animal === 'bird-falcon') && (
              <path d="M 112 84 L 142 92 M 184 84 L 154 92" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
            )}

            {/* Species-Specific Beak */}
            {animal === 'bird-owl' ? (
              <polygon points="140,108 156,108 148,128" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
            ) : animal === 'bird-parrot' ? (
              <path d="M 118 102 C 80 102, 74 126, 86 138 C 94 124, 108 124, 128 122 Z" fill="#facc15" stroke="#78350f" strokeWidth="2" />
            ) : (
              <path d="M 108 106 Q 74 114 80 130 L 126 122 Z" fill="#facc15" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
            )}
            <g ref={jawRef} style={{ transformOrigin: '122px 122px' }}>
              <path d={animal === 'bird-owl' ? 'M 142 120 L 154 120 L 148 134 Z' : 'M 92 124 L 126 122 L 116 138 Z'} fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      ) : animal === 'mecha-dino' ? (
        /* Dedicated Mechanical T-Rex Dinosaur Anatomy for Rex Mecha Grimlock */
        <g ref={bodyRef} style={{ transformOrigin: '185px 190px' }}>
          {/* Steel Dinobot Tail */}
          <g ref={tailRef} style={{ transformOrigin: '220px 195px' }}>
            <polygon points="214,180 326,144 334,174 226,216" fill={`url(#${bodyId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="256,162 272,138 286,154" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
            <polygon points="292,150 308,128 318,144" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          {/* Heavy Dino Legs */}
          <g ref={backLeftLegRef} style={{ transformOrigin: '164px 218px' }}>
            <rect x="148" y="216" width="32" height="66" rx="8" fill={`url(#${legBackId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <polygon points="134,284 184,284 176,272 142,272" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          <g ref={backRightLegRef} style={{ transformOrigin: '206px 218px' }}>
            <rect x="190" y="216" width="32" height="66" rx="8" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <polygon points="178,284 228,284 220,272 186,272" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          {/* Armored T-Rex Torso + Gold Ribcage Plates */}
          <path d="M 116 146 L 236 164 L 222 224 L 138 224 Z" fill={`url(#${bodyId})`} stroke={m.strokeDark} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="154,162 204,170 198,208 148,202" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
          {/* Tiny Steel Foreclaw Arms */}
          <g ref={frontLeftLegRef} style={{ transformOrigin: '122px 170px' }}>
            <path d="M 118 168 L 88 188 L 96 200 L 124 186 Z" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          <g ref={frontRightLegRef} style={{ transformOrigin: '138px 180px' }}>
            <path d="M 134 178 L 106 202 L 116 212 L 142 194 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
          </g>
          {/* Mechanical T-Rex Head & Serrated Metal Jaws */}
          <g ref={headRef} style={{ transformOrigin: '146px 130px' }}>
            <g ref={maneRef} style={{ transformOrigin: '150px 76px' }}>
              <polygon points="152,66 176,34 196,68" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
              <polygon points="184,74 208,46 222,82" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
            </g>
            {/* Upper Armored Snout */}
            <polygon points="72,88 162,64 196,92 182,126 74,116" fill={`url(#${faceId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
            {/* Steel Teeth */}
            <polygon points="82,116 90,128 98,116 108,128 116,116 126,128 134,116" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
            <g ref={eyesRef} style={{ transformOrigin: '144px 86px' }}>
              <polygon points="130,82 158,76 154,94 128,94" fill={m.eyeIris} stroke="#ffffff" strokeWidth="1.5" />
            </g>
            {/* Lower Chomp Jaw */}
            <g ref={jawRef} style={{ transformOrigin: '158px 128px' }}>
              <polygon points="84,126 168,124 160,148 90,142" fill={`url(#${creamId})`} stroke={m.strokeDark} strokeWidth="2.2" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      ) : (m.archetype === 'god' || m.archetype === 'hero' || m.archetype === 'mecha' || m.archetype === 'cartoon') ? (
        <g ref={bodyRef} style={{ transformOrigin: '180px 185px' }}>
          {/* Flowing Cape / Cartoon Tail / Sacred Aura (animated via tailRef) */}
          <g ref={tailRef} style={{ transformOrigin: '180px 144px' }}>
            {m.archetype === 'mecha' ? (
              <>
                <polygon points="150,150 64,104 92,186 150,178" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
                <polygon points="210,150 296,104 268,186 210,178" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
              </>
            ) : animal === 'cartoon-pika' ? (
              <polygon points="214,200 264,174 248,154 294,110 268,108 228,156 244,172 204,188" fill="#facc15" stroke="#92400e" strokeWidth="2.4" strokeLinejoin="round" />
            ) : m.archetype === 'cartoon' ? null : (
              <path d="M 134 142 L 84 266 Q 180 248 276 266 L 226 142 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.4" strokeLinejoin="round" opacity="0.92" />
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

          {/* Heroic / Armored Torso + Distinct Chest Emblem */}
          <path
            d={m.archetype === 'mecha'
              ? 'M 116 140 L 244 140 L 224 224 L 136 224 Z'
              : animal === 'hero-gamma'
              ? 'M 106 134 C 146 122, 214 122, 254 134 L 228 228 Q 180 236 132 228 Z'
              : 'M 126 142 C 154 134, 206 134, 234 142 L 218 224 Q 180 232 142 224 Z'}
            fill={`url(#${bodyId})`}
            stroke={m.strokeDark}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />

          {/* Distinct Sculpted Chest Emblem by Character */}
          {animal === 'hero-iron' ? (
            <>
              <polygon points="154,154 206,154 180,198" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
              <polygon points="164,162 196,162 180,190" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
            </>
          ) : animal === 'hero-spider' ? (
            <>
              <path d="M 150 154 L 210 154 M 156 172 L 204 172 M 162 190 L 198 190" stroke="#0f172a" strokeWidth="1.8" opacity="0.4" />
              <ellipse cx="180" cy="178" rx="10" ry="14" fill="#0f172a" stroke="#f8fafc" strokeWidth="1.8" />
              <path d="M 162 166 L 172 174 M 198 166 L 188 174 M 158 182 L 170 180 M 202 182 L 190 180" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : animal === 'hero-panther' ? (
            <path d="M 142 146 Q 180 174 218 146" fill="none" stroke="#e2e8f0" strokeWidth="5" strokeDasharray="6 6" />
          ) : animal === 'hero-gamma' ? (
            <path d="M 136 206 H 224 L 218 226 H 142 Z" fill="#7e22ce" stroke="#4c1d95" strokeWidth="2" />
          ) : animal === 'hero-shield' ? (
            <polygon points="180,156 186,170 201,170 189,179 194,193 180,184 166,193 171,179 159,170 174,170" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="2" />
          ) : animal === 'hero-mystic' ? (
            <>
              <path d="M 122 144 Q 112 114 146 130 M 238 144 Q 248 114 214 130" fill="#be123c" stroke="#fbbf24" strokeWidth="2.5" />
              <ellipse cx="180" cy="166" rx="15" ry="10" fill="#facc15" stroke="#92400e" strokeWidth="2" />
              <circle cx="180" cy="166" r="5" fill="#10b981" />
            </>
          ) : animal === 'mecha-prime' ? (
            <>
              <rect x="138" y="148" width="36" height="26" rx="3" fill="#38bdf8" stroke="#e2e8f0" strokeWidth="2.2" />
              <rect x="186" y="148" width="36" height="26" rx="3" fill="#38bdf8" stroke="#e2e8f0" strokeWidth="2.2" />
              <polygon points="180,182 194,194 180,210 166,194" fill="#fbbf24" stroke="#ffffff" strokeWidth="2" />
            </>
          ) : animal === 'mecha-bee' ? (
            <>
              <rect x="150" y="142" width="12" height="78" fill="#0f172a" />
              <rect x="198" y="142" width="12" height="78" fill="#0f172a" />
              <polygon points="172,158 188,158 180,178" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
            </>
          ) : animal === 'cartoon-ben10' ? (
            <>
              <rect x="171" y="142" width="18" height="82" fill="#f8fafc" stroke="#18181b" strokeWidth="1.5" />
              <circle cx="152" cy="164" r="10" fill="#0f172a" stroke="#4ade80" strokeWidth="2" />
              <polygon points="146,158 158,158 152,164 158,170 146,170 152,164" fill="#4ade80" />
            </>
          ) : animal === 'cartoon-bheem' ? (
            <path d="M 134 202 H 226 L 220 228 H 140 Z" fill="#f97316" stroke="#fde047" strokeWidth="2.2" />
          ) : animal === 'cartoon-robo' ? (
            <>
              <ellipse cx="180" cy="186" rx="34" ry="30" fill="#f8fafc" stroke="#0284c7" strokeWidth="2" />
              <path d="M 156 186 A 24 22 0 0 0 204 186 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.8" />
              <rect x="142" y="140" width="76" height="9" rx="4" fill="#dc2626" />
              <circle cx="180" cy="154" r="9" fill="#facc15" stroke="#92400e" strokeWidth="2" />
            </>
          ) : animal === 'cartoon-pika' ? (
            <circle cx="180" cy="176" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          ) : animal === 'cartoon-motu' ? (
            <>
              <rect x="134" y="142" width="24" height="80" rx="6" fill="#facc15" stroke="#b45309" strokeWidth="2" />
              <rect x="202" y="142" width="24" height="80" rx="6" fill="#facc15" stroke="#b45309" strokeWidth="2" />
            </>
          ) : (
            <>
              <circle cx="180" cy="176" r="16" fill={`url(#${creamId})`} stroke={m.strokeDark} strokeWidth="2" />
              <circle cx="180" cy="176" r="9" fill={m.eyeIris} />
              <circle cx="180" cy="176" r="4" fill="#ffffff" />
            </>
          )}

          {/* Articulated Arms + Unique Weapons / Shields / Energy Spheres */}
          <g ref={frontLeftLegRef} style={{ transformOrigin: '126px 150px' }}>
            <rect x="92" y="146" width={animal === 'hero-gamma' ? '34' : '28'} height="68" rx="12" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <circle cx="108" cy="216" r={animal === 'hero-gamma' ? '18' : '13'} fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
            {animal === 'god-zeus' && (
              <polygon points="104,132 82,174 98,174 90,214 122,162 104,162" fill="#fde047" stroke="#92400e" strokeWidth="2" />
            )}
            {animal === 'god-thor' && (
              <g>
                <rect x="82" y="174" width="38" height="24" rx="4" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.2" />
                <rect x="97" y="198" width="8" height="26" fill="#92400e" />
              </g>
            )}
            {animal === 'hero-mystic' && (
              <circle cx="104" cy="214" r="24" fill="none" stroke="#f97316" strokeWidth="3.5" strokeDasharray="6 3" />
            )}
            {animal === 'hero-chaos' && (
              <circle cx="106" cy="214" r="18" fill="#f43f5e" stroke="#fda4af" strokeWidth="2.5" opacity="0.9" />
            )}
            {animal === 'god-agni' && (
              <circle cx="106" cy="214" r="18" fill="#f97316" stroke="#fde047" strokeWidth="2.5" />
            )}
            {animal === 'hero-panther' && (
              <path d="M 96 224 L 90 248 M 108 226 L 106 250 M 118 224 L 122 246" stroke="#c084fc" strokeWidth="3.5" strokeLinecap="round" />
            )}
            {animal === 'cartoon-ben10' && (
              <g>
                <rect x="92" y="196" width="32" height="16" rx="6" fill="#18181b" stroke="#4ade80" strokeWidth="2" />
                <circle cx="108" cy="204" r="6" fill="#4ade80" />
              </g>
            )}
            {animal === 'cartoon-bheem' && (
              <g>
                <line x1="104" y1="138" x2="104" y2="216" stroke="#facc15" strokeWidth="5" />
                <circle cx="104" cy="130" r="16" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
              </g>
            )}
          </g>
          <g ref={frontRightLegRef} style={{ transformOrigin: '234px 150px' }}>
            <rect x="238" y="146" width={animal === 'hero-gamma' ? '34' : '28'} height="68" rx="12" fill={`url(#${legFrontId})`} stroke={m.strokeDark} strokeWidth="2.2" />
            <circle cx="252" cy="216" r={animal === 'hero-gamma' ? '18' : '13'} fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2" />
            {animal === 'god-poseidon' && (
              <g>
                <line x1="258" y1="86" x2="258" y2="252" stroke="#facc15" strokeWidth="5" />
                <path d="M 244 92 V 114 C 244 122, 272 122, 272 114 V 92" fill="none" stroke="#fde047" strokeWidth="4" />
              </g>
            )}
            {animal === 'hero-shield' && (
              <g>
                <circle cx="264" cy="194" r="28" fill="#dc2626" stroke="#f8fafc" strokeWidth="3" />
                <circle cx="264" cy="194" r="18" fill="#f8fafc" />
                <circle cx="264" cy="194" r="10" fill="#1d4ed8" />
              </g>
            )}
            {animal === 'cartoon-bheem' && (
              <g>
                <circle cx="254" cy="204" r="10" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.5" />
                <circle cx="268" cy="204" r="10" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.5" />
                <circle cx="261" cy="192" r="10" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
              </g>
            )}
            {animal === 'cartoon-motu' && (
              <polygon points="262,186 286,218 238,218" fill="#f59e0b" stroke="#fde047" strokeWidth="2" />
            )}
            {animal === 'god-bajrang' && (
              <g>
                <line x1="256" y1="126" x2="256" y2="226" stroke="#facc15" strokeWidth="5" />
                <circle cx="256" cy="116" r="18" fill="#fbbf24" stroke="#92400e" strokeWidth="2.5" />
              </g>
            )}
            {(animal === 'hero-chaos' || animal === 'god-agni') && (
              <circle cx="254" cy="214" r="18" fill={animal === 'hero-chaos' ? '#f43f5e' : '#f97316'} stroke="#fde047" strokeWidth="2.5" />
            )}
            {animal === 'hero-mystic' && (
              <circle cx="254" cy="214" r="24" fill="none" stroke="#f97316" strokeWidth="3.5" strokeDasharray="6 3" />
            )}
          </g>

          {/* Distinct Head, Beard / Helmet / Cowl / Jackal Snout per Character */}
          <g ref={headRef} style={{ transformOrigin: '180px 104px' }}>
            <g ref={maneRef} style={{ transformOrigin: '180px 88px' }}>
              {m.archetype === 'god' && (
                <>
                  <circle cx="180" cy="88" r="56" fill="none" stroke={animal === 'god-agni' ? '#f97316' : '#fde047'} strokeWidth="5" strokeDasharray={animal === 'god-agni' ? '14 4' : '10 6'} opacity="0.9" />
                  {animal === 'god-anubis' ? (
                    <>
                      <polygon points="146,74 134,12 166,54" fill="#1e293b" stroke="#fbbf24" strokeWidth="2.5" />
                      <polygon points="214,74 226,12 194,54" fill="#1e293b" stroke="#fbbf24" strokeWidth="2.5" />
                      <path d="M 134 78 L 122 142 L 154 128 M 226 78 L 238 142 L 206 128" fill="#1d4ed8" stroke="#fbbf24" strokeWidth="2.5" />
                    </>
                  ) : animal === 'god-ra' ? (
                    <g>
                      <circle cx="180" cy="34" r="22" fill="#facc15" stroke="#b45309" strokeWidth="2.5" />
                      <path d="M 150 48 Q 180 62 210 48" fill="none" stroke="#facc15" strokeWidth="5" />
                    </g>
                  ) : animal === 'god-thor' ? (
                    <>
                      <polygon points="142,66 108,22 146,48" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.2" />
                      <polygon points="218,66 252,22 214,48" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.2" />
                    </>
                  ) : animal === 'god-agni' ? (
                    <path d="M 132 70 Q 144 12 164 38 Q 180 2 196 38 Q 216 12 228 70 Z" fill="#f97316" stroke="#fde047" strokeWidth="2.2" />
                  ) : (
                    <path d="M 148 56 L 156 22 L 172 44 L 180 16 L 188 44 L 204 22 L 212 56 Z" fill="#facc15" stroke="#92400e" strokeWidth="2" />
                  )}
                </>
              )}
              {m.archetype === 'mecha' && (
                <>
                  <polygon points="136,78 118,22 156,56" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.2" />
                  <polygon points="224,78 242,22 204,56" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.2" />
                  <rect x="168" y="30" width="24" height="24" rx="4" fill="#fde047" stroke={m.strokeDark} strokeWidth="2" />
                </>
              )}
              {m.archetype === 'cartoon' && (
                animal === 'cartoon-pika' ? (
                  <>
                    <path d="M 142 74 L 116 14 L 160 54 Z" fill="#facc15" stroke="#92400e" strokeWidth="2" />
                    <polygon points="124,33 116,14 136,28" fill="#18181b" />
                    <path d="M 218 74 L 244 14 L 200 54 Z" fill="#facc15" stroke="#92400e" strokeWidth="2" />
                    <polygon points="236,33 244,14 224,28" fill="#18181b" />
                  </>
                ) : animal === 'cartoon-robo' ? (
                  <g>
                    <line x1="180" y1="54" x2="180" y2="30" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
                    <ellipse cx="180" cy="28" rx="36" ry="6" fill="#fde047" stroke="#92400e" strokeWidth="2" />
                  </g>
                ) : animal === 'cartoon-ben10' ? (
                  <path d="M 136 78 L 146 38 L 166 56 L 180 30 L 194 56 L 214 38 L 224 78 Z" fill="#5c3317" stroke="#3f210d" strokeWidth="2" />
                ) : animal === 'cartoon-bheem' || animal === 'cartoon-motu' ? (
                  <path d="M 136 78 Q 144 40 180 42 Q 216 40 224 78 Z" fill="#171717" stroke="#09090b" strokeWidth="2" />
                ) : null
              )}
              {m.archetype === 'hero' && (
                animal === 'hero-panther' ? (
                  <>
                    <polygon points="142,68 134,26 164,54" fill="#1e293b" stroke="#c084fc" strokeWidth="2.5" />
                    <polygon points="218,68 226,26 196,54" fill="#1e293b" stroke="#c084fc" strokeWidth="2.5" />
                  </>
                ) : animal === 'hero-chaos' ? (
                  <path d="M 136 68 L 152 24 L 180 46 L 208 24 L 224 68" fill="#e11d48" stroke="#fda4af" strokeWidth="2.5" />
                ) : animal === 'hero-cosmic' ? (
                  <path d="M 164 56 L 180 12 L 196 56 Z" fill="#facc15" stroke="#dc2626" strokeWidth="2" />
                ) : animal === 'hero-gamma' ? (
                  <path d="M 136 76 L 146 42 L 166 56 L 180 34 L 194 56 L 214 42 L 224 76 Z" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
                ) : (
                  <path d="M 134 94 C 132 46, 228 46, 226 94 L 218 52 L 180 42 L 142 52 Z" fill={`url(#${maneId})`} stroke={m.strokeDark} strokeWidth="2.2" />
                )
              )}
            </g>

            {/* Face / Helmet Shape */}
            {m.archetype === 'mecha' ? (
              <polygon points="140,62 220,62 226,112 206,136 154,136 134,112" fill={`url(#${faceId})`} stroke={m.strokeDark} strokeWidth="2.5" strokeLinejoin="round" />
            ) : animal === 'god-anubis' || animal === 'god-ra' ? (
              <polygon points="144,58 216,58 224,104 180,142 136,104" fill={`url(#${faceId})`} stroke="#fbbf24" strokeWidth="2.5" strokeLinejoin="round" />
            ) : (
              <rect x="138" y="54" width="84" height="82" rx="34" fill={`url(#${faceId})`} stroke={m.strokeDark} strokeWidth="2.4" />
            )}

            {/* Cartoon Features: Dora Face / Bheem Tilak / Pika Cheeks / Motu Mustache */}
            {animal === 'cartoon-robo' && (
              <>
                <ellipse cx="180" cy="108" rx="34" ry="26" fill="#ffffff" />
                <circle cx="180" cy="96" r="8" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
              </>
            )}
            {animal === 'cartoon-bheem' && (
              <ellipse cx="180" cy="74" rx="4" ry="7" fill="#dc2626" stroke="#fde047" strokeWidth="1.2" />
            )}
            {animal === 'cartoon-pika' && (
              <>
                <circle cx="148" cy="110" r="9" fill="#ef4444" />
                <circle cx="212" cy="110" r="9" fill="#ef4444" />
              </>
            )}
            {animal === 'cartoon-motu' && (
              <path d="M 150 112 Q 165 98 180 110 Q 195 98 210 112 Q 195 122 180 114 Q 165 122 150 112 Z" fill="#171717" />
            )}

            {/* Eyes / Hero Lenses / Cyber Optic Visor */}
            <g ref={eyesRef} style={{ transformOrigin: '180px 92px' }}>
              {m.archetype === 'mecha' || animal === 'hero-iron' || animal === 'hero-spider' || animal === 'hero-panther' ? (
                <>
                  <polygon points="148,82 175,92 170,106 146,98" fill={m.eyeIris} stroke="#ffffff" strokeWidth="1.8" />
                  <polygon points="212,82 185,92 190,106 214,98" fill={m.eyeIris} stroke="#ffffff" strokeWidth="1.8" />
                </>
              ) : (
                <>
                  <ellipse cx="160" cy="90" rx="10" ry="11" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.5" />
                  <circle cx="160" cy="91" r="5.5" fill={m.eyeIris} />
                  <circle cx="158" cy="87" r="2.2" fill="#ffffff" />
                  <ellipse cx="200" cy="90" rx="10" ry="11" fill="#ffffff" stroke={m.strokeDark} strokeWidth="1.5" />
                  <circle cx="200" cy="91" r="5.5" fill={m.eyeIris} />
                  <circle cx="198" cy="87" r="2.2" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Noble Divine Beard for Zeus / Poseidon / Thor */}
            {(animal === 'god-zeus' || animal === 'god-poseidon' || animal === 'god-thor') && (
              <path
                d="M 140 106 Q 138 156 180 166 Q 222 156 220 106 Q 202 120 180 120 Q 158 120 140 106 Z"
                fill={animal === 'god-poseidon' ? '#a5f3fc' : animal === 'god-thor' ? '#f59e0b' : '#f8fafc'}
                stroke={m.strokeDark}
                strokeWidth="2"
              />
            )}

            {/* Animated Battle Call Jaw / Faceplate */}
            <g ref={jawRef} style={{ transformOrigin: '180px 118px' }}>
              {m.archetype === 'mecha' || animal === 'hero-iron' || animal === 'hero-panther' ? (
                <polygon points="158,112 202,112 194,132 166,132" fill={`url(#${creamId})`} stroke={m.strokeDark} strokeWidth="2" />
              ) : animal === 'god-ra' ? (
                <polygon points="170,104 190,104 180,130" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
              ) : (
                <path d="M 164 114 Q 180 128 196 114 Z" fill="#ffffff" stroke={m.strokeDark} strokeWidth="2" />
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
