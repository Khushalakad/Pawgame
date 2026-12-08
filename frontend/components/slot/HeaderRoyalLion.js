'use client';

import React, { useState, useEffect } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { slotAudio } from '@/lib/slotAudio';

/**
 * HeaderRoyalLion Component
 * Mounts a majestic Crowned Royal Lion directly on the game's top card header.
 * Interactively responds when the user clicks the card or clicks the lion directly,
 * pouncing onto the header and roaring with Web Audio synthesis & sonic shockwaves.
 */
export default function HeaderRoyalLion() {
  const { headerLionActive, lionPounceTrigger, lastWin } = useSlotGame();
  const [isRoaring, setIsRoaring] = useState(false);
  const [isPouncing, setIsPouncing] = useState(false);
  const [roarBubble, setRoarBubble] = useState(false);

  // Trigger pounce & roar animation whenever lionPounceTrigger increments (e.g. card clicked)
  useEffect(() => {
    if (lionPounceTrigger > 0) {
      const startTimer = setTimeout(() => {
        setIsPouncing(true);
        setRoarBubble(true);
      }, 10);

      const pounceTimer = setTimeout(() => {
        setIsPouncing(false);
        setIsRoaring(true);
      }, 500);

      const roarTimer = setTimeout(() => {
        setIsRoaring(false);
        setRoarBubble(false);
      }, 2200);

      return () => {
        clearTimeout(startTimer);
        clearTimeout(pounceTimer);
        clearTimeout(roarTimer);
      };
    }
  }, [lionPounceTrigger]);

  // Also roar in celebration when user hits a win
  useEffect(() => {
    if (lastWin > 0) {
      const winStartTimer = setTimeout(() => {
        setIsRoaring(true);
        setRoarBubble(true);
      }, 10);
      const timer = setTimeout(() => {
        setIsRoaring(false);
        setRoarBubble(false);
      }, 2400);
      return () => {
        clearTimeout(winStartTimer);
        clearTimeout(timer);
      };
    }
  }, [lastWin]);

  if (!headerLionActive) return null;

  const handleLionClick = (e) => {
    e.stopPropagation();
    slotAudio.playLionRoar(1.2);
    setIsRoaring(true);
    setRoarBubble(true);
    setTimeout(() => {
      setIsRoaring(false);
      setRoarBubble(false);
    }, 1800);
  };

  return (
    <div
      onClick={handleLionClick}
      className={`relative flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-2xl border transition-all duration-300 cursor-pointer select-none group ${
        isRoaring
          ? 'border-amber-400 bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 shadow-[0_0_25px_rgba(251,191,36,0.5)] scale-105'
          : 'border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-amber-950/40 hover:border-amber-300 hover:bg-slate-900 hover:shadow-lg hover:shadow-amber-500/20'
      } ${isPouncing ? 'animate-lion-pounce' : ''}`}
      title="Click Royal Lion to Roar!"
      role="button"
      aria-label="Royal Lion Mascot on Game Top Card Header"
    >
      {/* Sonic Roar Floating Bubble */}
      {roarBubble && (
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none whitespace-nowrap">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-600 px-2 py-0.5 text-[9px] sm:text-[10px] font-black font-mono text-white tracking-widest shadow-lg animate-bounce">
            ROAAAR! 🦁
          </span>
        </div>
      )}

      {/* Roar Sonic Pulse Rings */}
      {isRoaring && (
        <div className="pointer-events-none absolute inset-0 -m-1 rounded-2xl border-2 border-amber-400 animate-ping opacity-60" />
      )}

      {/* Majestic Crowned Royal Lion SVG Mascot */}
      <div
        className={`relative h-9 w-9 sm:h-11 sm:w-11 flex-shrink-0 transition-transform filter drop-shadow-[0_0_12px_rgba(245,158,11,0.7)] ${
          isRoaring ? 'animate-lion-roar' : 'group-hover:scale-110'
        }`}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <linearGradient id="headerLionMane" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <linearGradient id="headerLionCrown" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
            <linearGradient id="headerLionFace" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <filter id="headerEyeGlow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Mane Base */}
          <circle cx="100" cy="115" r="70" fill="url(#headerLionMane)" opacity="0.95" />
          <path
            d="M30 120 C10 90, 20 40, 60 40 C40 20, 90 10, 100 30 C110 10, 160 20, 140 40 C180 40, 190 90, 170 120 C195 150, 160 190, 130 185 C100 200, 70 185, 30 120 Z"
            fill="url(#headerLionMane)"
            stroke="#b45309"
            strokeWidth="3"
          />

          {/* Ears */}
          <circle cx="55" cy="65" r="16" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <circle cx="55" cy="65" r="10" fill="#fde68a" />
          <circle cx="145" cy="65" r="16" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <circle cx="145" cy="65" r="10" fill="#fde68a" />

          {/* Face */}
          <path
            d="M60 85 C60 55, 140 55, 140 85 C145 115, 135 155, 100 160 C65 155, 55 115, 60 85 Z"
            fill="url(#headerLionFace)"
            stroke="#92400e"
            strokeWidth="2.5"
          />

          {/* Fierce Glowing Eyes */}
          <polygon points="72,82 88,88 74,92" fill="#ef4444" filter="url(#headerEyeGlow)" />
          <polygon points="73,83 85,88 75,90" fill="#fef08a" />
          <polygon points="128,82 112,88 126,92" fill="#ef4444" filter="url(#headerEyeGlow)" />
          <polygon points="127,83 115,88 125,90" fill="#fef08a" />

          {/* Snout & Whiskers */}
          <polygon points="100,105 88,96 112,96" fill="#451a03" />
          <path d="M100 105 L100 114" stroke="#451a03" strokeWidth="3" />
          <ellipse cx="88" cy="115" rx="13" ry="8" fill="#fef3c7" stroke="#92400e" strokeWidth="1" />
          <ellipse cx="112" cy="115" rx="13" ry="8" fill="#fef3c7" stroke="#92400e" strokeWidth="1" />

          {/* Roaring Fangs Mouth */}
          <path
            d="M82 120 Q100 118 118 120 Q116 150 100 150 Q84 150 82 120 Z"
            fill="#7f1d1d"
            stroke="#450a0a"
            strokeWidth="2"
          />
          <ellipse cx="100" cy="143" rx="10" ry="6" fill="#dc2626" />
          <polygon points="86,120 90,131 94,120" fill="#ffffff" />
          <polygon points="106,120 110,131 114,120" fill="#ffffff" />

          {/* Front Landing Paws */}
          <ellipse cx="62" cy="174" rx="20" ry="11" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <ellipse cx="138" cy="174" rx="20" ry="11" fill="#d97706" stroke="#92400e" strokeWidth="2" />

          {/* Imperial Golden Crown */}
          <path
            d="M70 48 L80 18 L100 35 L120 18 L130 48 Z"
            fill="url(#headerLionCrown)"
            stroke="#a16207"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="22" r="3.5" fill="#ef4444" />
          <circle cx="100" cy="36" r="4" fill="#3b82f6" />
          <circle cx="120" cy="22" r="3.5" fill="#10b981" />
          <rect x="73" y="44" width="54" height="6" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
        </svg>
      </div>

      {/* Label & Status */}
      <div className="flex flex-col text-left">
        <span className="text-[10px] sm:text-xs font-black tracking-wider text-amber-300 font-mono uppercase flex items-center gap-1">
          <span>ROYAL LION</span>
          <span className="text-amber-400">👑</span>
        </span>
        <span className="text-[8px] sm:text-[9px] font-mono text-cyan-300">
          {isRoaring ? '🔥 ROARING' : 'Guardian • Click to Roar'}
        </span>
      </div>
    </div>
  );
}
