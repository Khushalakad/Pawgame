'use client';

import React, { useEffect, useState } from 'react';
import { formatCoins } from '@/lib/slotMath';

/**
 * RoyalLionCelebration Component
 * Renders a majestic Royal Lion that leaps onto the Spin Royale card,
 * lands with a shockwave, roars fiercely with sonic waves, and celebrates the win!
 */
export default function RoyalLionCelebration({ win, multiplier, winPattern, onComplete }) {
  const [phase, setPhase] = useState('jumping'); // 'jumping' -> 'roaring' -> 'leaving'

  useEffect(() => {
    // 1. Jump in: 0 to 450ms
    const roarTimer = setTimeout(() => {
      setPhase('roaring');
    }, 450);

    // 2. Roar duration: 450ms to 2400ms
    const leaveTimer = setTimeout(() => {
      setPhase('leaving');
    }, 2400);

    // 3. Complete and dismiss: 2750ms
    const completeTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2750);

    return () => {
      clearTimeout(roarTimer);
      clearTimeout(leaveTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const isBigWin = multiplier >= 20;
  const isJackpot = multiplier >= 50;

  return (
    <div
      onClick={onComplete}
      className={`absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-auto cursor-pointer transition-opacity duration-300 select-none overflow-hidden rounded-3xl ${
        phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Golden Aura & Victory Radial Glow */}
      <div className="absolute inset-0 bg-radial from-amber-500/25 via-slate-950/70 to-slate-950/90 backdrop-blur-[2px] animate-pulse" />

      {/* 3D Floating Gold Coin & Gem Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(18)].map((_, i) => {
          const icons = ['🪙', '✨', '💎', '🪙', '👑', '⭐'];
          return (
            <div
              key={i}
              className="absolute text-xl sm:text-2xl animate-float-coin"
              style={{
                left: `${5 + (i * 5.2)}%`,
                top: `${15 + (i % 5) * 16}%`,
                animationDelay: `${i * 90}ms`,
                animationDuration: `${1400 + (i % 4) * 300}ms`
              }}
            >
              {icons[i % icons.length]}
            </div>
          );
        })}
      </div>

      {/* Landing Paw Shockwave Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-48 h-48 sm:w-72 sm:h-72 rounded-full border-4 border-amber-400/60 animate-ping opacity-75" />
        <div className="absolute w-36 h-36 sm:w-56 sm:h-56 rounded-full border-2 border-cyan-400/80 animate-ping opacity-60" style={{ animationDelay: '150ms' }} />
      </div>

      {/* The Jumping & Roaring Royal Lion */}
      <div
        className={`relative z-10 flex flex-col items-center transition-transform duration-500 ${
          phase === 'jumping'
            ? 'animate-lion-pounce'
            : phase === 'roaring'
            ? 'animate-lion-roar'
            : 'scale-90 opacity-0'
        }`}
      >
        {/* Sonic Roar Shockwave Emanations */}
        {phase === 'roaring' && (
          <div className="absolute -top-6 inset-x-0 flex items-center justify-center pointer-events-none">
            <span className="text-amber-400 font-black text-2xl sm:text-4xl tracking-widest animate-ping opacity-80 font-mono">
              ROOOAAR! 🦁
            </span>
          </div>
        )}

        {/* Majestic Lion SVG Illustration */}
        <div className="relative w-44 h-44 sm:w-60 sm:h-60 filter drop-shadow-[0_0_35px_rgba(245,158,11,0.85)]">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              {/* Mane Gradient */}
              <linearGradient id="maneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>

              {/* Crown Gradient */}
              <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>

              {/* Face Gradient */}
              <linearGradient id="faceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>

              {/* Eye Glow Filter */}
              <filter id="eyeGlow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Back Mane Tufts */}
            <circle cx="100" cy="115" r="72" fill="url(#maneGrad)" opacity="0.95" />
            <path
              d="M30 120 C10 90, 20 40, 60 40 C40 20, 90 10, 100 30 C110 10, 160 20, 140 40 C180 40, 190 90, 170 120 C195 150, 160 190, 130 185 C100 200, 70 185, 30 120 Z"
              fill="url(#maneGrad)"
              stroke="#b45309"
              strokeWidth="3"
            />

            {/* Lion Ears */}
            <circle cx="55" cy="65" r="16" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <circle cx="55" cy="65" r="10" fill="#fde68a" />
            <circle cx="145" cy="65" r="16" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <circle cx="145" cy="65" r="10" fill="#fde68a" />

            {/* Lion Head / Face */}
            <path
              d="M60 85 C60 55, 140 55, 140 85 C145 115, 135 155, 100 160 C65 155, 55 115, 60 85 Z"
              fill="url(#faceGrad)"
              stroke="#92400e"
              strokeWidth="2.5"
            />

            {/* Glowing Fierce Eyes */}
            <polygon points="72,82 88,88 74,92" fill="#ef4444" filter="url(#eyeGlow)" />
            <polygon points="73,83 85,88 75,90" fill="#fef08a" />
            <polygon points="128,82 112,88 126,92" fill="#ef4444" filter="url(#eyeGlow)" />
            <polygon points="127,83 115,88 125,90" fill="#fef08a" />

            {/* Eyebrows / Furrow */}
            <path d="M68 76 Q82 82 92 84" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M132 76 Q118 82 108 84" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" fill="none" />

            {/* Snout & Nose */}
            <polygon points="100,105 88,96 112,96" fill="#451a03" stroke="#292524" strokeWidth="1.5" />
            <path d="M100 105 L100 114" stroke="#451a03" strokeWidth="3" />

            {/* Upper Jaw & Whisker Pads */}
            <ellipse cx="88" cy="115" rx="14" ry="9" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" />
            <ellipse cx="112" cy="115" rx="14" ry="9" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="83" cy="115" r="1.5" fill="#78350f" />
            <circle cx="88" cy="117" r="1.5" fill="#78350f" />
            <circle cx="93" cy="115" r="1.5" fill="#78350f" />
            <circle cx="107" cy="115" r="1.5" fill="#78350f" />
            <circle cx="112" cy="117" r="1.5" fill="#78350f" />
            <circle cx="117" cy="115" r="1.5" fill="#78350f" />

            {/* Roaring Open Mouth (Ferocious Fangs & Red Cavity) */}
            <path
              d="M80 120 Q100 118 120 120 Q118 152 100 152 Q82 152 80 120 Z"
              fill="#7f1d1d"
              stroke="#450a0a"
              strokeWidth="2.5"
            />
            {/* Tongue */}
            <ellipse cx="100" cy="144" rx="12" ry="7" fill="#dc2626" />

            {/* Top Fangs */}
            <polygon points="85,120 89,132 93,120" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
            <polygon points="107,120 111,132 115,120" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
            <polygon points="95,120 98,126 101,120" fill="#ffffff" />
            <polygon points="99,120 102,126 105,120" fill="#ffffff" />

            {/* Bottom Fangs */}
            <polygon points="87,148 91,136 95,148" fill="#ffffff" />
            <polygon points="105,148 109,136 113,148" fill="#ffffff" />

            {/* Whiskers */}
            <line x1="72" y1="113" x2="35" y2="108" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="72" y1="117" x2="32" y2="119" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="72" y1="121" x2="36" y2="128" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="128" y1="113" x2="165" y2="108" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="128" y1="117" x2="168" y2="119" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="128" y1="121" x2="164" y2="128" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" />

            {/* Front Powerful Paws (Landing Stomp) */}
            <ellipse cx="60" cy="175" rx="22" ry="12" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <circle cx="48" cy="178" r="4" fill="#fde68a" />
            <circle cx="58" cy="180" r="4.5" fill="#fde68a" />
            <circle cx="68" cy="180" r="4.5" fill="#fde68a" />
            <circle cx="76" cy="177" r="3.5" fill="#fde68a" />

            <ellipse cx="140" cy="175" rx="22" ry="12" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <circle cx="124" cy="177" r="3.5" fill="#fde68a" />
            <circle cx="132" cy="180" r="4.5" fill="#fde68a" />
            <circle cx="142" cy="180" r="4.5" fill="#fde68a" />
            <circle cx="152" cy="178" r="4" fill="#fde68a" />

            {/* Golden Royal Crown */}
            <path
              d="M70 48 L80 18 L100 35 L120 18 L130 48 Z"
              fill="url(#crownGrad)"
              stroke="#a16207"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Jewels on Crown */}
            <circle cx="80" cy="22" r="3.5" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1" />
            <circle cx="100" cy="36" r="4" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1" />
            <circle cx="120" cy="22" r="3.5" fill="#10b981" stroke="#064e3b" strokeWidth="1" />
            <rect x="73" y="44" width="54" height="6" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
          </svg>
        </div>

        {/* Celebration Title Banner */}
        <div className="mt-2 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/30 via-rose-500/30 to-amber-500/30 border border-amber-400/60 shadow-lg mb-1 backdrop-blur-md">
            <span className="text-amber-300 font-black text-xs sm:text-sm uppercase tracking-wider font-mono">
              {isJackpot ? '👑 ROYAL JACKPOT ROAR!' : isBigWin ? '🔥 BIG WIN ROAR!' : '🦁 ROYAL LION WIN!'}
            </span>
          </div>

          {/* Win Coins Callout */}
          <div className="text-2xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 font-mono tracking-tight drop-shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-pulse">
            +{formatCoins(win)} COINS
          </div>

          <div className="text-xs sm:text-sm font-bold text-amber-200/90 font-mono mt-0.5">
            {winPattern} &bull; {multiplier}× Multiplier
          </div>
        </div>
      </div>

      <div className="absolute bottom-3 text-[10px] font-mono text-slate-400">
        Tap anywhere to continue
      </div>
    </div>
  );
}
