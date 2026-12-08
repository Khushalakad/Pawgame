'use client';

import React, { useState, useEffect } from 'react';

/**
 * 567SLOTS 4-Tier Jackpot Tickers Strip
 * Replicating the in-app jackpot tickers seen in the 567SLOTS Power of the Kraken slot interface:
 * - GRAND: Red bar with ornate gold frame
 * - MAJOR: Magenta/Purple bar with gold frame
 * - MINOR: Blue/Cyan bar with gold frame
 * - MINI: Emerald Green bar with gold frame
 */
export default function JackpotTickerStrip({ className = '' }) {
  const [jackpots, setJackpots] = useState({
    grand: 5290.45,
    major: 271.80,
    minor: 55.20,
    mini: 24.60
  });

  // Micro-increments to simulate live progressive prize pool activity
  useEffect(() => {
    const interval = setInterval(() => {
      setJackpots((prev) => ({
        grand: parseFloat((prev.grand + 0.05).toFixed(2)),
        major: parseFloat((prev.major + 0.02).toFixed(2)),
        minor: parseFloat((prev.minor + 0.01).toFixed(2)),
        mini: parseFloat((prev.mini + 0.01).toFixed(2))
      }));
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`w-full max-w-lg mx-auto ${className}`}>
      {/* GRAND JACKPOT (Top Centered Bar) */}
      <div className="relative mb-1.5 flex items-center justify-center">
        <div className="relative flex items-center justify-between w-full max-w-[280px] sm:max-w-[320px] px-3 py-1 rounded-xl border-2 border-amber-400 bg-gradient-to-r from-red-700 via-rose-600 to-red-700 shadow-[0_0_15px_rgba(239,68,68,0.6)] animate-jackpot-pulse">
          <div className="flex items-center gap-1">
            <span className="text-amber-300 text-xs sm:text-sm">👑</span>
            <span className="font-serif font-black text-[10px] sm:text-xs uppercase tracking-wider text-amber-200">
              GRAND
            </span>
          </div>
          <span className="font-mono font-black text-xs sm:text-sm text-yellow-300 tracking-wide drop-shadow">
            🪙 {jackpots.grand.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
          </span>
        </div>
      </div>

      {/* MINOR, MAJOR, MINI (3-Column Row) */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
        {/* MINOR (Blue) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-2 py-0.5 rounded-lg border border-cyan-400/60 bg-gradient-to-r from-cyan-900/90 to-blue-900/90 shadow-sm">
          <span className="font-serif font-bold text-[9px] sm:text-[10px] text-cyan-200 uppercase">
            MINOR
          </span>
          <span className="font-mono font-black text-[10px] sm:text-xs text-white">
            {jackpots.minor.toFixed(1)}
          </span>
        </div>

        {/* MAJOR (Purple/Magenta) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-2 py-0.5 rounded-lg border border-fuchsia-400/60 bg-gradient-to-r from-purple-900/90 to-fuchsia-900/90 shadow-sm">
          <span className="font-serif font-bold text-[9px] sm:text-[10px] text-fuchsia-200 uppercase">
            MAJOR
          </span>
          <span className="font-mono font-black text-[10px] sm:text-xs text-yellow-300">
            {jackpots.major.toFixed(1)}
          </span>
        </div>

        {/* MINI (Green) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-2 py-0.5 rounded-lg border border-emerald-400/60 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 shadow-sm">
          <span className="font-serif font-bold text-[9px] sm:text-[10px] text-emerald-200 uppercase">
            MINI
          </span>
          <span className="font-mono font-black text-[10px] sm:text-xs text-white">
            {jackpots.mini.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}
