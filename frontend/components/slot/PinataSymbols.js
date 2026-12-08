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

function BadgeFrame({ className, bg1, bg2, border, children }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <rect x="8" y="8" width="84" height="84" rx="22" fill={bg1} stroke={border} strokeWidth="4" />
      <rect x="14" y="14" width="72" height="72" rx="17" fill={bg2} opacity="0.7" />
      {children}
    </svg>
  );
}

const ThemedCrown = ({ className }) => (
  <BadgeFrame className={className} bg1="#78350F" bg2="#92400E" border="#FBBF24">
    <path d="M22 68L26 36L40 50L50 28L60 50L74 36L78 68H22Z" fill="#FDE047" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="22" y="68" width="56" height="9" rx="3" fill="#F59E0B" />
    <circle cx="50" cy="54" r="5" fill="#EF4444" />
    <circle cx="35" cy="58" r="3.5" fill="#10B981" />
    <circle cx="65" cy="58" r="3.5" fill="#3B82F6" />
  </BadgeFrame>
);

const ThemedFish = ({ className }) => (
  <BadgeFrame className={className} bg1="#064E3B" bg2="#047857" border="#34D399">
    <path d="M68 50C68 62 54 70 40 66C28 62 22 50 22 50C22 50 28 38 40 34C54 30 68 38 68 50Z" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2.5" />
    <path d="M66 50L82 36V64L66 50Z" fill="#F97316" stroke="#FEF08A" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="34" cy="46" r="3.5" fill="#1E293B" />
    <circle cx="33" cy="45" r="1.2" fill="#FFFFFF" />
    <path d="M44 40C48 45 48 55 44 60" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedBell = ({ className }) => (
  <BadgeFrame className={className} bg1="#713F12" bg2="#854D0E" border="#FDE047">
    <path d="M50 22C36 22 30 34 30 52L23 66H77L70 52C70 34 64 22 50 22Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="50" cy="72" r="6" fill="#F97316" />
    <circle cx="50" cy="20" r="4.5" fill="#FEF08A" />
  </BadgeFrame>
);

const ThemedYarn = ({ className }) => (
  <BadgeFrame className={className} bg1="#115E59" bg2="#0F766E" border="#2DD4BF">
    <circle cx="48" cy="50" r="24" fill="#10B981" stroke="#A7F3D0" strokeWidth="2.5" />
    <path d="M30 42C42 36 58 40 68 50M28 54C42 46 56 52 68 60M36 32C46 42 54 58 58 70" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
    <path d="M68 62C76 68 78 76 70 80" stroke="#34D399" strokeWidth="4" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedMilk = ({ className }) => (
  <BadgeFrame className={className} bg1="#1E3A8A" bg2="#1D4ED8" border="#93C5FD">
    <ellipse cx="50" cy="58" rx="26" ry="15" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
    <ellipse cx="50" cy="52" rx="21" ry="8" fill="#E0F2FE" />
    <path d="M32 58C32 68 68 68 68 58V67C68 76 32 76 32 67V58Z" fill="#38BDF8" />
  </BadgeFrame>
);

const ThemedTrophy = ({ className }) => (
  <BadgeFrame className={className} bg1="#78350F" bg2="#B45309" border="#FCD34D">
    <path d="M32 26H68V44C68 56 60 63 50 63C40 63 32 56 32 44V26Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="2.5" />
    <path d="M32 30H22C22 42 26 48 33 48M68 30H78C78 42 74 48 67 48" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
    <rect x="45" y="62" width="10" height="12" fill="#F59E0B" />
    <rect x="35" y="73" width="30" height="7" rx="2" fill="#FDE047" />
  </BadgeFrame>
);

const ThemedBone = ({ className }) => (
  <BadgeFrame className={className} bg1="#451A03" bg2="#78350F" border="#FBBF24">
    <g transform="rotate(-25 50 50)">
      <rect x="28" y="43" width="44" height="14" rx="5" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="2" />
      <circle cx="27" cy="42" r="7" fill="#FEF3C7" />
      <circle cx="27" cy="58" r="7" fill="#FEF3C7" />
      <circle cx="73" cy="42" r="7" fill="#FEF3C7" />
      <circle cx="73" cy="58" r="7" fill="#FEF3C7" />
    </g>
  </BadgeFrame>
);

const ThemedPaw = ({ className }) => (
  <BadgeFrame className={className} bg1="#7C2D12" bg2="#9A3412" border="#FDBA74">
    <ellipse cx="50" cy="60" rx="16" ry="13" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2" />
    <circle cx="31" cy="42" r="6" fill="#FBBF24" />
    <circle cx="43" cy="33" r="6" fill="#FBBF24" />
    <circle cx="57" cy="33" r="6" fill="#FBBF24" />
    <circle cx="69" cy="42" r="6" fill="#FBBF24" />
  </BadgeFrame>
);

const ThemedCollar = ({ className }) => (
  <BadgeFrame className={className} bg1="#881337" bg2="#9F1239" border="#FDA4AF">
    <ellipse cx="50" cy="46" rx="24" ry="15" stroke="#FB7185" strokeWidth="9" fill="none" />
    <circle cx="50" cy="65" r="8" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedBall = ({ className }) => (
  <BadgeFrame className={className} bg1="#14532D" bg2="#166534" border="#86EFAC">
    <circle cx="50" cy="50" r="24" fill="#A3E635" stroke="#ECFCCB" strokeWidth="2.5" />
    <path d="M32 34C42 42 42 58 32 66M68 34C58 42 58 58 68 66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedJewel = ({ className }) => (
  <BadgeFrame className={className} bg1="#064E3B" bg2="#065F46" border="#6EE7B7">
    <polygon points="34,26 66,26 78,44 50,76 22,44" fill="#10B981" stroke="#A7F3D0" strokeWidth="3" strokeLinejoin="round" />
    <polygon points="34,26 66,26 58,44 42,44" fill="#6EE7B7" opacity="0.7" />
    <polygon points="42,44 58,44 50,76" fill="#059669" />
  </BadgeFrame>
);

const ThemedLotus = ({ className }) => (
  <BadgeFrame className={className} bg1="#701A75" bg2="#86198F" border="#F0ABFC">
    <path d="M50 24C42 36 42 56 50 68C58 56 58 36 50 24Z" fill="#FDE047" />
    <path d="M50 68C36 62 28 46 32 32C42 38 48 52 50 68Z" fill="#F472B6" />
    <path d="M50 68C64 62 72 46 68 32C58 38 52 52 50 68Z" fill="#F472B6" />
    <path d="M24 68H76" stroke="#34D399" strokeWidth="5" strokeLinecap="round" />
  </BadgeFrame>
);

const ThemedTusk = ({ className }) => (
  <BadgeFrame className={className} bg1="#164E63" bg2="#155E75" border="#67E8F9">
    <path d="M30 70C28 48 44 30 72 26C58 40 50 56 52 72L30 70Z" fill="#FEFCE8" stroke="#FDE68A" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="27" y="64" width="27" height="9" rx="3" fill="#F59E0B" />
  </BadgeFrame>
);

const ThemedDrum = ({ className }) => (
  <BadgeFrame className={className} bg1="#7F1D1D" bg2="#991B1B" border="#FCA5A5">
    <ellipse cx="50" cy="36" rx="24" ry="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
    <path d="M26 36V64C26 70 74 70 74 64V36" fill="#DC2626" stroke="#FBBF24" strokeWidth="3" />
    <path d="M28 40L40 66L50 42L60 66L72 40" stroke="#FDE047" strokeWidth="2.5" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedMoon = ({ className }) => (
  <BadgeFrame className={className} bg1="#0F172A" bg2="#1E293B" border="#7DD3FC">
    <path d="M58 24C42 26 30 39 30 54C30 68 42 78 58 76C45 70 40 56 44 43C47 33 52 27 58 24Z" fill="#FDE047" stroke="#FEF9C3" strokeWidth="2.5" />
    <circle cx="66" cy="38" r="4" fill="#38BDF8" />
    <circle cx="72" cy="54" r="2.5" fill="#BAE6FD" />
  </BadgeFrame>
);

const ThemedCrystal = ({ className }) => (
  <BadgeFrame className={className} bg1="#0C4A6E" bg2="#0369A1" border="#38BDF8">
    <polygon points="50,18 68,42 60,78 40,78 32,42" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="50" y1="18" x2="50" y2="78" stroke="#BAE6FD" strokeWidth="2" />
  </BadgeFrame>
);

const ThemedFang = ({ className }) => (
  <BadgeFrame className={className} bg1="#1E1B4B" bg2="#312E81" border="#A5B4FC">
    <path d="M32 26L44 74L48 26H32Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
    <path d="M52 26L56 74L68 26H52Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
  </BadgeFrame>
);

const ThemedCompass = ({ className }) => (
  <BadgeFrame className={className} bg1="#1E293B" bg2="#334155" border="#FBBF24">
    <circle cx="50" cy="50" r="24" fill="#0F172A" stroke="#FBBF24" strokeWidth="3.5" />
    <polygon points="50,28 56,50 50,46 44,50" fill="#EF4444" />
    <polygon points="50,72 56,50 50,54 44,50" fill="#38BDF8" />
    <circle cx="50" cy="50" r="3.5" fill="#FDE047" />
  </BadgeFrame>
);

const ThemedStar = ({ className }) => (
  <BadgeFrame className={className} bg1="#0F172A" bg2="#1E3A8A" border="#60A5FA">
    <polygon
      points="50,20 57,40 78,40 61,53 67,74 50,61 33,74 39,53 22,40 43,40"
      fill="#38BDF8"
      stroke="#E0F2FE"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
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
  STAR: ThemedStar
};

// Compact data-driven themed symbol registry for Birds, Gods, Hero Legends, Mecha & Card Suits
const EXTRA_GLYPH_META = {
  FEATHER: { bg1: '#064e3b', bg2: '#059669', border: '#6ee7b7', glyph: '🪶', ring: '#a7f3d0' },
  WING: { bg1: '#1e3a8a', bg2: '#0284c7', border: '#7dd3fc', glyph: '🦅', ring: '#bae6fd' },
  FLAME: { bg1: '#7f1d1d', bg2: '#ea580c', border: '#fdba74', glyph: '🔥', ring: '#fed7aa' },
  NEST: { bg1: '#451a03', bg2: '#92400e', border: '#fcd34d', glyph: '🥚', ring: '#fef08a' },
  PLUME: { bg1: '#115e59', bg2: '#0d9488', border: '#5eead4', glyph: '🦚', ring: '#99f6e4' },
  BOLT: { bg1: '#1e3a8a', bg2: '#4338ca', border: '#fde047', glyph: '⚡', ring: '#fef08a' },
  TRIDENT: { bg1: '#0c4a6e', bg2: '#0369a1', border: '#38bdf8', glyph: '🔱', ring: '#bae6fd' },
  HAMMER: { bg1: '#312e81', bg2: '#4f46e5', border: '#93c5fd', glyph: '🔨', ring: '#dbeafe' },
  SUN: { bg1: '#78350f', bg2: '#d97706', border: '#fde047', glyph: '☀️', ring: '#fef9c3' },
  HALO: { bg1: '#581c87', bg2: '#9333ea', border: '#f0abfc', glyph: '👑', ring: '#fae8ff' },
  CHAKRA: { bg1: '#7c2d12', bg2: '#ea580c', border: '#fbbf24', glyph: '☸️', ring: '#fde68a' },
  SHIELD: { bg1: '#1e3a8a', bg2: '#dc2626', border: '#93c5fd', glyph: '🛡️', ring: '#e0f2fe' },
  REACTOR: { bg1: '#7f1d1d', bg2: '#b91c1c', border: '#38bdf8', glyph: '💠', ring: '#bae6fd' },
  WEB: { bg1: '#881337', bg2: '#1d4ed8', border: '#fda4af', glyph: '🕸️', ring: '#ffe4e6' },
  CLAW: { bg1: '#311042', bg2: '#6b21a8', border: '#c084fc', glyph: '🐾', ring: '#f3e8ff' },
  GAUNTLET: { bg1: '#14532d', bg2: '#15803d', border: '#86efac', glyph: '✊', ring: '#dcfce7' },
  PORTAL: { bg1: '#4c1d95', bg2: '#be185d', border: '#fbbf24', glyph: '🌀', ring: '#fde68a' },
  HEX: { bg1: '#881337', bg2: '#be123c', border: '#fda4af', glyph: '🔮', ring: '#ffe4e6' },
  MATRIX: { bg1: '#1e3a8a', bg2: '#dc2626', border: '#60a5fa', glyph: '🤖', ring: '#dbeafe' },
  JET: { bg1: '#0f172a', bg2: '#334155', border: '#38bdf8', glyph: '✈️', ring: '#bae6fd' },
  GEAR: { bg1: '#713f12', bg2: '#a16207', border: '#facc15', glyph: '⚙️', ring: '#fef08a' },
  BLASTER: { bg1: '#3b0764', bg2: '#6b21a8', border: '#e879f9', glyph: '⚡', ring: '#fae8ff' },
  CYBER: { bg1: '#0c4a6e', bg2: '#0f172a', border: '#22d3ee', glyph: '🔋', ring: '#cffafe' },
  SPADE: { bg1: '#0f172a', bg2: '#1e293b', border: '#facc15', glyph: '♠️', ring: '#fde68a' },
  HEART: { bg1: '#7f1d1d', bg2: '#991b1b', border: '#fda4af', glyph: '♥️', ring: '#ffe4e6' },
  CLUB: { bg1: '#064e3b', bg2: '#065f46', border: '#6ee7b7', glyph: '♣️', ring: '#a7f3d0' },
  CARD_DIAMOND: { bg1: '#1e3a8a', bg2: '#1d4ed8', border: '#93c5fd', glyph: '♦️', ring: '#dbeafe' },
  JOKER: { bg1: '#581c87', bg2: '#7e22ce', border: '#fde047', glyph: '🃏', ring: '#fef08a' }
};

function ExtraGlyphBadge({ meta, className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <rect x="8" y="8" width="84" height="84" rx="22" fill={meta.bg1} stroke={meta.border} strokeWidth="4" />
      <rect x="14" y="14" width="72" height="72" rx="17" fill={meta.bg2} opacity="0.82" />
      <circle cx="50" cy="50" r="28" fill={meta.bg1} stroke={meta.ring} strokeWidth="2.5" opacity="0.9" />
      <text x="50" y="53" textAnchor="middle" dominantBaseline="central" fontSize="38">
        {meta.glyph}
      </text>
    </svg>
  );
}

export default function PinataSymbolIcon({ symbol, className = "w-full h-full" }) {
  const extra = EXTRA_GLYPH_META[symbol];
  if (extra) {
    return <ExtraGlyphBadge meta={extra} className={className} />;
  }
  const Component = SYMBOL_COMPONENTS[symbol] || SkullSymbol;
  return <Component className={className} />;
}
