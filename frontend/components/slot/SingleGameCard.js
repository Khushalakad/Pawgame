'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import Card3D from '@/components/Card3D';
import CornerRoaringLion from './CornerRoaringLion';
import CardBackdrop3D from './CardBackdrop3D';
import { CharacterPortraitSvg } from './AnimalSvgBody';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';

/**
 * SingleGameCard Component
 * Distinct animal-themed card featuring:
 * - Live 60fps 3D canvas graphics (rotating 3D rings, spinning crystals, depth particles)
 * - Unobscured 3D animated character hero banner at top of card
 * - Animated 4-legged SVG animal in top-left corner circle
 * - Per-animal color gradient, glow, and essential game details
 */
export default function SingleGameCard({ game = GAMES_CATALOG[0] }) {
  const { openGame, freeSpinsQuantity } = useSlotGame();
  const [isHovered, setIsHovered] = useState(false);
  const cardTheme = game.theme?.card || GAMES_CATALOG[0].theme.card;
  const particles = game.particles || ['✨', '🪙', '⭐'];

  const handleLaunch = (e) => {
    if (e) e.stopPropagation();
    openGame(game.id);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-[300px] sm:w-[300px] pt-4 pl-3 select-none"
    >
      <Card3D
        maxTilt={8}
        overflowHidden={false}
        customStyle={{
          background: cardTheme.bgCss,
          borderColor: cardTheme.borderHex,
          boxShadow: isHovered ? cardTheme.hoverGlowCss : cardTheme.glowCss
        }}
        className={`group relative h-full rounded-[24px] border-2 ${cardTheme.shell} p-4 sm:p-5 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer`}
      >
        {/* Small Articulated Animated Animal at Top-Left Corner */}
        <CornerRoaringLion
          animal={game.animal}
          roarLabel={game.soundLabel}
          cardTheme={cardTheme}
          isHovered={isHovered}
        />

        {/* Full-Card 3D Canvas Graphics & Animated Ambient Layer */}
        <div className="pointer-events-none absolute inset-0 rounded-[22px] overflow-hidden">
          {/* Top-half 3D character art blending smoothly into deep card theme */}
          {game.bgImage ? (
            <img
              src={game.bgImage}
              alt={`${game.animalName} 3D character`}
              className="absolute inset-x-0 top-0 w-full h-56 object-cover object-center opacity-85 group-hover:opacity-100 animate-card-backdrop-float transition-opacity duration-500"
            />
          ) : (
            <div className="absolute inset-x-0 top-1 h-48 flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-105 animate-card-backdrop-float transition-all duration-500">
              <div className="w-40 h-40">
                <CharacterPortraitSvg
                  animal={game.animal}
                  idPrefix={`card-${game.id}`}
                  className="w-full h-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.85)]"
                />
              </div>
            </div>
          )}

          {/* Theme Vignette keeping top 3D showcase clear & lower text legible */}
          <div
            className="absolute inset-0"
            style={{ background: cardTheme.backdropOverlayCss }}
          />

          {/* Live 60fps 3D Rotating Portal Rings, Crystals & Depth Particles */}
          <CardBackdrop3D animal={game.animal} isHovered={isHovered} />

          {/* Floating Species-Specific Animated Badges */}
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className="absolute text-sm sm:text-base animate-card-particle drop-shadow"
              style={{
                left: `${12 + ((idx * 19) % 74)}%`,
                top: `${10 + ((idx * 17) % 52)}%`,
                animationDelay: `${idx * 650}ms`,
                animationDuration: `${3000 + (idx % 3) * 700}ms`
              }}
            >
              {particles[idx % particles.length]}
            </span>
          ))}

          {/* Subtle Shimmer Sweep */}
          <div className={`absolute -inset-full bg-gradient-to-r from-transparent ${cardTheme.shimmer} to-transparent rotate-12 translate-x-[-60%] group-hover:translate-x-[60%] transition-transform duration-1000`} />
        </div>

        <div onClick={handleLaunch} className="relative z-10 flex flex-col items-center text-center h-full">
          {/* Dedicated 3D Character Window Spacer (leaves 3D art + 3D rings unobscured) */}
          <div className="w-full h-28 flex items-end justify-end pb-1">
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase tracking-widest border backdrop-blur-md shadow-md"
              style={{
                backgroundColor: 'rgba(0,0,0,0.6)',
                borderColor: cardTheme.borderHex,
                color: cardTheme.accentTextHex
              }}
            >
              {game.icon} {game.animalName}
            </span>
          </div>

          <h2 className={`text-lg font-serif font-black tracking-tight ${cardTheme.titleText} uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]`}>
            {game.displayName}
          </h2>

          {/* Concise Game Information */}
          <p className="text-xs text-slate-100/95 font-sans mt-1 leading-relaxed min-h-[36px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            {game.description}
          </p>

          {/* Essential Info Summary */}
          <div className={`w-full my-3.5 rounded-xl border ${cardTheme.infoBox} backdrop-blur-md p-3 font-mono text-xs space-y-1.5 shadow-inner`}>
            <div className="flex items-center justify-between">
              <span className="text-slate-200/85">Bet Limit</span>
              <span className="font-bold text-white">
                {(game.minBet || 10).toLocaleString()} &ndash; {(game.maxBet || 5000).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-200/85">Free Spins</span>
              <span className={`font-bold ${cardTheme.titleText}`}>{freeSpinsQuantity} Bonus Spins</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-200/85">Max Multiplier</span>
              <span className="font-bold text-emerald-300">Up to {game.maxMultiplier || '100×'}</span>
            </div>
          </div>

          {/* Play Button */}
          <button
            onClick={handleLaunch}
            style={{ background: cardTheme.btnBgCss, borderColor: cardTheme.borderHex }}
            className={`mt-auto group/btn w-full py-2.5 px-4 rounded-xl border-2 ${cardTheme.playBtn} font-sans font-black text-xs sm:text-sm uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg`}
          >
            <span>PLAY NOW</span>
            <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
          </button>
        </div>
      </Card3D>
    </div>
  );
}
