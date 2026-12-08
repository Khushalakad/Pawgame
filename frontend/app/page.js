'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';
import AuthPortal from '@/components/AuthPortal';
import PinataWinsGame from '@/components/slot/PinataWinsGame';
import GameTabs from '@/components/slot/GameTabs';
import SingleGameCard from '@/components/slot/SingleGameCard';
import JackpotTickerStrip from '@/components/slot/JackpotTickerStrip';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG, GAME_CATEGORIES, getGameById } from '@/lib/gamesCatalog';

export default function HomePage() {
  const { user, loading: authLoading } = useAuth();
  const { activeGameId, isGameOpen, closeGame, setActiveModal } = useSlotGame();
  const [activeCategory, setActiveCategory] = useState('All');
  const currentGame = getGameById(activeGameId);
  const innerTheme = currentGame.theme?.inner || GAMES_CATALOG[0].theme.inner;

  const filteredGames =
    activeCategory === 'All'
      ? GAMES_CATALOG
      : activeCategory === 'Card-Based'
      ? GAMES_CATALOG.filter((g) => g.gameType === 'Card-Based')
      : GAMES_CATALOG.filter((g) => g.category === activeCategory);

  return (
    <div
      style={{ backgroundColor: user && isGameOpen ? innerTheme.pageBgCss : '#09332f' }}
      className={`relative flex-1 flex flex-col w-full overflow-x-hidden text-slate-100 ${user && isGameOpen ? innerTheme.pageBg : 'bg-[#09332f]'} transition-colors duration-300`}
    >
      {/* 3D Realtime Interactive Casino Canvas */}
      <CyberScene3D variant="hero" />

      {authLoading ? (
        <div className="relative z-10 flex-1 flex items-center justify-center p-6">
          <div className="px-5 py-3 rounded-2xl border border-amber-400/40 bg-[#003c3b]/90 text-amber-300 font-mono text-xs font-bold animate-pulse shadow-lg">
            Loading 365 SLOTS Portal…
          </div>
        </div>
      ) : !user ? (
        /* 3.1 AUTHENTICATION WORKFLOW: Immediate Phone Login / New User Registration on Landing */
        <div className="relative z-10 flex-1 w-full flex items-center justify-center px-3 sm:px-4 py-8 sm:py-10">
          <AuthPortal initialMode="login" />
        </div>
      ) : !isGameOpen ? (
        /* CLEAN USER LOBBY: Jackpots at top, Category Filter & Centered Auto-Aligning Game Cards in Middle */
        <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto flex flex-col px-3 sm:px-4 py-6 sm:py-8">
          <div className="w-full mb-5">
            <JackpotTickerStrip className="scale-95 sm:scale-100" />
          </div>

          <div className="w-full flex flex-wrap items-center justify-center gap-2 mb-5">
            {GAME_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? GAMES_CATALOG.length
                  : category === 'Card-Based'
                  ? GAMES_CATALOG.filter((g) => g.gameType === 'Card-Based').length
                  : GAMES_CATALOG.filter((g) => g.category === category).length;
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 border-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.45)]'
                      : 'bg-[#003c3b]/85 text-amber-200 border-amber-400/35 hover:border-amber-300/70'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex-1 w-full flex items-center justify-center py-2">
            <div className="w-full flex flex-wrap items-stretch justify-center gap-6">
              {filteredGames.map((game) => (
                <SingleGameCard key={game.id} game={game} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ACTIVE GAME CABINET */
        <div className="relative z-10 flex-1 flex flex-col items-center px-3 sm:px-4 py-6 sm:py-8">
          {/* Clean Top Control Bar */}
          <div className={`relative z-20 w-full max-w-md sm:max-w-xl mx-auto mb-4 flex items-center justify-between gap-3 p-3 rounded-2xl border-2 ${innerTheme.topBar} backdrop-blur-md shadow-xl`}>
            <button
              onClick={closeGame}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${innerTheme.backBtn} text-xs font-serif font-black transition cursor-pointer shadow`}
            >
              <span>←</span>
              <span>Lobby</span>
            </button>

            <span className={`px-3.5 py-1 rounded-full text-xs font-serif font-black border ${innerTheme.titlePill} shadow flex items-center gap-1.5`}>
              <span>{currentGame.icon}</span>
              <span>{currentGame.displayName}</span>
            </span>

            <button
              onClick={() => setActiveModal('wallet')}
              className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-300 bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/40 px-3 py-1.5 rounded-xl transition cursor-pointer"
            >
              <span>🪙</span>
              <span>Wallet</span>
            </button>
          </div>

          {/* 3x3 Machine Cabinet */}
          <section id="machine" className="relative z-10 w-full max-w-sm sm:max-w-md mx-auto mb-6">
            <Card3D
              maxTilt={4}
              customStyle={{
                background: innerTheme.cabinetOuterCss,
                borderColor: innerTheme.cabinetBorderHex
              }}
              className={`p-1 sm:p-1.5 border-2 ${innerTheme.cabinetOuter} rounded-[26px]`}
            >
              <PinataWinsGame />
            </Card3D>
          </section>

          {/* Clean Player Info Tabs (Paytable, My Spins, My Stats) */}
          <section className="relative z-10 w-full max-w-4xl mx-auto">
            <Card3D
              maxTilt={3}
              className={`border ${innerTheme.tabsWrap} shadow-2xl rounded-2xl`}
            >
              <GameTabs />
            </Card3D>
          </section>
        </div>
      )}

      {/* Footer Pinned at Bottom of Page */}
      <footer className="relative z-10 mt-auto py-4 border-t border-amber-400/20 bg-[#062623]/80 backdrop-blur-md text-center text-xs font-mono text-slate-400">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span>365 SLOTS &bull; PAWGAME</span>
          <span className="text-white/20">|</span>
          <Link href="/admin" className="text-amber-300 hover:text-amber-200 underline-offset-4 hover:underline transition">
            Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
