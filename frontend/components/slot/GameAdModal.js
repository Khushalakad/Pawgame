/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { getGameById } from '@/lib/gamesCatalog';
import Character3DModel from './Character3DModel';

/**
 * GameAdModal Component (Spec Section 3.2: Monetization & Advertisements + Video Splash Loader)
 * Replicates the dramatic vertical game launch splash & loading bar shown in the video
 * while presenting the dynamic sponsored promotional offer during initialization.
 */
export default function GameAdModal() {
  const { pendingAdGameId, completeGameLaunchAfterAd, cancelGameLaunchAd } = useSlotGame();
  const [countdown, setCountdown] = useState(2);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (!pendingAdGameId) return;
    const resetTimer = setTimeout(() => {
      setCountdown(2);
      setProgress(15);
    }, 0);

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 11));
    }, 200);

    return () => {
      clearTimeout(resetTimer);
      clearInterval(countdownInterval);
      clearInterval(progressInterval);
    };
  }, [pendingAdGameId]);

  if (!pendingAdGameId) return null;

  const game = getGameById(pendingAdGameId);
  const cardTheme = game.theme?.card || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-2 sm:p-4 select-none">
      <div
        style={{ borderColor: cardTheme.borderHex || '#fbbf24' }}
        className="relative flex flex-col justify-between w-full max-w-[400px] min-h-[540px] sm:min-h-[600px] rounded-[28px] border-2 overflow-hidden bg-gradient-to-b from-[#063e30] via-[#04241c] to-[#02120e] shadow-[0_24px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(251,191,36,0.35)] text-center"
      >
        {/* Full-Bleed Splash Artwork */}
        <div className="pointer-events-none absolute inset-0">
          {game.bgImage ? (
            <img
              src={game.bgImage}
              alt={game.displayName}
              className="h-full w-full object-cover object-center opacity-75 scale-105"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center opacity-85">
              <div className="w-72 h-72">
                <Character3DModel animal={game.animal} isHovered={true} className="w-full h-full" />
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/95" />
        </div>

        {/* Top Bar: Sponsored Promo Badge + Close */}
        <div className="relative z-10 flex items-center justify-between px-4 pt-4">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/60 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-200">
            Sponsored VIP Drop
          </span>
          <button
            type="button"
            onClick={cancelGameLaunchAd}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 border border-white/25 text-xs text-slate-200 hover:text-white cursor-pointer"
            aria-label="Close Promotion"
          >
            ✕
          </button>
        </div>

        {/* Center Stylized Game Logo & Multiplier Crest (matches video 00:36 & 02:37) */}
        <div className="relative z-10 px-5 my-auto space-y-2.5">
          <h2
            className="font-serif font-black text-3xl sm:text-4xl uppercase tracking-tight bg-gradient-to-b from-yellow-200 via-amber-400 to-orange-500 bg-clip-text text-transparent"
            style={{ WebkitTextStroke: '0.5px rgba(0,0,0,0.6)', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.95))' }}
          >
            {game.displayName}
          </h2>

          <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-300/80 bg-gradient-to-r from-red-700/90 via-amber-600/90 to-red-700/90 px-4 py-1.5 shadow-[0_0_24px_rgba(245,158,11,0.7)]">
            <span className="text-xs font-mono font-black text-amber-100 uppercase tracking-wider">SUPER WIN</span>
            <span className="text-xl font-serif font-black text-yellow-300 drop-shadow">{game.maxMultiplier || '100×'}</span>
          </div>

          <div className="mx-auto max-w-xs rounded-xl border border-emerald-400/40 bg-black/65 backdrop-blur-md px-3.5 py-2.5">
            <p className="text-[11px] sm:text-xs text-emerald-200 font-sans leading-relaxed">
              Scan UPI QR in Wallet for instant points &amp; claim <strong>5-Payline Multiplier Spins</strong> on{' '}
              <strong>{game.displayName}</strong>!
            </p>
          </div>
        </div>

        {/* Bottom Golden Progress Bar + Enter Button (matches video splash loader) */}
        <div className="relative z-10 px-5 pb-5 space-y-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold text-amber-200 px-0.5">
              <span>{countdown > 0 ? 'LOADING REELS & 3D ASSETS…' : 'READY TO SPIN'}</span>
              <span>{Math.min(100, progress)}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full border border-amber-400/60 bg-black/70 p-0.5">
              <div
                style={{ width: `${Math.min(100, progress)}%` }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-lime-400 shadow-[0_0_12px_rgba(251,191,36,0.9)] transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={completeGameLaunchAfterAd}
            disabled={countdown > 0}
            className="w-full py-3 px-4 rounded-xl font-sans font-black text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-lime-400 via-emerald-500 to-green-600 text-slate-950 border-2 border-emerald-200 shadow-[0_6px_22px_rgba(16,185,129,0.55)] hover:brightness-110 disabled:opacity-65 transition cursor-pointer"
          >
            {countdown > 0 ? `Launching ${game.displayName} (${countdown}s)…` : `Enter ${game.displayName} →`}
          </button>

          <div className="flex items-center justify-center gap-3 text-[9px] font-mono text-slate-400 uppercase tracking-widest">
            <span>365 SLOTS</span>
            <span>&bull;</span>
            <span>Provably Fair RNG</span>
            <span>&bull;</span>
            <span>{game.tableCode}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
