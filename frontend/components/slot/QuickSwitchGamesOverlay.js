'use client';

/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';
import Character3DModel from './Character3DModel';
import HotFireBadge from './HotFireBadge';

/**
 * Shared In-Game Switch Game Overlay used by both Slot and Card Table cabinets.
 */
export default function QuickSwitchGamesOverlay({ currentGameId, onSelectGame, onClose }) {
  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-[#031912]/96 backdrop-blur-xl p-3 animate-fade-in">
      <div className="shrink-0 flex items-center justify-between border-b border-amber-400/35 pb-2 mb-2">
        <span className="font-serif font-black text-sm uppercase text-amber-300 tracking-wider">
          365 SLOTS &bull; Switch Game ({GAMES_CATALOG.length})
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-slate-300 hover:text-white px-2 py-1 cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto pr-1">
        <div className="grid grid-cols-3 gap-x-2 gap-y-4 pt-3 pb-2">
          {GAMES_CATALOG.map((g, idx) => {
            const active = g.id === currentGameId;
            const isHot = g.id === 'pinata-wins' || g.engineType === 'card-table' || idx % 2 === 0;
            return (
              <div key={g.id} className="relative pt-1 pl-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (!active) onSelectGame(g.id);
                  }}
                  className={`group relative block aspect-[3/4] w-full rounded-xl overflow-hidden text-center transition hover:-translate-y-0.5 cursor-pointer ${
                    active
                      ? 'ring-2 ring-lime-400 shadow-[0_0_16px_rgba(74,222,128,0.65)]'
                      : 'shadow-[0_6px_16px_rgba(0,0,0,0.65)]'
                  }`}
                  style={{ background: g.theme?.card?.bgCss }}
                >
                  {g.bgImage ? (
                    <img
                      src={g.bgImage}
                      alt={g.displayName}
                      className="absolute inset-0 h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-x-0 top-0 bottom-5 flex items-center justify-center">
                      <div className="w-[94%] h-[94%] drop-shadow-[0_8px_14px_rgba(0,0,0,0.92)]">
                        <Character3DModel animal={g.animal} isHovered={active} className="w-full h-full" />
                      </div>
                    </div>
                  )}

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 45%, rgba(2,10,8,0.92) 100%)'
                    }}
                  />

                  <span className="absolute top-1.5 right-1.5 z-10 rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-mono font-black text-amber-300">
                    {g.engineType === 'card-table' ? '🃏' : `${g.gridSize || 3}×${g.gridSize || 3}`}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 z-10 px-1 pb-1.5">
                    <span
                      className="block font-serif font-black text-[11px] sm:text-xs leading-tight line-clamp-2 uppercase"
                      style={{
                        color: g.theme?.card?.accentTextHex || '#fde68a',
                        textShadow: '0 2px 4px rgba(0,0,0,0.98)'
                      }}
                    >
                      {g.displayName}
                    </span>
                  </div>
                </button>

                {isHot && <HotFireBadge className="absolute -top-2.5 -left-1 z-20 scale-75 origin-top-left" />}
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="shrink-0 mt-2.5 w-full py-2.5 rounded-xl bg-gradient-to-r from-lime-400 to-emerald-500 text-slate-950 font-sans font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer hover:brightness-105 transition"
      >
        Back to game
      </button>
    </div>
  );
}
