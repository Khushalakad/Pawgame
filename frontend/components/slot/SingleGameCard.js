'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import Card3D from '@/components/Card3D';
import CardBackdrop3D from './CardBackdrop3D';
import Character3DModel from './Character3DModel';
import HotFireBadge from './HotFireBadge';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';

const CARD_PATTERN_STYLES = {
  'diag-stripes': {
    backgroundImage:
      'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 14px)'
  },
  'royal-dots': {
    backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1.2px, transparent 1.2px)',
    backgroundSize: '14px 14px'
  },
  'hex-grid': {
    backgroundImage:
      'linear-gradient(30deg, rgba(255,255,255,0.05) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.05) 87.5%), linear-gradient(150deg, rgba(255,255,255,0.05) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.05) 87.5%)',
    backgroundSize: '18px 30px'
  },
  'circuit-lines': {
    backgroundImage:
      'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
    backgroundSize: '16px 16px'
  },
  'sun-rays': {
    backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 25%, rgba(255,255,255,0.07) 0deg 10deg, transparent 10deg 22deg)'
  },
  'card-suits': {
    backgroundImage:
      'repeating-linear-gradient(-45deg, rgba(251,191,36,0.07) 0px, rgba(251,191,36,0.07) 1px, transparent 1px, transparent 16px)'
  }
};

function getInitialJackpotSeed(tableCode, isMainShowcase) {
  if (isMainShowcase) return 1760552;
  const num = Math.max(1, Number(String(tableCode || '').replace(/\D/g, '')) || 1);
  return 720000 + num * 23417;
}

/**
 * SingleGameCard Component (Borderless Video-Matched Arcade Poster)
 * Matches the reference screenshot & video:
 * - No heavy card box border; character art & emblems float cleanly above rich scenic glow
 * - Animated burning fire + HOT badge at top-left (ease-in-out flickering flames)
 * - Floating live JACKPOT pill on featured/jackpot cards
 * - Bottom-left glossy heart coin icon + stylized 3D metallic title lockup
 */
export default function SingleGameCard({ game = GAMES_CATALOG[0] }) {
  const { openGame } = useSlotGame();
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(game.id === 'pinata-wins');

  const isMainShowcase = game.id === 'pinata-wins';
  const num = Math.max(1, Number(String(game.tableCode || '').replace(/\D/g, '')) || 1);
  const showHotBadge = isMainShowcase || num % 2 === 1 || num % 5 === 2;
  const showNewBadge = !showHotBadge && (game.category === 'Cartoon Stars' || num % 4 === 0);
  const showJackpotPill = isMainShowcase || num % 3 === 1;

  const [jackpotTick, setJackpotTick] = useState(() => getInitialJackpotSeed(game.tableCode, isMainShowcase));

  useEffect(() => {
    if (!showJackpotPill) return;
    const timer = setInterval(() => {
      setJackpotTick((prev) => prev + (isMainShowcase ? 9 : (num % 6) + 2));
    }, 1700 + (num % 4) * 320);
    return () => clearInterval(timer);
  }, [showJackpotPill, isMainShowcase, num]);

  const cardTheme = game.theme?.card || GAMES_CATALOG[0].theme.card;
  const backdropMode = game.backdropMode || 'rings';
  const patternStyle = CARD_PATTERN_STYLES[game.cardPattern] || CARD_PATTERN_STYLES['royal-dots'];

  const handleLaunch = (e) => {
    if (e) e.stopPropagation();
    openGame(game.id);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full pt-3.5 pl-2 pb-1 select-none"
    >
      <Card3D
        maxTilt={7}
        overflowHidden={false}
        customStyle={{
          boxShadow: isHovered
            ? cardTheme.hoverGlowCss || '0 14px 32px rgba(251, 191, 36, 0.45)'
            : '0 10px 22px rgba(0, 0, 0, 0.55)'
        }}
        className="group relative aspect-[3/4] w-full rounded-2xl border-0 bg-transparent hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
      >
        {/* Clipped Background Artwork & Ambient Fire Glow (No heavy outer border!) */}
        <div
          onClick={handleLaunch}
          style={{ background: cardTheme.bgCss }}
          className="relative h-full w-full rounded-2xl overflow-hidden shadow-inner"
        >
          {/* Subtle Ambient Geometric Pattern */}
          <div className="pointer-events-none absolute inset-0 opacity-85" style={patternStyle} />

          {/* Warm Radial Backlight Behind Hero Subject */}
          <div
            className="pointer-events-none absolute inset-0 opacity-75 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${cardTheme.borderHex || 'rgba(251,191,36,0.45)'} 0%, transparent 68%)`
            }}
          />

          {/* Hero Character Artwork (Photo Render or Live 3D Sculpted Rig) */}
          {game.bgImage ? (
            <img
              src={game.bgImage}
              alt={`${game.animalName} 3D character`}
              className="absolute inset-0 h-full w-full object-cover object-top scale-[1.03] group-hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          ) : (
            <div className="absolute inset-x-0 top-0 bottom-7 flex items-center justify-center">
              <div className="w-[96%] h-[96%] drop-shadow-[0_12px_22px_rgba(0,0,0,0.95)] group-hover:scale-110 transition-transform duration-500 ease-in-out">
                <Character3DModel animal={game.animal} isHovered={isHovered} className="w-full h-full" />
              </div>
            </div>
          )}

          {/* Live 3D Ring & Sparkle Backdrop */}
          <CardBackdrop3D animal={game.animal} backdropMode={backdropMode} isHovered={isHovered} />

          {/* Ambient Animated Bottom Fire / Ember Glow for Hot Cards */}
          {showHotBadge && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-60 animate-fire-inner"
              style={{
                background: 'radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.55) 0%, rgba(239,68,68,0.18) 45%, transparent 78%)'
              }}
            />
          )}

          {/* Smooth Dark Foreground Vignette for Crisp 3D Title Pop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0) 42%, rgba(4,12,9,0.72) 76%, rgba(2,8,6,0.95) 100%)'
            }}
          />

          {/* Stylized 3D Metallic Title Typography (matches reference card posters) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center text-center px-1.5 pb-2 sm:px-2 sm:pb-2.5">
            <h2
              className="font-serif font-black uppercase tracking-tight leading-[1.04] text-sm sm:text-base md:text-[17px] lg:text-lg line-clamp-2"
              style={{
                background: isMainShowcase
                  ? 'linear-gradient(180deg, #fef9c3 0%, #fbbf24 52%, #ea580c 100%)'
                  : `linear-gradient(180deg, #ffffff 0%, ${cardTheme.accentTextHex || '#fde68a'} 65%, #f59e0b 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 0 rgba(0,0,0,0.98)) drop-shadow(0 4px 8px rgba(0,0,0,0.9))'
              }}
            >
              {game.displayName}
            </h2>
            <span className="mt-0.5 text-[11px] sm:text-xs lg:text-[13px] font-mono font-bold text-amber-200/95 tracking-wide truncate max-w-[92%]">
              {game.icon}{' '}
              {game.engineType === 'card-table'
                ? 'Card Table'
                : game.gameType === 'Card-Based'
                ? 'Card Spin'
                : game.category}
            </span>
          </div>

          {/* Subtle Diagonal Shimmer Sweep */}
          <div className="pointer-events-none absolute -inset-full bg-gradient-to-r from-transparent via-white/15 to-transparent rotate-12 translate-x-[-60%] group-hover:translate-x-[60%] transition-transform duration-700" />
        </div>

        {/* FLOATING TOP-LEFT: Animated Burning Fire + HOT Tag or NEW Tag (legible on phones & laptops!) */}
        {showHotBadge && <HotFireBadge className="absolute -top-3.5 -left-2 sm:-top-4 sm:-left-2.5 z-30" />}

        {showNewBadge && (
          <span className="pointer-events-none absolute -top-2.5 -left-1 z-30 inline-flex items-center rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 px-2.5 py-0.5 sm:px-3 text-xs sm:text-sm lg:text-[15px] font-black uppercase tracking-wider text-slate-950 shadow-[0_3px_10px_rgba(74,222,128,0.85)] animate-hot-tag">
            NEW
          </span>
        )}

        {/* FLOATING TOP-RIGHT: Live JACKPOT Emerald-Gold Plaque */}
        {showJackpotPill && (
          <div
            onClick={handleLaunch}
            className="absolute -top-2.5 right-0.5 z-30 flex flex-col items-center rounded-lg bg-gradient-to-b from-[#0b4f3a] to-[#042319] px-2 py-0.5 shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <span className="text-[10px] sm:text-[11px] lg:text-xs font-black uppercase tracking-wider text-amber-300 leading-none">
              JACKPOT
            </span>
            <span
              suppressHydrationWarning
              className="text-[11px] sm:text-[13px] lg:text-sm font-mono font-black text-yellow-200 leading-tight"
            >
              {jackpotTick.toLocaleString('en-IN')}
            </span>
          </div>
        )}

        {/* FLOATING BOTTOM-LEFT: Glossy Gold Love/Heart Favorite Coin */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite((prev) => !prev);
          }}
          aria-label={`Favorite ${game.displayName}`}
          className="absolute -bottom-1.5 -left-1.5 z-30 flex h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 items-center justify-center rounded-full bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-600 shadow-[0_3px_10px_rgba(0,0,0,0.9)] hover:scale-110 active:scale-95 transition cursor-pointer"
        >
          <span className={`text-xs sm:text-sm lg:text-base leading-none ${isFavorite ? 'scale-105' : 'opacity-75 grayscale'}`}>
            ❤️
          </span>
        </button>
      </Card3D>
    </div>
  );
}
