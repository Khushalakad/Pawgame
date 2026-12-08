'use client';

import React, { useEffect, useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { getGameById } from '@/lib/gamesCatalog';

/**
 * GameAdModal Component (Spec Section 3.2: Monetization & Advertisements)
 * Displays a dynamic non-blocking promotional interstitial during game initialization/launch.
 */
export default function GameAdModal() {
  const { pendingAdGameId, completeGameLaunchAfterAd, cancelGameLaunchAd } = useSlotGame();
  const [countdown, setCountdown] = useState(2);

  useEffect(() => {
    if (!pendingAdGameId) return;
    const resetTimer = setTimeout(() => setCountdown(2), 0);
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => {
      clearTimeout(resetTimer);
      clearInterval(interval);
    };
  }, [pendingAdGameId]);

  if (!pendingAdGameId) return null;

  const game = getGameById(pendingAdGameId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 select-none">
      <div className="relative w-full max-w-md rounded-[28px] border-2 border-amber-400/75 bg-gradient-to-b from-[#003c3b] via-[#09332f] to-[#04211e] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.95),0_0_45px_rgba(251,191,36,0.35)] text-center">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-amber-300/90 mb-3">
          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40">
            Sponsored Promo
          </span>
          <button
            type="button"
            onClick={cancelGameLaunchAd}
            className="text-slate-400 hover:text-white cursor-pointer"
            aria-label="Close Promotion"
          >
            ✕
          </button>
        </div>

        <div className="rounded-2xl border border-amber-400/40 bg-black/45 p-5 mb-4">
          <div className="text-4xl mb-2">{game.icon}</div>
          <h3 className="text-lg sm:text-xl font-serif font-black text-white uppercase">
            365 SLOTS VIP Bonus Drop
          </h3>
          <p className="text-xs text-emerald-300 font-sans mt-1.5 leading-relaxed">
            Scan UPI QR in Wallet for instant points &amp; unlock up to <strong>100&times;</strong> multipliers on <strong>{game.displayName}</strong>!
          </p>
        </div>

        <button
          type="button"
          onClick={completeGameLaunchAfterAd}
          disabled={countdown > 0}
          className="w-full py-3 px-4 rounded-xl font-sans font-black text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-lime-400 via-emerald-500 to-green-600 text-slate-950 border-2 border-emerald-200 shadow-lg hover:brightness-110 disabled:opacity-65 transition cursor-pointer"
        >
          {countdown > 0 ? `Launching ${game.displayName} (${countdown}s)…` : `Enter ${game.displayName} →`}
        </button>
      </div>
    </div>
  );
}
