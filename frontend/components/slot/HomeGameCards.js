'use client';

import React from 'react';
import Card3D from '@/components/Card3D';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';

/**
 * HomeGameCards Component
 * Premier Game Card Showcase on the Home Page:
 * Shows interactive 3D cards for each game.
 * When the user clicks on the card, the game opens immediately!
 */
export default function HomeGameCards({ isCompact = false }) {
  const { openGame, activeGameId, isGameOpen } = useSlotGame();

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto my-4 sm:my-8 px-2 sm:px-4">
      {/* Showcase Section Header */}
      {!isCompact ? (
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-950/60 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300 font-mono shadow-md backdrop-blur-md mb-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SELECT A GAME CARD TO PLAY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
            FEATURED <span className="bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 bg-clip-text text-transparent">ARCADE SLOTS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1 max-w-lg mx-auto">
            Click any game card below to open and play immediately with real continuous reel spinning!
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between border-t border-white/10 pt-8 mb-4">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white uppercase flex items-center gap-2">
              <span>🎮</span>
              <span>EXPLORE MORE GAMES</span>
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Click any card below to switch and play another title
            </p>
          </div>
        </div>
      )}

      {/* Grid of Interactive 3D Game Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {GAMES_CATALOG.filter((g) => g.status === 'live').map((game) => {
          const isSelected = activeGameId === game.id && isGameOpen;
          const isPinata = game.id === 'pinata-wins';

          return (
            <Card3D
              key={game.id}
              maxTilt={6}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border-2 transition-all duration-300 cursor-pointer p-5 sm:p-6 shadow-2xl border-amber-400/70 bg-gradient-to-b from-[#003c3b] via-[#09332f] to-[#042622] hover:border-amber-300 hover:shadow-[0_0_35px_rgba(251,191,36,0.5)] ${
                isSelected ? 'ring-4 ring-amber-400/90 shadow-[0_0_45px_rgba(251,191,36,0.7)]' : ''
              }`}
            >
              {/* Card Click Trigger */}
              <div
                onClick={() => openGame(game.id)}
                className="flex flex-col h-full justify-between"
              >
                {/* Ambient Radial Spotlight */}
                <div
                  className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full blur-3xl opacity-30 bg-gradient-to-tr ${game.gradient}`}
                />

                {/* Card Top: Badges & Mascot Preview */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    {/* Hero Mascot Icon */}
                    <div
                      className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border text-3xl sm:text-4xl shadow-inner group-hover:scale-110 transition-transform duration-300 ${
                        isPinata
                          ? 'border-amber-400/50 bg-amber-950/60 shadow-amber-500/20'
                          : 'border-purple-400/50 bg-purple-950/60 shadow-purple-500/20'
                      }`}
                    >
                      <span>{game.icon}</span>
                    </div>

                    {/* Status & RTP Pills */}
                    <div className="flex flex-col items-end gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase border shadow ${
                          isPinata
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{game.badge}</span>
                      </span>

                      <span className="text-[11px] font-mono text-cyan-300 font-bold bg-slate-900/80 px-2 py-0.5 rounded-md border border-white/10">
                        {game.rtp}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-300 transition-colors uppercase tracking-wide">
                    {game.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-amber-200/90 font-medium mt-1 mb-3 line-clamp-1">
                    {game.tagline}
                  </p>

                  {/* Preview Graphic Strip: Symbols in this game */}
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 mb-3.5 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                      Symbols:
                    </span>
                    <div className="flex items-center gap-2 text-base sm:text-lg">
                      {isPinata ? (
                        <>
                          <span title="Sugar Skull">💀</span>
                          <span title="Sombrero">👒</span>
                          <span title="Maracas">🪇</span>
                          <span title="Taco">🌮</span>
                          <span title="Chili">🌶️</span>
                          <span title="Star Piñata Multiplier">⭐</span>
                        </>
                      ) : (
                        <>
                          <span title="Lucky Seven" className="text-red-500 font-bold">7</span>
                          <span title="Diamond">💎</span>
                          <span title="BAR">🍫</span>
                          <span title="Golden Bell">🔔</span>
                          <span title="Watermelon">🍉</span>
                          <span title="Royal Lion">🦁</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Game Description */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-2 font-sans">
                    {game.description}
                  </p>

                  {/* Feature Tags List */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {game.features.map((feat, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-slate-950 border border-white/10 px-2.5 py-1 text-[10px] font-mono text-slate-300 font-medium"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Action Button: Big, Glowing "PLAY NOW" */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="text-[11px] font-mono text-slate-400">
                    <span>Bets: </span>
                    <strong className="text-white font-mono">{game.minBet}–{game.maxBet} Coins</strong>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openGame(game.id);
                    }}
                    className="py-2.5 px-6 rounded-xl font-sans font-black text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 flex items-center gap-2 shadow-lg cursor-pointer bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 text-slate-950 hover:brightness-110 shadow-emerald-500/25 group-hover:scale-105"
                  >
                    <span>▶</span>
                    <span>{isSelected ? 'PLAYING NOW' : 'OPEN & PLAY'}</span>
                  </button>
                </div>
              </div>
            </Card3D>
          );
        })}
      </div>

      {/* Upcoming Games Teaser Row */}
      {!isCompact && (
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-3">
            MORE TITLES IN ACTIVE DEVELOPMENT
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto opacity-75">
            {GAMES_CATALOG.filter((g) => g.status === 'coming_soon').slice(0, 2).map((game) => (
              <div
                key={game.id}
                className="p-3 rounded-2xl border border-white/10 bg-slate-950/80 flex items-center gap-3 text-left"
              >
                <div className="text-2xl h-10 w-10 flex items-center justify-center rounded-xl bg-slate-900 border border-white/10">
                  {game.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{game.title}</h4>
                  <span className="text-[10px] font-mono text-fuchsia-400 uppercase font-bold">
                    {game.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
