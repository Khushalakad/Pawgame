'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import CyberScene3D from '@/components/CyberScene3D';
import AuthPortal from '@/components/AuthPortal';
import PinataWinsGame from '@/components/slot/PinataWinsGame';
import CardTableGame from '@/components/slot/CardTableGame';
import SingleGameCard from '@/components/slot/SingleGameCard';
import JackpotLottoCard from '@/components/slot/JackpotLottoCard';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { GAMES_CATALOG, GAME_CATEGORIES, getGameById } from '@/lib/gamesCatalog';

const PROMO_SLIDES = [
  {
    badge: '365 SLOTS VIP',
    title: 'NEW USER 7-DAY GIFT PACK',
    subtitle: 'Instant UPI QR Credits & Daily Bonus Spins',
    cta: 'JOIN NOW',
    gradient: 'from-[#064e3b] via-[#0b684e] to-[#083e4a]',
    accent: 'text-lime-300',
    icon: '🎁'
  },
  {
    badge: 'INVITE BONUS',
    title: 'INVITE 1 FRIEND GET ₹67',
    subtitle: 'Share your link & unlock VIP spin rewards',
    cta: 'CLAIM NOW',
    gradient: 'from-[#1d3f12] via-[#0e5a3b] to-[#063f38]',
    accent: 'text-amber-300',
    icon: '🪙'
  }
];

export default function HomePage() {
  const { user, loading: authLoading } = useAuth();
  const { activeGameId, isGameOpen, setActiveModal } = useSlotGame();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [promoIndex, setPromoIndex] = useState(0);

  const currentGame = getGameById(activeGameId);
  const innerTheme = currentGame.theme?.inner || GAMES_CATALOG[0].theme.inner;
  const isFullscreenGame = Boolean(user && isGameOpen);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const filteredGames = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return GAMES_CATALOG.filter((g) => {
      const catMatch =
        activeCategory === 'All'
          ? true
          : activeCategory === 'Card-Based'
          ? g.gameType === 'Card-Based'
          : g.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        g.displayName.toLowerCase().includes(q) ||
        g.animalName.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.tableCode.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchText]);

  const promo = PROMO_SLIDES[promoIndex];

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      style={{ backgroundColor: user && isGameOpen ? innerTheme.pageBgCss : '#03231b' }}
      className={`relative flex-1 flex flex-col w-full overflow-x-hidden text-slate-100 ${
        user && isGameOpen ? innerTheme.pageBg : 'bg-[#03231b]'
      } transition-colors duration-300`}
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
        /* VIDEO-MATCHED LOBBY FIRST SCREEN */
        <div className="relative z-10 flex-1 w-full max-w-5xl mx-auto flex flex-col gap-3 px-2.5 sm:px-5 pt-2.5 pb-24 sm:pb-12">
          {/* 1. Jackpot Lotto Hero Banner + Live Winner Marquee */}
          <JackpotLottoCard onViewJackpot={() => setActiveModal('games_hub')} />

          {/* 2. SLOTS Active Pill + Category Filter Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {GAME_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? GAMES_CATALOG.length
                  : category === 'Card-Based'
                  ? GAMES_CATALOG.filter((g) => g.gameType === 'Card-Based').length
                  : GAMES_CATALOG.filter((g) => g.category === category).length;
              const active = activeCategory === category;
              const label =
                category === 'All' ? 'SLOTS' : category === 'Card-Based' ? 'Cards' : category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-mono font-black border transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-slate-950 border-emerald-200 shadow-[0_0_14px_rgba(20,184,166,0.45)]'
                      : 'bg-[#053629]/90 text-emerald-200 border-emerald-500/30 hover:border-amber-300/60'
                  }`}
                >
                  {category === 'All' && <span>🎰</span>}
                  {category === 'Card-Based' && <span>🃏</span>}
                  <span>{label}</span>
                  <span className="opacity-75 text-[10px]">({count})</span>
                </button>
              );
            })}
          </div>

          {/* 3. Promo Carousel Banner (NEW USER 7-DAY GIFT PACK / INVITE BONUS) */}
          <div
            onClick={() => setActiveModal('wallet')}
            className={`relative overflow-hidden rounded-2xl border border-emerald-400/50 bg-gradient-to-r ${promo.gradient} px-3.5 py-2.5 sm:px-5 sm:py-3 shadow-lg cursor-pointer hover:brightness-105 transition`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-black/35 text-2xl sm:text-3xl shadow-inner">
                  {promo.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-widest text-amber-200/90">
                    {promo.badge}
                  </div>
                  <div className={`font-serif font-black text-xs sm:text-base uppercase tracking-tight ${promo.accent} truncate`}>
                    {promo.title}
                  </div>
                  <div className="text-[10px] sm:text-xs text-emerald-100/85 truncate">{promo.subtitle}</div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="rounded-full bg-gradient-to-r from-lime-300 to-amber-400 px-3 py-1 text-[10px] sm:text-xs font-sans font-black text-slate-950 shadow">
                  {promo.cta}
                </span>
                <div className="flex items-center gap-1 pr-1">
                  {PROMO_SLIDES.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === promoIndex ? 'w-3.5 bg-lime-300' : 'w-1.5 bg-white/35'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Search Input Bar (Enter the game name here + Green Search Button) */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-[#042b21]/95 p-1 shadow-inner"
          >
            <span className="pl-2.5 text-emerald-300 text-xs sm:text-sm">🔍</span>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Enter the game name here"
              className="flex-1 bg-transparent py-1 text-xs sm:text-sm text-white placeholder:text-emerald-200/45 focus:outline-none"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                className="px-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-emerald-500 to-lime-500 px-3.5 py-1.5 text-[11px] sm:text-xs font-sans font-black text-slate-950 shadow hover:brightness-110 transition cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* 5. Separate Sections: Cards & Table Games vs Hot Slots & Arcade */}
          {filteredGames.length === 0 ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-[#053528]/80 p-8 text-center text-xs font-mono text-emerald-200">
              No games match &ldquo;{searchText}&rdquo;. Try another title or click Reset.
            </div>
          ) : activeCategory === 'All' ? (
            <div className="space-y-6">
              {/* SECTION A: DEDICATED CARDS & TABLE GAMES */}
              {(() => {
                const cardSectionGames = filteredGames
                  .filter((g) => g.gameType === 'Card-Based')
                  .sort((a, b) => (a.engineType === 'card-table' ? -1 : 1) - (b.engineType === 'card-table' ? -1 : 1));
                if (cardSectionGames.length === 0) return null;
                return (
                  <section id="cards-section" className="space-y-2">
                    <div className="flex items-center justify-between px-2 py-1.5 rounded-xl border border-amber-400/35 bg-gradient-to-r from-[#063f2e] via-[#052e22] to-[#031d16]">
                      <div className="flex items-center gap-2">
                        <span className="text-base sm:text-lg">🃏</span>
                        <h2 className="font-serif font-black text-xs sm:text-sm uppercase tracking-wider text-amber-200">
                          Cards &amp; Table Games
                        </h2>
                        <span className="rounded-full bg-amber-400/20 border border-amber-400/45 px-2 py-0.5 text-[10px] font-mono font-black text-amber-300">
                          {cardSectionGames.length}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveCategory('Card-Based')}
                        className="text-[10px] sm:text-xs font-mono font-bold text-lime-300 hover:text-lime-200 cursor-pointer"
                      >
                        View All Cards &rarr;
                      </button>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-2.5 gap-y-5 sm:gap-x-3.5 sm:gap-y-6 pt-2">
                      {cardSectionGames.map((game) => (
                        <SingleGameCard key={game.id} game={game} />
                      ))}
                    </div>
                  </section>
                );
              })()}

              {/* SECTION B: HOT SLOTS & ARCADE GAMES */}
              {(() => {
                const slotSectionGames = filteredGames.filter((g) => g.gameType !== 'Card-Based');
                if (slotSectionGames.length === 0) return null;
                return (
                  <section id="slots-section" className="space-y-2">
                    <div className="flex items-center justify-between px-2 py-1.5 rounded-xl border border-emerald-400/35 bg-gradient-to-r from-[#053528] via-[#04281e] to-[#021913]">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_8px_#a3e635]" />
                        <h2 className="font-serif font-black text-xs sm:text-sm uppercase tracking-wider text-amber-200">
                          Hot Slots &amp; Arcade in 365Slots
                        </h2>
                        <span className="rounded-full bg-emerald-400/20 border border-emerald-400/45 px-2 py-0.5 text-[10px] font-mono font-black text-emerald-200">
                          {slotSectionGames.length}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-300/85">3×3 &amp; 5×5</span>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-2.5 gap-y-5 sm:gap-x-3.5 sm:gap-y-6 pt-2">
                      {slotSectionGames.map((game) => (
                        <SingleGameCard key={game.id} game={game} />
                      ))}
                    </div>
                  </section>
                );
              })()}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1 pt-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_8px_#a3e635]" />
                  <h2 className="font-serif font-black text-xs sm:text-sm uppercase tracking-wider text-amber-200">
                    {activeCategory === 'Card-Based' ? '🃏 Cards & Table Games' : `${activeCategory} in 365Slots`}
                  </h2>
                </div>
                <span className="text-[10px] font-mono text-emerald-300/85">
                  {filteredGames.length} Games Ready
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-2.5 gap-y-5 sm:gap-x-3.5 sm:gap-y-6 pt-3">
                {filteredGames.map((game) => (
                  <SingleGameCard key={game.id} game={game} />
                ))}
              </div>
            </div>
          )}

          {/* Floating Scroll-to-Top Purple Button (matches video bottom-right TOP icon) */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed right-3 bottom-20 sm:bottom-8 z-30 flex h-10 w-10 flex-col items-center justify-center rounded-full border-2 border-fuchsia-300/75 bg-gradient-to-b from-fuchsia-600 to-purple-800 text-[9px] font-mono font-black text-white shadow-[0_4px_18px_rgba(192,38,211,0.6)] hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="leading-none text-xs">▲</span>
            <span className="leading-none">TOP</span>
          </button>

          {/* Bottom Fixed Mobile Navigation Dock (matches video bottom bar) */}
          <div className="sm:hidden fixed inset-x-0 bottom-0 z-30 border-t border-emerald-400/30 bg-[#03261d]/95 backdrop-blur-xl px-2 py-1.5 shadow-[0_-8px_24px_rgba(0,0,0,0.65)]">
            <div className="grid grid-cols-5 items-center text-center text-[10px] font-mono font-bold text-emerald-200">
              <button
                type="button"
                onClick={scrollToTop}
                className="flex flex-col items-center gap-0.5 text-lime-300 cursor-pointer"
              >
                <span className="text-base leading-none">🏠</span>
                <span>Lobby</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Card-Based');
                  scrollToTop();
                }}
                className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                  activeCategory === 'Card-Based' ? 'text-amber-300' : 'hover:text-amber-300'
                }`}
              >
                <span className="text-base leading-none">🃏</span>
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('wallet')}
                className="relative -mt-4 flex flex-col items-center justify-center cursor-pointer"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-b from-lime-400 to-emerald-600 text-lg text-slate-950 font-black shadow-[0_0_16px_rgba(74,222,128,0.65)]">
                  +
                </span>
                <span className="mt-0.5 text-amber-300 font-black">Deposit</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('wallet')}
                className="flex flex-col items-center gap-0.5 hover:text-amber-300 cursor-pointer"
              >
                <span className="text-base leading-none">🎁</span>
                <span>Bonus</span>
              </button>
              <Link href="/admin" className="flex flex-col items-center gap-0.5 hover:text-amber-300">
                <span className="text-base leading-none">👑</span>
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        /* ALL 50 GAMES: INTERACTIVE CARD TABLE OR VIDEO SLOT CABINET */
        <div
          style={{
            background: `radial-gradient(circle at 50% 24%, ${currentGame.theme?.card?.borderHex || 'rgba(251,191,36,0.22)'} 0%, transparent 70%)`
          }}
          className="relative z-10 flex-1 w-full flex flex-col items-center justify-center p-0 sm:p-4"
        >
          {currentGame.engineType === 'card-table' ? <CardTableGame /> : <PinataWinsGame />}
        </div>
      )}

      {/* Footer Pinned at Bottom of Page (hidden during fullscreen opened game) */}
      {!isFullscreenGame && (
        <footer className="relative z-10 mt-auto py-4 pb-20 sm:pb-4 border-t border-emerald-400/20 bg-[#032119]/85 backdrop-blur-md text-center text-xs font-mono text-slate-400">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>365 SLOTS &bull; PAWGAME</span>
            <span className="text-white/20">|</span>
            <Link href="/admin" className="text-amber-300 hover:text-amber-200 underline-offset-4 hover:underline transition">
              Admin Panel
            </Link>
          </div>
        </footer>
      )}
    </div>
  );
}
