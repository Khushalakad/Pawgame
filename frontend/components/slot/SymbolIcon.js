'use client';

import React from 'react';

/**
 * High-definition vector SVGs for all slot symbols
 * Follows exact specifications from the game engine
 */
export function SevenIcon({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <text
        x="50"
        y="78"
        textAnchor="middle"
        fontFamily="'Alfa Slab One',Impact,Georgia,serif"
        fontWeight="900"
        fontSize="86"
        fill="#d8453a"
        stroke="#7d1d17"
        strokeWidth="3"
        paintOrder="stroke"
      >
        7
      </text>
    </svg>
  );
}

export function DiamondIcon({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon
        points="50,86 10,38 90,38"
        fill="#3f93d8"
        stroke="#1d5a93"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="10,38 28,14 72,14 90,38"
        fill="#8ccaf5"
        stroke="#1d5a93"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polyline
        points="34,38 50,86 66,38 50,14 34,38"
        fill="none"
        stroke="#1d5a93"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BarIcon({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <rect x="6" y="28" width="88" height="44" rx="7" fill="#161b18" />
      <rect
        x="11"
        y="33"
        width="78"
        height="34"
        rx="4"
        fill="none"
        stroke="#e0b04c"
        strokeWidth="2"
      />
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fontFamily="'Alfa Slab One',Impact,Georgia,serif"
        fontWeight="900"
        fontSize="27"
        fill="#e0b04c"
        letterSpacing="2"
      >
        BAR
      </text>
    </svg>
  );
}

export function BellIcon({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <path
        d="M50 12c-3 0-5 2-5 5-14 4-22 16-22 32 0 10-4 14-8 18h70c-4-4-8-8-8-18 0-16-8-28-22-32 0-3-2-5-5-5z"
        fill="#e8b73c"
        stroke="#8a5f12"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M36 30c-6 6-9 14-9 22"
        fill="none"
        stroke="#fff3c2"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="50" cy="78" r="8" fill="#8a5f12" />
    </svg>
  );
}

export function MelonIcon({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <path
        d="M8 28A42 42 0 0 0 92 28Z"
        fill="#2f9e5b"
        stroke="#176b38"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M15 28A35 35 0 0 0 85 28Z" fill="#e5484d" />
      <ellipse
        cx="34"
        cy="42"
        rx="3"
        ry="5"
        fill="#2a1111"
        transform="rotate(-20 34 42)"
      />
      <ellipse cx="50" cy="50" rx="3" ry="5" fill="#2a1111" />
      <ellipse
        cx="66"
        cy="42"
        rx="3"
        ry="5"
        fill="#2a1111"
        transform="rotate(20 66 42)"
      />
    </svg>
  );
}

export function CherryIcon({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <path
        d="M52 16C46 34 36 50 30 60M52 16C58 34 66 48 70 58"
        fill="none"
        stroke="#3a7a3a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M52 16C60 6 74 8 82 16C72 24 60 24 52 16Z"
        fill="#3a9a4a"
      />
      <circle
        cx="30"
        cy="72"
        r="18"
        fill="#d8453a"
        stroke="#7d1d17"
        strokeWidth="3"
      />
      <circle
        cx="70"
        cy="70"
        r="18"
        fill="#d8453a"
        stroke="#7d1d17"
        strokeWidth="3"
      />
      <circle cx="24" cy="65" r="4" fill="#fff" opacity=".55" />
      <circle cx="64" cy="63" r="4" fill="#fff" opacity=".55" />
    </svg>
  );
}

/**
 * Universal Slot Symbol Renderer
 * Accepts either letter code ('7', 'D', 'B', 'L', 'M', 'C') or original string ('7', '◆', 'BAR', '🔔', '🍉', '🍒')
 */
export default function SymbolIcon({ symbol, className = "w-full h-full" }) {
  switch (symbol) {
    case '7':
      return <SevenIcon className={className} />;
    case 'D':
    case '◆':
    case 'DIAMOND':
      return <DiamondIcon className={className} />;
    case 'B':
    case 'BAR':
      return <BarIcon className={className} />;
    case 'L':
    case '🔔':
    case 'BELL':
      return <BellIcon className={className} />;
    case 'M':
    case '🍉':
    case 'MELON':
      return <MelonIcon className={className} />;
    case 'C':
    case '🍒':
    case 'CHERRY':
      return <CherryIcon className={className} />;
    default:
      return (
        <span className="text-xl font-black text-amber-300 font-mono">
          {symbol}
        </span>
      );
  }
}
