'use client';

import React from 'react';

/**
 * Authentic Vector SVG Icons for Piñata Wins (Mexican Fiesta Theme)
 * Extracted and modeled directly from the uploaded reference video:
 * - Sugar Skull (Calavera with floral crown)
 * - Sombrero (Mexican hat with pink ribbon)
 * - Maracas (Colorful shaking instruments)
 * - Taco (Crispy Mexican taco)
 * - Chili Pepper (Spicy red chili)
 * - Papel Picado Letters: A, K, Q
 * - Star Piñata Scatter
 * - Fiesta Wild
 */

export function SkullSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <defs>
        <radialGradient id="skullGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="80%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
      </defs>
      {/* Floral Crown on top of Skull */}
      <circle cx="30" cy="20" r="8" fill="#ec4899" stroke="#9d174d" strokeWidth="1.5" />
      <circle cx="50" cy="15" r="9" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
      <circle cx="70" cy="20" r="8" fill="#06b6d4" stroke="#0e7490" strokeWidth="1.5" />
      <circle cx="50" cy="15" r="4" fill="#fef08a" />

      {/* Skull Base */}
      <path
        d="M26,38 C26,24 74,24 74,38 C74,52 68,58 68,66 C68,76 60,82 50,82 C40,82 32,76 32,66 C32,58 26,52 26,38 Z"
        fill="#f8fafc"
        stroke="#1e293b"
        strokeWidth="3"
      />

      {/* Ornate Eye Sockets */}
      <circle cx="38" cy="46" r="9" fill="#0f172a" />
      <circle cx="38" cy="46" r="5" fill="#ec4899" />
      <circle cx="62" cy="46" r="9" fill="#0f172a" />
      <circle cx="62" cy="46" r="5" fill="#ec4899" />

      {/* Nose */}
      <polygon points="50,56 46,64 54,64" fill="#0f172a" />

      {/* Teeth / Jaw markings */}
      <line x1="38" y1="72" x2="38" y2="78" stroke="#1e293b" strokeWidth="2.5" />
      <line x1="46" y1="72" x2="46" y2="80" stroke="#1e293b" strokeWidth="2.5" />
      <line x1="54" y1="72" x2="54" y2="80" stroke="#1e293b" strokeWidth="2.5" />
      <line x1="62" y1="72" x2="62" y2="78" stroke="#1e293b" strokeWidth="2.5" />
    </svg>
  );
}

export function SombreroSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <defs>
        <linearGradient id="hatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      {/* Crown of the Hat */}
      <path
        d="M38,50 C38,28 62,28 62,50 Z"
        fill="url(#hatGrad)"
        stroke="#78350f"
        strokeWidth="2.5"
      />
      {/* Pink decorative band */}
      <path d="M36,46 Q50,44 64,46 L64,51 Q50,49 36,51 Z" fill="#ec4899" stroke="#9d174d" strokeWidth="1" />
      <circle cx="50" cy="48" r="2.5" fill="#fde047" />

      {/* Wide Brim */}
      <ellipse
        cx="50"
        cy="58"
        rx="44"
        ry="15"
        fill="url(#hatGrad)"
        stroke="#78350f"
        strokeWidth="3"
      />
      {/* Decorative Trim */}
      <path
        d="M12,58 Q50,68 88,58"
        fill="none"
        stroke="#fde047"
        strokeWidth="2.5"
        strokeDasharray="4 2"
      />
    </svg>
  );
}

export function MaracasSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Left Maraca */}
      <g transform="rotate(-25 40 50)">
        {/* Handle */}
        <rect x="36" y="52" width="6" height="32" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
        {/* Bulb */}
        <ellipse cx="39" cy="38" rx="14" ry="18" fill="#10b981" stroke="#065f46" strokeWidth="2.5" />
        {/* Color Stripes */}
        <path d="M26,38 Q39,43 52,38" fill="none" stroke="#f59e0b" strokeWidth="4" />
        <path d="M28,32 Q39,37 50,32" fill="none" stroke="#ec4899" strokeWidth="3" />
      </g>
      {/* Right Maraca */}
      <g transform="rotate(25 60 50)">
        {/* Handle */}
        <rect x="58" y="52" width="6" height="32" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
        {/* Bulb */}
        <ellipse cx="61" cy="38" rx="14" ry="18" fill="#ec4899" stroke="#9d174d" strokeWidth="2.5" />
        {/* Color Stripes */}
        <path d="M48,38 Q61,43 74,38" fill="none" stroke="#f59e0b" strokeWidth="4" />
        <path d="M50,32 Q61,37 72,32" fill="none" stroke="#06b6d4" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function TacoSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Fillings: Lettuce, Tomato, Cheese */}
      <ellipse cx="50" cy="46" rx="26" ry="12" fill="#15803d" />
      <circle cx="38" cy="44" r="6" fill="#dc2626" />
      <circle cx="54" cy="42" r="5" fill="#dc2626" />
      <circle cx="64" cy="45" r="4.5" fill="#facc15" />
      {/* Golden Crispy Shell */}
      <path
        d="M16,56 C16,36 84,36 84,56 C84,72 50,78 16,56 Z"
        fill="#f59e0b"
        stroke="#b45309"
        strokeWidth="3"
      />
      {/* Shell texture dots */}
      <circle cx="34" cy="58" r="1.5" fill="#b45309" />
      <circle cx="48" cy="62" r="1.5" fill="#b45309" />
      <circle cx="62" cy="58" r="1.5" fill="#b45309" />
    </svg>
  );
}

export function ChiliSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Green Stem */}
      <path
        d="M50,18 C52,10 62,12 66,16"
        fill="none"
        stroke="#15803d"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <ellipse cx="52" cy="22" rx="7" ry="4" fill="#16a34a" />
      {/* Red Curved Pepper Body */}
      <path
        d="M48,22 C62,28 68,54 56,76 C52,82 44,88 40,90 C41,84 46,72 44,60 C42,46 36,32 48,22 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Highlight Shine */}
      <path
        d="M52,32 C56,40 56,54 50,66"
        fill="none"
        stroke="#fca5a5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PapelASymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Red/Magenta Carved Papel Picado Banner */}
      <rect x="15" y="15" width="70" height="70" rx="8" fill="#be185d" stroke="#831843" strokeWidth="3" />
      <path
        d="M15,80 L22,86 L29,80 L36,86 L43,80 L50,86 L57,80 L64,86 L71,80 L78,86 L85,80"
        fill="none"
        stroke="#831843"
        strokeWidth="2.5"
      />
      {/* Carved Letter A */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="44"
        fill="#fbcfe8"
      >
        A
      </text>
    </svg>
  );
}

export function PapelKSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Teal/Green Carved Papel Picado Banner */}
      <rect x="15" y="15" width="70" height="70" rx="8" fill="#0f766e" stroke="#115e59" strokeWidth="3" />
      <path
        d="M15,80 L22,86 L29,80 L36,86 L43,80 L50,86 L57,80 L64,86 L71,80 L78,86 L85,80"
        fill="none"
        stroke="#115e59"
        strokeWidth="2.5"
      />
      {/* Carved Letter K */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="44"
        fill="#99f6e4"
      >
        K
      </text>
    </svg>
  );
}

export function PapelQSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Blue/Indigo Carved Papel Picado Banner */}
      <rect x="15" y="15" width="70" height="70" rx="8" fill="#1d4ed8" stroke="#1e40af" strokeWidth="3" />
      <path
        d="M15,80 L22,86 L29,80 L36,86 L43,80 L50,86 L57,80 L64,86 L71,80 L78,86 L85,80"
        fill="none"
        stroke="#1e40af"
        strokeWidth="2.5"
      />
      {/* Carved Letter Q */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="44"
        fill="#bfdbfe"
      >
        Q
      </text>
    </svg>
  );
}

export function ScatterSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <defs>
        <radialGradient id="scatterGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="40%" stopColor="#ec4899" />
          <stop offset="70%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>
      {/* Star Piñata Body */}
      <polygon
        points="50,6 63,33 93,36 71,57 78,87 50,71 22,87 29,57 7,36 37,33"
        fill="url(#scatterGrad)"
        stroke="#ca8a04"
        strokeWidth="2.5"
      />
      <circle cx="50" cy="50" r="14" fill="#fde047" stroke="#b45309" strokeWidth="2" />
      {/* Golden Script "Scatter" */}
      <rect x="12" y="66" width="76" height="20" rx="6" fill="#78350f" stroke="#fde047" strokeWidth="2" />
      <text
        x="50"
        y="80"
        textAnchor="middle"
        fontFamily="'Brush Script MT', 'Dancing Script', cursive, sans-serif"
        fontWeight="900"
        fontSize="15"
        fill="#fef08a"
      >
        Scatter
      </text>
    </svg>
  );
}

export function WildSymbol({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 100 100" className={className}>
      {/* Ornate Gold & Crimson Shield */}
      <rect x="12" y="22" width="76" height="56" rx="14" fill="#831843" stroke="#f59e0b" strokeWidth="4" />
      <rect x="16" y="26" width="68" height="48" rx="10" fill="#dc2626" />
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="24"
        fill="#fde047"
        letterSpacing="1"
        stroke="#78350f"
        strokeWidth="1"
      >
        WILD
      </text>
    </svg>
  );
}

function getGameThemeColors(game) {
  const card = game?.theme?.card;
  if (!card) return null;
  return {
    bg1: card.tileBgHex || '#032924',
    bg2: card.tileBg2Hex || '#074f45',
    border: card.borderHex || 'rgba(251, 191, 36, 0.9)',
    accent: card.accentTextHex || '#fde68a',
    icon: game?.icon || '✨'
  };
}

function ThemedRankTile({ letter, game, className = "w-full h-full" }) {
  const theme = getGameThemeColors(game) || {
    bg1: '#0f172a',
    bg2: '#1e293b',
    border: '#fbbf24',
    accent: '#fde047',
    icon: '⭐'
  };
  const rankAccent =
    letter === 'A' ? theme.accent : letter === 'K' ? '#f8fafc' : '#cbd5e1';
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <rect x="4" y="4" width="92" height="92" rx="22" fill={theme.bg1} stroke={theme.border} strokeWidth="4.5" />
      <rect x="10" y="10" width="80" height="80" rx="17" fill={theme.bg2} opacity="0.92" />
      <rect x="14" y="14" width="72" height="72" rx="14" stroke={theme.accent} strokeWidth="1.4" opacity="0.55" />
      <text x="24" y="30" fontSize="15" textAnchor="middle">{theme.icon}</text>
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="50"
        fill={rankAccent}
        stroke={theme.bg1}
        strokeWidth="2"
      >
        {letter}
      </text>
      <text x="76" y="82" fontSize="13" textAnchor="middle" opacity="0.9">{theme.icon}</text>
    </svg>
  );
}

function ThemedWildToken({ game, className = "w-full h-full" }) {
  const theme = getGameThemeColors(game) || {
    bg1: '#78350f',
    bg2: '#b45309',
    border: '#fbbf24',
    accent: '#fef08a',
    icon: '👑'
  };
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <rect x="4" y="8" width="92" height="84" rx="20" fill={theme.bg1} stroke={theme.border} strokeWidth="4.5" />
      <rect x="10" y="14" width="80" height="72" rx="15" fill={theme.bg2} opacity="0.95" />
      <circle cx="50" cy="35" r="16" fill={theme.bg1} stroke={theme.accent} strokeWidth="2.5" />
      <text x="50" y="37" textAnchor="middle" dominantBaseline="central" fontSize="24">{theme.icon}</text>
      <rect x="14" y="54" width="72" height="26" rx="8" fill="#090d16" stroke={theme.border} strokeWidth="2.2" />
      <text
        x="50"
        y="73"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="22"
        fill={theme.accent}
        letterSpacing="1.5"
      >
        WILD
      </text>
    </svg>
  );
}

function ThemedScatterToken({ game, className = "w-full h-full" }) {
  const theme = getGameThemeColors(game) || {
    bg1: '#312e81',
    bg2: '#4338ca',
    border: '#fbbf24',
    accent: '#fef08a',
    icon: '⭐'
  };
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <polygon
        points="50,6 62,30 89,33 69,52 75,79 50,65 25,79 31,52 11,33 38,30"
        fill={theme.bg2}
        stroke={theme.border}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="46" r="17" fill={theme.bg1} stroke={theme.accent} strokeWidth="2.5" />
      <text x="50" y="48" textAnchor="middle" dominantBaseline="central" fontSize="22">{theme.icon}</text>
      <rect x="13" y="67" width="74" height="20" rx="6" fill={theme.bg1} stroke={theme.border} strokeWidth="2" />
      <text
        x="50"
        y="81"
        textAnchor="middle"
        fontFamily="'Impact', 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="12"
        fill={theme.accent}
        letterSpacing="0.8"
      >
        SCATTER
      </text>
    </svg>
  );
}

function BadgeFrame({ className, bg1, bg2, border, theme = null, children }) {
  const frameBg1 = theme?.bg1 || bg1;
  const frameBg2 = theme?.bg2 || bg2;
  const frameBorder = theme?.border || border;
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <rect x="4" y="4" width="92" height="92" rx="22" fill={frameBg1} stroke={frameBorder} strokeWidth="4.5" />
      <rect x="10" y="10" width="80" height="80" rx="17" fill={frameBg2} opacity="0.92" />
      <path d="M16 14 H84" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      {children}
    </svg>
  );
}

const ThemedCrown = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#78350F" bg2="#92400E" border="#FBBF24">
    <path d="M22 68L26 36L40 50L50 28L60 50L74 36L78 68H22Z" fill="#FDE047" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="22" y="68" width="56" height="9" rx="3" fill="#F59E0B" />
    <circle cx="50" cy="54" r="5" fill="#EF4444" />
    <circle cx="35" cy="58" r="3.5" fill="#10B981" />
    <circle cx="65" cy="58" r="3.5" fill="#3B82F6" />
  </BadgeFrame>
);

const ThemedFish = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#064E3B" bg2="#047857" border="#34D399">
    <path d="M68 50C68 62 54 70 40 66C28 62 22 50 22 50C22 50 28 38 40 34C54 30 68 38 68 50Z" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2.5" />
    <path d="M66 50L82 36V64L66 50Z" fill="#F97316" stroke="#FEF08A" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="34" cy="46" r="3.5" fill="#1E293B" />
    <circle cx="33" cy="45" r="1.2" fill="#FFFFFF" />
    <path d="M44 40C48 45 48 55 44 60" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedBell = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#713F12" bg2="#854D0E" border="#FDE047">
    <path d="M50 22C36 22 30 34 30 52L23 66H77L70 52C70 34 64 22 50 22Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="50" cy="72" r="6" fill="#F97316" />
    <circle cx="50" cy="20" r="4.5" fill="#FEF08A" />
  </BadgeFrame>
);

const ThemedYarn = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#115E59" bg2="#0F766E" border="#2DD4BF">
    <circle cx="48" cy="50" r="24" fill="#F472B6" stroke="#FBCFE8" strokeWidth="2.5" />
    <path d="M30 42C42 36 58 40 68 50M28 54C42 46 56 52 68 60M36 32C46 42 54 58 58 70" stroke="#831843" strokeWidth="3" strokeLinecap="round" />
    <path d="M68 62C76 68 78 76 70 80" stroke="#FBCFE8" strokeWidth="4" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedMilk = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#1D4ED8" border="#93C5FD">
    <ellipse cx="50" cy="58" rx="26" ry="15" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
    <ellipse cx="50" cy="52" rx="21" ry="8" fill="#E0F2FE" />
    <path d="M32 58C32 68 68 68 68 58V67C68 76 32 76 32 67V58Z" fill="#F472B6" />
  </BadgeFrame>
);

const ThemedTrophy = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#78350F" bg2="#B45309" border="#FCD34D">
    <path d="M32 26H68V44C68 56 60 63 50 63C40 63 32 56 32 44V26Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" />
    <path d="M32 30H22C22 42 26 48 33 48M68 30H78C78 42 74 48 67 48" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
    <rect x="45" y="62" width="10" height="12" fill="#F59E0B" />
    <rect x="35" y="73" width="30" height="7" rx="2" fill="#FDE047" />
  </BadgeFrame>
);

const ThemedBone = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#451A03" bg2="#78350F" border="#FBBF24">
    <g transform="rotate(-25 50 50)">
      <rect x="28" y="43" width="44" height="14" rx="5" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="2" />
      <circle cx="27" cy="42" r="7" fill="#FEF3C7" />
      <circle cx="27" cy="58" r="7" fill="#FEF3C7" />
      <circle cx="73" cy="42" r="7" fill="#FEF3C7" />
      <circle cx="73" cy="58" r="7" fill="#FEF3C7" />
    </g>
  </BadgeFrame>
);

const ThemedPaw = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7C2D12" bg2="#9A3412" border="#FDBA74">
    <ellipse cx="50" cy="60" rx="16" ry="13" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2" />
    <circle cx="31" cy="42" r="6" fill="#FBBF24" />
    <circle cx="43" cy="33" r="6" fill="#FBBF24" />
    <circle cx="57" cy="33" r="6" fill="#FBBF24" />
    <circle cx="69" cy="42" r="6" fill="#FBBF24" />
  </BadgeFrame>
);

const ThemedCollar = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#881337" bg2="#9F1239" border="#FDA4AF">
    <ellipse cx="50" cy="46" rx="24" ry="15" stroke="#FB923C" strokeWidth="9" fill="none" />
    <circle cx="50" cy="65" r="8" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedBall = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#14532D" bg2="#166534" border="#86EFAC">
    <circle cx="50" cy="50" r="24" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" />
    <path d="M32 34C42 42 42 58 32 66M68 34C58 42 58 58 68 66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedJewel = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#064E3B" bg2="#065F46" border="#6EE7B7">
    <polygon points="34,26 66,26 78,44 50,76 22,44" fill="#22D3EE" stroke="#CFFAFE" strokeWidth="3" strokeLinejoin="round" />
    <polygon points="34,26 66,26 58,44 42,44" fill="#A5F3FC" opacity="0.75" />
    <polygon points="42,44 58,44 50,76" fill="#0891B2" />
  </BadgeFrame>
);

const ThemedLotus = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#701A75" bg2="#86198F" border="#F0ABFC">
    <path d="M50 24C42 36 42 56 50 68C58 56 58 36 50 24Z" fill="#FDE047" />
    <path d="M50 68C36 62 28 46 32 32C42 38 48 52 50 68Z" fill="#F472B6" />
    <path d="M50 68C64 62 72 46 68 32C58 38 52 52 50 68Z" fill="#F472B6" />
    <path d="M24 68H76" stroke="#34D399" strokeWidth="5" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedTusk = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#164E63" bg2="#155E75" border="#67E8F9">
    <path d="M30 70C28 48 44 30 72 26C58 40 50 56 52 72L30 70Z" fill="#FEFCE8" stroke="#FDE68A" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="27" y="64" width="27" height="9" rx="3" fill="#F59E0B" />
  </BadgeFrame>
);

const ThemedDrum = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7F1D1D" bg2="#991B1B" border="#FCA5A5">
    <ellipse cx="50" cy="36" rx="24" ry="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
    <path d="M26 36V64C26 70 74 70 74 64V36" fill="#DC2626" stroke="#FBBF24" strokeWidth="3" />
    <path d="M28 40L40 66L50 42L60 66L72 40" stroke="#FDE047" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedMoon = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0F172A" bg2="#1E293B" border="#7DD3FC">
    <path d="M58 24C42 26 30 39 30 54C30 68 42 78 58 76C45 70 40 56 44 43C47 33 52 27 58 24Z" fill="#FDE047" stroke="#FEF9C3" strokeWidth="2.5" />
    <circle cx="66" cy="38" r="4" fill="#38BDF8" />
    <circle cx="72" cy="54" r="2.5" fill="#BAE6FD" />
  </BadgeFrame>
);

const ThemedCrystal = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0C4A6E" bg2="#0369A1" border="#38BDF8">
    <polygon points="50,18 68,42 60,78 40,78 32,42" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="50" y1="18" x2="50" y2="78" stroke="#BAE6FD" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedFang = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E1B4B" bg2="#312E81" border="#A5B4FC">
    <path d="M32 26L44 74L48 26H32Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
    <path d="M52 26L56 74L68 26H52Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedCompass = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E293B" bg2="#334155" border="#FBBF24">
    <circle cx="50" cy="50" r="24" fill="#0F172A" stroke="#FBBF24" strokeWidth="3.5" />
    <polygon points="50,28 56,50 50,46 44,50" fill="#EF4444" />
    <polygon points="50,72 56,50 50,54 44,50" fill="#38BDF8" />
    <circle cx="50" cy="50" r="3.5" fill="#FDE047" />
  </BadgeFrame>
);

const ThemedStar = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0F172A" bg2="#1E3A8A" border="#60A5FA">
    <polygon
      points="50,20 57,40 78,40 61,53 67,74 50,61 33,74 39,53 22,40 43,40"
      fill="#38BDF8"
      stroke="#E0F2FE"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </BadgeFrame>
);

/* --- Custom Crisp Vector SVGs for Birds, Mythic Gods, Famous Heroes, Mecha Bots & Poker Cards --- */

const ThemedFeather = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#064E3B" bg2="#059669" border="#6EE7B7">
    <path d="M68 22C42 26 28 46 28 70L34 78C44 64 56 58 72 48C78 44 76 28 68 22Z" fill="#FDE047" stroke="#FEF9C3" strokeWidth="2" />
    <path d="M24 78C36 62 52 44 68 24" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedWing = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#0284C7" border="#7DD3FC">
    <path d="M22 68C24 44 42 24 78 24C66 36 58 46 68 48C56 54 48 60 56 64C42 68 32 70 22 68Z" fill="#F8FAFC" stroke="#FBBF24" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedFlame = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7F1D1D" bg2="#EA580C" border="#FDBA74">
    <path d="M50 18C62 32 72 44 70 60C68 74 58 80 50 80C40 80 30 72 30 58C30 46 38 36 42 30C44 38 48 40 50 18Z" fill="#F97316" stroke="#FDE047" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M50 42C56 50 60 58 58 68C56 74 52 76 50 76C45 76 41 72 41 64C41 56 46 48 50 42Z" fill="#FEF08A" />
  </BadgeFrame>
);

const ThemedNest = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#451A03" bg2="#92400E" border="#FCD34D">
    <ellipse cx="42" cy="48" rx="9" ry="12" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2" />
    <ellipse cx="58" cy="48" rx="9" ry="12" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="2" />
    <path d="M22 52C22 70 78 70 78 52C68 58 32 58 22 52Z" fill="#B45309" stroke="#FDE68A" strokeWidth="2.5" />
  </BadgeFrame>
);

const ThemedPlume = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#115E59" bg2="#0D9488" border="#5EEAD4">
    <path d="M50 78V32" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="50" cy="40" rx="19" ry="24" fill="#10B981" stroke="#6EE7B7" strokeWidth="2" />
    <ellipse cx="50" cy="38" rx="12" ry="15" fill="#2563EB" />
    <circle cx="50" cy="36" r="6" fill="#0F172A" stroke="#FDE047" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedBolt = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#4338CA" border="#FDE047">
    <polygon points="56,16 30,52 48,52 42,84 72,44 54,44" fill="#FDE047" stroke="#FEF9C3" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedTrident = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0C4A6E" bg2="#0369A1" border="#38BDF8">
    <path d="M50 20V82M30 28V44C30 52 70 52 70 44V28" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="50,14 44,26 56,26" fill="#FEF08A" />
    <polygon points="30,22 25,32 35,32" fill="#FEF08A" />
    <polygon points="70,22 65,32 75,32" fill="#FEF08A" />
  </BadgeFrame>
);

const ThemedHammer = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#172554" bg2="#1E40AF" border="#93C5FD">
    <rect x="46" y="48" width="8" height="32" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
    <rect x="24" y="24" width="52" height="26" rx="5" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2.5" />
    <path d="M36 30L46 38L36 44M64 30L54 38L64 44" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedSun = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#78350F" bg2="#D97706" border="#FDE047">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <rect key={deg} x="47" y="16" width="6" height="12" rx="2" fill="#FDE047" transform={`rotate(${deg} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="18" fill="#FACC15" stroke="#FEF9C3" strokeWidth="3" />
  </BadgeFrame>
);

const ThemedHalo = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#581C87" bg2="#9333EA" border="#F0ABFC">
    <ellipse cx="50" cy="40" rx="26" ry="11" stroke="#FDE047" strokeWidth="6" fill="none" />
    <ellipse cx="50" cy="40" rx="20" ry="7" stroke="#FEF9C3" strokeWidth="2" fill="none" />
    <polygon points="50,54 55,66 68,66 57,74 61,84 50,77 39,84 43,74 32,66 45,66" fill="#FDE047" />
  </BadgeFrame>
);

const ThemedChakra = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7C2D12" bg2="#EA580C" border="#FBBF24">
    <circle cx="50" cy="50" r="24" stroke="#FDE047" strokeWidth="4" fill="#B45309" />
    {[0, 45, 90, 135].map((deg) => (
      <line key={deg} x1="50" y1="26" x2="50" y2="74" stroke="#FEF08A" strokeWidth="3" transform={`rotate(${deg} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="8" fill="#FEF08A" />
  </BadgeFrame>
);

const ThemedShield = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#1D4ED8" border="#93C5FD">
    <circle cx="50" cy="50" r="28" fill="#DC2626" stroke="#F8FAFC" strokeWidth="2" />
    <circle cx="50" cy="50" r="21" fill="#F8FAFC" />
    <circle cx="50" cy="50" r="15" fill="#DC2626" />
    <circle cx="50" cy="50" r="10" fill="#1D4ED8" />
    <polygon points="50,41 52.5,47 59,47 54,51 56,57 50,53.5 44,57 46,51 41,47 47.5,47" fill="#FFFFFF" />
  </BadgeFrame>
);

const ThemedReactor = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7F1D1D" bg2="#B91C1C" border="#38BDF8">
    <circle cx="50" cy="50" r="26" fill="#0F172A" stroke="#7DD3FC" strokeWidth="4" />
    <polygon points="32,37 68,37 50,70" fill="none" stroke="#E0F2FE" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="50" cy="49" r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedWeb = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#DC2626" border="#FCA5A5">
    <path d="M50 20V80M20 50H80M28 28L72 72M72 28L28 72" stroke="#F8FAFC" strokeWidth="2.5" opacity="0.85" />
    <polygon points="50,28 65,35 72,50 65,65 50,72 35,65 28,50 35,35" stroke="#F8FAFC" strokeWidth="2" fill="none" />
    <ellipse cx="50" cy="52" rx="7" ry="10" fill="#090D16" stroke="#F8FAFC" strokeWidth="1.5" />
    <circle cx="50" cy="40" r="4.5" fill="#090D16" stroke="#F8FAFC" strokeWidth="1.5" />
  </BadgeFrame>
);

const ThemedClaw = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1F103D" bg2="#3B0764" border="#C084FC">
    <path d="M26 24L40 76L34 78L20 26Z" fill="#E9D5FF" stroke="#A855F7" strokeWidth="2" />
    <path d="M44 20L58 80L50 82L38 22Z" fill="#F3E8FF" stroke="#C084FC" strokeWidth="2" />
    <path d="M62 24L76 76L70 78L56 26Z" fill="#E9D5FF" stroke="#A855F7" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedGauntlet = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#14532D" bg2="#15803D" border="#86EFAC">
    <rect x="30" y="34" width="40" height="34" rx="10" fill="#4ADE80" stroke="#DCFCE7" strokeWidth="2.5" />
    <line x1="40" y1="34" x2="40" y2="52" stroke="#14532D" strokeWidth="2.5" />
    <line x1="50" y1="34" x2="50" y2="52" stroke="#14532D" strokeWidth="2.5" />
    <line x1="60" y1="34" x2="60" y2="52" stroke="#14532D" strokeWidth="2.5" />
    <rect x="36" y="66" width="28" height="12" rx="4" fill="#22C55E" stroke="#DCFCE7" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedPortal = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#2E1065" bg2="#4C1D95" border="#FBBF24">
    <circle cx="50" cy="50" r="26" stroke="#F97316" strokeWidth="4" strokeDasharray="7 4" fill="none" />
    <polygon points="50,24 72,62 28,62" stroke="#FDE047" strokeWidth="2.5" fill="none" />
    <circle cx="50" cy="50" r="10" fill="#38BDF8" stroke="#FEF08A" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedHex = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#881337" bg2="#BE123C" border="#FDA4AF">
    <path d="M26 70L32 34L44 48L50 24L56 48L68 34L74 70" stroke="#FB7185" strokeWidth="5" fill="#F43F5E" strokeLinejoin="round" />
    <circle cx="50" cy="58" r="8" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedMatrix = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#1D4ED8" border="#60A5FA">
    <path d="M24 38H76L68 62H32L24 38Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
    <polygon points="50,30 62,50 50,70 38,50" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="6" fill="#FFFFFF" />
  </BadgeFrame>
);

const ThemedJet = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0F172A" bg2="#334155" border="#38BDF8">
    <polygon points="50,18 60,44 82,60 58,64 56,80 50,74 44,80 42,64 18,60 40,44" fill="#E2E8F0" stroke="#38BDF8" strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="50" cy="40" rx="4" ry="8" fill="#38BDF8" />
  </BadgeFrame>
);

const ThemedGear = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#422006" bg2="#713F12" border="#FACC15">
    {[0, 45, 90, 135].map((deg) => (
      <rect key={deg} x="45" y="20" width="10" height="60" rx="2" fill="#FACC15" transform={`rotate(${deg} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="20" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="8" fill="#18181B" />
  </BadgeFrame>
);

const ThemedBlaster = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#3B0764" bg2="#6B21A8" border="#E879F9">
    <rect x="22" y="42" width="40" height="16" rx="5" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
    <rect x="28" y="58" width="12" height="16" rx="3" fill="#475569" />
    <polygon points="62,50 82,38 76,50 82,62" fill="#F0ABFC" stroke="#FFFFFF" strokeWidth="1.5" />
  </BadgeFrame>
);

const ThemedCyber = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0C4A6E" bg2="#0F172A" border="#22D3EE">
    <rect x="34" y="24" width="32" height="54" rx="6" fill="#0891B2" stroke="#67E8F9" strokeWidth="3" />
    <rect x="42" y="18" width="16" height="6" rx="2" fill="#E0F2FE" />
    <polygon points="54,32 42,52 50,52 46,68 58,48 50,48" fill="#FEF08A" />
  </BadgeFrame>
);

const ThemedSpade = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0F172A" bg2="#1E293B" border="#FACC15">
    <path d="M50 22C34 38 24 46 24 58C24 66 32 70 40 68C44 67 47 64 47 64L42 78H58L53 64C53 64 56 67 60 68C68 70 76 66 76 58C76 46 66 38 50 22Z" fill="#F8FAFC" stroke="#FACC15" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedHeart = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7F1D1D" bg2="#991B1B" border="#FDA4AF">
    <path d="M50 76C50 76 22 58 22 39C22 29 30 23 39 23C45 23 49 27 50 31C51 27 55 23 61 23C70 23 78 29 78 39C78 58 50 76 50 76Z" fill="#F43F5E" stroke="#FFE4E6" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedClub = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#064E3B" bg2="#065F46" border="#6EE7B7">
    <circle cx="50" cy="34" r="12" fill="#34D399" stroke="#ECFDF5" strokeWidth="2" />
    <circle cx="35" cy="54" r="12" fill="#34D399" stroke="#ECFDF5" strokeWidth="2" />
    <circle cx="65" cy="54" r="12" fill="#34D399" stroke="#ECFDF5" strokeWidth="2" />
    <path d="M46 58L40 78H60L54 58" fill="#10B981" stroke="#ECFDF5" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedCardDiamond = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#1E3A8A" bg2="#1D4ED8" border="#93C5FD">
    <polygon points="50,20 74,50 50,80 26,50" fill="#EF4444" stroke="#FECACA" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedJoker = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#581C87" bg2="#7E22CE" border="#FDE047">
    <path d="M24 56C24 38 36 30 50 30C64 30 76 38 76 56L64 46L50 60L36 46L24 56Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="24" cy="58" r="5" fill="#F43F5E" />
    <circle cx="50" cy="64" r="5" fill="#38BDF8" />
    <circle cx="76" cy="58" r="5" fill="#34D399" />
    <rect x="30" y="70" width="40" height="8" rx="3" fill="#E879F9" />
  </BadgeFrame>
);

const ThemedOmnitrix = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#09090B" bg2="#14532D" border="#4ADE80">
    <circle cx="50" cy="50" r="28" fill="#18181B" stroke="#86EFAC" strokeWidth="4" />
    <circle cx="50" cy="50" r="21" fill="#22C55E" />
    <polygon points="30,32 70,32 50,50 70,68 30,68 50,50" fill="#18181B" stroke="#DCFCE7" strokeWidth="1.5" />
  </BadgeFrame>
);

const ThemedLaddoo = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7C2D12" bg2="#C2410C" border="#FDE047">
    <circle cx="38" cy="60" r="13" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
    <circle cx="62" cy="60" r="13" fill="#EA580C" stroke="#FEF08A" strokeWidth="2.5" />
    <circle cx="50" cy="41" r="14" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
    <circle cx="48" cy="36" r="3" fill="#DC2626" />
  </BadgeFrame>
);

const ThemedGada = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#78350F" bg2="#B45309" border="#FACC15">
    <line x1="50" y1="44" x2="50" y2="82" stroke="#FDE047" strokeWidth="7" strokeLinecap="round" />
    <circle cx="50" cy="36" r="19" fill="#FACC15" stroke="#FEF9C3" strokeWidth="3" />
    <circle cx="50" cy="36" r="7" fill="#DC2626" />
  </BadgeFrame>
);

const ThemedDorayaki = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0369A1" bg2="#0284C7" border="#7DD3FC">
    <ellipse cx="50" cy="58" rx="28" ry="14" fill="#D97706" stroke="#FDE68A" strokeWidth="2.5" />
    <ellipse cx="50" cy="51" rx="26" ry="8" fill="#7C2D12" />
    <ellipse cx="50" cy="44" rx="28" ry="14" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2.5" />
  </BadgeFrame>
);

const ThemedCopter = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#0C4A6E" bg2="#0369A1" border="#FDE047">
    <line x1="50" y1="38" x2="50" y2="74" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="50" cy="34" rx="32" ry="7" fill="#FDE047" stroke="#92400e" strokeWidth="2.5" />
    <circle cx="50" cy="74" r="8" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedDoor = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#831843" bg2="#BE185D" border="#FBCFE8">
    <rect x="30" y="20" width="40" height="60" rx="4" fill="#EC4899" stroke="#FDF2F8" strokeWidth="3" />
    <rect x="36" y="26" width="28" height="22" rx="2" fill="#F9A8D4" opacity="0.65" />
    <circle cx="62" cy="54" r="4" fill="#FDE047" />
  </BadgeFrame>
);

const ThemedOrb = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#713F12" bg2="#18181B" border="#FACC15">
    <circle cx="50" cy="50" r="26" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
    <path d="M24 50 A26 26 0 0 1 76 50 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="2.5" />
    <line x1="24" y1="50" x2="76" y2="50" stroke="#0F172A" strokeWidth="5" />
    <circle cx="50" cy="50" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
  </BadgeFrame>
);

const ThemedSamosa = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#7F1D1D" bg2="#991B1B" border="#FDE047">
    <polygon points="50,22 78,72 22,72" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" strokeLinejoin="round" />
    <path d="M40 52 L50 38 L60 56" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedChai = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#78350F" bg2="#92400E" border="#FDBA74">
    <rect x="32" y="42" width="32" height="32" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
    <path d="M64 48 C74 48, 74 64, 64 64" fill="none" stroke="#F8FAFC" strokeWidth="4" />
    <ellipse cx="48" cy="44" rx="14" ry="5" fill="#B45309" />
    <path d="M42 32 Q45 24 42 20 M54 32 Q57 24 54 20" fill="none" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedBadge = ({ className, theme }) => (
  <BadgeFrame className={className} theme={theme} bg1="#713F12" bg2="#B45309" border="#FDE047">
    <polygon points="50,18 59,38 80,41 64,56 68,78 50,67 32,78 36,56 20,41 41,38" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
    <circle cx="50" cy="52" r="9" fill="#DC2626" />
  </BadgeFrame>
);

const SYMBOL_COMPONENTS = {
  SKULL: SkullSymbol,
  SOMBRERO: SombreroSymbol,
  MARACAS: MaracasSymbol,
  TACO: TacoSymbol,
  CHILI: ChiliSymbol,
  A: PapelASymbol,
  K: PapelKSymbol,
  Q: PapelQSymbol,
  SCATTER: ScatterSymbol,
  WILD: WildSymbol,
  CROWN: ThemedCrown,
  FISH: ThemedFish,
  BELL: ThemedBell,
  YARN: ThemedYarn,
  MILK: ThemedMilk,
  TROPHY: ThemedTrophy,
  BONE: ThemedBone,
  PAW: ThemedPaw,
  COLLAR: ThemedCollar,
  BALL: ThemedBall,
  JEWEL: ThemedJewel,
  LOTUS: ThemedLotus,
  TUSK: ThemedTusk,
  DRUM: ThemedDrum,
  MOON: ThemedMoon,
  CRYSTAL: ThemedCrystal,
  FANG: ThemedFang,
  COMPASS: ThemedCompass,
  STAR: ThemedStar,
  FEATHER: ThemedFeather,
  WING: ThemedWing,
  FLAME: ThemedFlame,
  NEST: ThemedNest,
  PLUME: ThemedPlume,
  BOLT: ThemedBolt,
  TRIDENT: ThemedTrident,
  HAMMER: ThemedHammer,
  SUN: ThemedSun,
  HALO: ThemedHalo,
  CHAKRA: ThemedChakra,
  SHIELD: ThemedShield,
  REACTOR: ThemedReactor,
  WEB: ThemedWeb,
  CLAW: ThemedClaw,
  GAUNTLET: ThemedGauntlet,
  PORTAL: ThemedPortal,
  HEX: ThemedHex,
  MATRIX: ThemedMatrix,
  JET: ThemedJet,
  GEAR: ThemedGear,
  BLASTER: ThemedBlaster,
  CYBER: ThemedCyber,
  SPADE: ThemedSpade,
  HEART: ThemedHeart,
  CLUB: ThemedClub,
  CARD_DIAMOND: ThemedCardDiamond,
  JOKER: ThemedJoker,
  OMNITRIX: ThemedOmnitrix,
  LADDOO: ThemedLaddoo,
  GADA: ThemedGada,
  DORAYAKI: ThemedDorayaki,
  COPTER: ThemedCopter,
  DOOR: ThemedDoor,
  ORB: ThemedOrb,
  SAMOSA: ThemedSamosa,
  CHAI: ThemedChai,
  BADGE: ThemedBadge
};

export default function PinataSymbolIcon({ symbol, game = null, className = "w-full h-full drop-shadow-[0_3px_7px_rgba(0,0,0,0.85)]" }) {
  const isThemedGame = Boolean(game && game.id !== 'pinata-wins');
  if (isThemedGame) {
    if (symbol === 'A' || symbol === 'K' || symbol === 'Q') {
      return <ThemedRankTile letter={symbol} game={game} className={className} />;
    }
    if (symbol === 'WILD') {
      return <ThemedWildToken game={game} className={className} />;
    }
    if (symbol === 'SCATTER') {
      return <ThemedScatterToken game={game} className={className} />;
    }
  }

  const theme = isThemedGame ? getGameThemeColors(game) : null;
  const Component = SYMBOL_COMPONENTS[symbol] || SkullSymbol;
  return <Component className={className} theme={theme} />;
}
