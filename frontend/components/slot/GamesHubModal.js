/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';
import Character3DModel from './Character3DModel';

export default function GamesHubModal() {
  const { activeModal, setActiveModal, activeGameId, openGame } = useSlotGame();

  if (activeModal !== 'games_hub') return null;

  return (
    <div
      onClick={() => setActiveModal(null)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto animate-fade-in select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto max-h-[92vh] overflow-y-auto"
      >
        {/* Header Section */}
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border-2 border-amber-400/50 bg-[#003c3b] overflow-hidden shadow-lg shadow-amber-500/25">
              <img
                src="/567slots/logo.png"
                alt="365 SLOTS"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-serif font-black text-white tracking-wide">
                  365 <span className="text-amber-400">SLOTS</span> &bull; Official Machine
                </h3>
                <span className="rounded-full bg-amber-400/20 border border-amber-400/50 px-2.5 py-0.5 text-[10px] font-mono font-bold text-amber-300">
                  Certified Flagship
                </span>
              </div>
              <p className="text-xs text-emerald-300 font-sans font-bold mt-0.5">
                3x3 Continuous Reels &bull; 15 Free Spins &bull; 3D Character Lion
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModal(null)}
            className="h-9 w-9 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold text-base transition cursor-pointer"
            aria-label="Close Lobby"
          >
            ✕
          </button>
        </div>

        {/* Dynamic Games Grid: Renders automatically from GAMES_CATALOG */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-4">
          {GAMES_CATALOG.map((game) => {
            const isCurrent = activeGameId === game.id;
            const isLive = game.status === 'live';

            return (
              <div
                key={game.id}
                onClick={() => openGame(game.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] border-2 p-4 sm:p-5 transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? 'border-amber-400 bg-gradient-to-b from-[#003c3b] via-[#09332f] to-[#042622] shadow-[0_0_30px_rgba(251,191,36,0.4)] scale-[1.01]'
                    : 'border-white/10 bg-[#003c3b]/80 hover:border-amber-400/60 hover:bg-[#003c3b] hover:scale-[1.01]'
                }`}
              >
                {/* Ambient Top Glow */}
                <div
                  className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl opacity-20 bg-gradient-to-tr from-amber-500 to-emerald-500"
                />

                {/* Card Top: Icon/Image, Badges, Status */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-black/40 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
                        {game.bgImage ? (
                          <img
                            src={game.bgImage}
                            alt={game.title}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="h-full w-full">
                            <Character3DModel animal={game.animal} isHovered={isCurrent} className="h-full w-full" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-serif font-black text-white group-hover:text-amber-300 transition-colors">
                          {game.displayName || game.title}
                        </h4>
                        <span className="text-[11px] font-mono text-emerald-400 block">
                          {game.genre}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase border ${
                          isLive
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                            : 'bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-300'
                        }`}
                      >
                        {game.badge}
                      </span>
                      <span className="text-[10px] font-mono text-amber-300 font-bold">
                        {game.maxMultiplier || '100×'}
                      </span>
                    </div>
                  </div>

                  {/* Tagline & Description */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-3 line-clamp-2">
                    {game.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(game.features || [
                      game.animalName,
                      `${game.gridSize || 3}×${game.gridSize || 3} Reels`,
                      game.gridSize === 5 ? '9 Paylines' : '5 Paylines'
                    ]).map((feat, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-black/40 border border-white/5 px-2 py-0.5 text-[10px] font-mono text-slate-300"
                      >
                        &bull; {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <div className="text-[11px] font-mono text-slate-300">
                    <span>Min: <strong className="text-amber-300">{game.minBet || 1}🪙</strong></span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openGame(game.id);
                    }}
                    className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow cursor-pointer ${
                      isCurrent
                        ? 'bg-amber-400 text-slate-950 shadow-amber-500/40 font-black'
                        : 'bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 text-slate-950 font-black hover:brightness-110 shadow-emerald-600/30'
                    }`}
                  >
                    <span>{isCurrent ? '✓ Active Machine' : '▶ Play Real Machine'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="pt-3 border-t border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
          <div>
            Clicking any game card opens and focuses that game instantly.
          </div>
          <div className="text-amber-300 font-bold">
            100% Certified CSPRNG &bull; 30% Owner Margin &bull; 70% Player Pool
          </div>
        </div>
      </div>
    </div>
  );
}
