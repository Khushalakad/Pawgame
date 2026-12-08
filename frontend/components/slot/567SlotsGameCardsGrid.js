/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import Card3D from '@/components/Card3D';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';

/**
 * 567SLOTS 4x2 Authentic Game Cards Grid
 * Displays all games in the 567SLOTS style:
 * - 4x2 grid with rich artwork
 * - Golden border, dark vignette bottom with neon title
 * - 1-Click Game Launch: Clicking any card opens the game immediately!
 */
export default function SlotsGameCardsGrid({ isCompact = false }) {
  const { openGame, activeGameId, isGameOpen } = useSlotGame();

  // 8 Official 567Slots Card IDs
  const officialCardIds = [
    'rummy',
    'teenpatti',
    'texas-poker',
    'domino',
    'ludo',
    'dragon-tiger',
    'ander-bahar',
    'seven-up-down'
  ];

  const officialGames = officialCardIds
    .map((id) => GAMES_CATALOG.find((g) => g.id === id))
    .filter(Boolean);

  const featuredSlots = GAMES_CATALOG.filter(
    (g) => g.id === 'pinata-wins' || g.id === 'spin-royale'
  );

  return (
    <section className="relative w-full max-w-5xl mx-auto my-6 px-2 sm:px-4">
      {/* SECTION 1: FEATURED PLAYABLE REAL-TIME SLOTS (Piñata Wins & Spin Royale) */}
      {!isCompact && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border border-amber-400/50 bg-amber-950/60 text-[10px] sm:text-xs font-mono font-bold uppercase text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>FEATURED CASINO SLOTS &bull; CLICK TO PLAY</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-serif font-black text-white uppercase tracking-tight mt-1">
                TOP ARCADE <span className="text-amber-400">SLOT MACHINES</span>
              </h2>
            </div>
            <span className="text-xs font-mono text-emerald-400 hidden sm:inline">
              ⚡ 60FPS Continuous Reels
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {featuredSlots.map((game) => {
              const isSelected = activeGameId === game.id && isGameOpen;
              const isPinata = game.id === 'pinata-wins';

              return (
                <Card3D
                  key={game.id}
                  maxTilt={5}
                  className={`group relative overflow-hidden rounded-[25px] border-2 transition-all duration-300 cursor-pointer p-4 sm:p-5 shadow-2xl ${
                    isPinata
                      ? 'border-amber-400/80 bg-gradient-to-b from-[#003c3b] via-[#09332f] to-[#042622] hover:border-amber-300 hover:shadow-[0_0_35px_rgba(251,191,36,0.5)]'
                      : 'border-emerald-400/80 bg-gradient-to-b from-[#003c3b] via-[#09332f] to-[#042622] hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(6,182,212,0.4)]'
                  } ${isSelected ? 'ring-4 ring-amber-400/90 shadow-[0_0_45px_rgba(251,191,36,0.7)]' : ''}`}
                >
                  <div
                    onClick={() => openGame(game.id)}
                    className="flex flex-col h-full justify-between"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border-2 border-amber-400/60 bg-amber-950/70 text-3xl shadow-inner group-hover:scale-110 transition-transform">
                          <span>{game.icon}</span>
                        </div>
                        <div>
                          <h3 className="font-serif font-black text-lg sm:text-xl text-white group-hover:text-amber-300 transition-colors">
                            {game.title}
                          </h3>
                          <span className="text-[11px] font-mono text-emerald-400 font-bold block">
                            {game.genre} &bull; {game.rtp}
                          </span>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/50 shadow">
                        {game.badge}
                      </span>
                    </div>

                    <p className="text-xs font-sans text-slate-300 line-clamp-2 my-2 leading-relaxed">
                      {game.description}
                    </p>

                    <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                        <span>Min: {game.minBet}🪙</span>
                        <span>&bull;</span>
                        <span className="text-amber-300 font-bold">15 Free Spins Bonus</span>
                      </div>
                      <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-lime-500 to-emerald-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow group-hover:brightness-110 transition">
                        PLAY NOW &rarr;
                      </span>
                    </div>
                  </div>
                </Card3D>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: 567SLOTS AUTHENTIC 4x2 CASINO CARDS CONTAINER */}
      <div className="rounded-[25px] border-2 border-amber-400/50 bg-[#003c3b] p-4 sm:p-6 shadow-2xl relative overflow-hidden">
        {/* Container Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div>
            <h3 className="font-serif font-black text-base sm:text-xl uppercase text-white tracking-wide flex items-center gap-2">
              <span className="text-amber-400">👑</span>
              <span>TOP GAMES ON SKILLCASH (365 SLOTS)</span>
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300 font-sans">
              Click any game card to launch immediately into the casino machine!
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold text-amber-300 bg-black/40 px-3 py-1 rounded-full border border-amber-400/30">
            8 Classic Tables
          </span>
        </div>

        {/* 4x2 Grid of Official Game Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {officialGames.map((game, idx) => (
            <div
              key={game.id}
              onClick={() => openGame('pinata-wins')}
              className="group relative flex flex-col rounded-xl overflow-hidden border-2 border-amber-400/70 hover:border-amber-300 bg-slate-950 shadow-lg hover:shadow-[0_0_20px_rgba(251,191,36,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              title={`Play ${game.title} on 365 SLOTS`}
            >
              {/* Card Image Thumbnail */}
              <div className="relative aspect-[150/124] w-full overflow-hidden bg-slate-900">
                <img
                  src={game.image}
                  alt={game.title}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback visual if image fails to render
                    e.currentTarget.style.display = 'none';
                  }}
                />

                {/* Ambient Shimmer Sheen on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />

                {/* Card Top Corner Index Badge */}
                <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 border border-amber-400/40 text-[9px] font-mono font-bold text-amber-300">
                  #{idx + 1}
                </div>
              </div>

              {/* Bottom Label Bar with Neon Styled Text */}
              <div className="p-2 bg-gradient-to-b from-slate-900 to-black text-center border-t border-amber-400/40">
                <span className="font-sans font-black text-xs sm:text-sm uppercase tracking-wide text-white group-hover:text-amber-300 drop-shadow-[0_1px_3px_rgba(0,0,0,1)] transition-colors">
                  {game.displayName}
                </span>
                <span className="block text-[9px] font-mono text-emerald-400">
                  {game.genre}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
