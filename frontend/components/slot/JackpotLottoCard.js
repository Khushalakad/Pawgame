'use client';

import React, { useEffect, useState } from 'react';

const RECENT_WINNERS = [
  { tag: 'VIP_Raja77', mult: 'X1494', amt: '2,988.20', game: '365 Royale' },
  { tag: 'LuckyCat88', mult: 'X820', amt: '4,100.00', game: 'Lucky Cat' },
  { tag: 'AsgardSpin', mult: 'X500', amt: '5,000.00', game: 'Thunder King' },
  { tag: 'BheemKing', mult: 'X315', amt: '1,575.00', game: 'Chhota Bheem' }
];

export default function JackpotLottoCard({ onViewJackpot }) {
  const [jackpotAmount, setJackpotAmount] = useState(1100931);
  const [secondsLeft, setSecondsLeft] = useState(11 * 3600 + 44 * 60 + 30);
  const [winnerIdx, setWinnerIdx] = useState(0);

  useEffect(() => {
    const ticker = setInterval(() => {
      setJackpotAmount((prev) => prev + Math.floor(Math.random() * 14) + 3);
    }, 1500);
    const countdown = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);
    const winnerRotator = setInterval(() => {
      setWinnerIdx((prev) => (prev + 1) % RECENT_WINNERS.length);
    }, 3600);

    return () => {
      clearInterval(ticker);
      clearInterval(countdown);
      clearInterval(winnerRotator);
    };
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const winner = RECENT_WINNERS[winnerIdx];

  return (
    <div className="w-full space-y-2">
      {/* Live Win Marquee Strip (matches video top winner pill at 00:25-00:34) */}
      <div className="flex items-center justify-between gap-2 px-3 py-1 rounded-full border border-amber-400/50 bg-gradient-to-r from-[#2c1d05] via-[#4a2e08] to-[#1a2e0b] shadow-md text-[11px] font-mono">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="shrink-0">🏆</span>
          <span className="text-amber-200 font-bold truncate">{winner.tag}</span>
          <span className="text-emerald-300 font-black shrink-0">Win: {winner.mult}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="rounded-full bg-amber-400/20 border border-amber-400/50 px-2 py-0.5 text-[10px] font-black text-amber-300">
            🪙 {winner.amt}
          </span>
          <span className="hidden sm:inline text-[10px] text-emerald-200/80">{winner.game}</span>
        </div>
      </div>

      {/* Main JACKPOT LOTTO Hero Card (matches video 00:00-00:35) */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/75 bg-gradient-to-br from-[#064e3b] via-[#043628] to-[#022018] p-3 sm:p-4 shadow-[0_12px_30px_rgba(0,0,0,0.65),0_0_24px_rgba(16,185,129,0.22)]">
        {/* Subtle Gold Sparkle Radial */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-400/15 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          {/* Left Jackpot Metrics */}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-serif font-black text-xs sm:text-sm tracking-wider uppercase text-white drop-shadow">
                JACKPOT LOTTO
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 border border-emerald-400/60 px-2 py-0.5 text-[9px] font-mono font-black text-emerald-300 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-ping" />
                Live
              </span>
            </div>

            <div className="text-[10px] font-sans text-emerald-200/80 font-semibold leading-none">
              Current Jackpot
            </div>

            <div
              suppressHydrationWarning
              className="font-mono font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight bg-gradient-to-b from-yellow-200 via-amber-400 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(251,191,36,0.45)] leading-tight"
            >
              &#8377;{jackpotAmount.toLocaleString('en-IN')}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-emerald-100/90">
              <span suppressHydrationWarning className="inline-flex items-center gap-1">
                <span className="text-lime-400">🕒</span>
                Draw in {hrs}:{mins}:{secs}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-200">
                <span>🎟️</span>
                My Lotto Tickets: <strong>0/100</strong>
              </span>
            </div>

            <div className="pt-0.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-950/80 border border-emerald-400/40 px-2 py-0.5 text-[9px] font-mono font-bold text-emerald-300">
                <span>🛡️</span> Random &amp; Provably Fair
              </span>
            </div>
          </div>

          {/* Right Treasure Chest Emblem + View Jackpot CTA */}
          <div className="flex flex-col items-center justify-center gap-1.5 shrink-0">
            <div className="relative flex flex-col items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-b from-amber-500/20 via-amber-900/30 to-black/40 px-3 py-1.5 shadow-inner">
              <div className="text-[8px] font-serif font-black tracking-widest text-amber-300 uppercase">
                JACKPOT 777
              </div>
              <div className="text-3xl sm:text-4xl leading-none drop-shadow-[0_4px_10px_rgba(251,191,36,0.65)] animate-bounce">
                🧰
              </div>
            </div>

            <button
              type="button"
              onClick={onViewJackpot}
              className="rounded-lg bg-gradient-to-r from-lime-300 via-yellow-300 to-amber-400 px-3 py-1.5 text-[10px] sm:text-xs font-sans font-black text-slate-950 shadow-[0_4px_14px_rgba(163,230,53,0.45)] hover:brightness-110 active:scale-95 transition cursor-pointer"
            >
              View Jackpot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
