'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import { getGameById } from '@/lib/gamesCatalog';
import PinataSymbolIcon from './PinataSymbols';

export default function GameTabs() {
  const { spinHistory, stats, freeSpinsQuantity, activeGameId } = useSlotGame();
  const [activeTab, setActiveTab] = useState('paytable');
  const currentGame = getGameById(activeGameId);
  const symbolPaytable = currentGame.symbolLabels || [];
  const innerTheme = currentGame.theme?.inner;

  const netSession = stats.won - stats.wagered;

  return (
    <div className={`w-full rounded-[24px] sm:rounded-[28px] border-2 ${innerTheme?.tabsPanel || 'border-amber-400/50 bg-[#003c3b]/95'} backdrop-blur-xl p-3.5 sm:p-6 shadow-2xl`}>
      {/* Clean Tab Navigation */}
      <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-5">
        <div className={`flex flex-wrap items-center gap-1.5 p-1 rounded-xl border ${innerTheme?.tabsNav || 'bg-[#09332f] border-amber-400/30'} text-xs font-serif font-black`}>
          <button
            id="paytable-tab"
            onClick={() => setActiveTab('paytable')}
            className={`py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'paytable'
                ? `${innerTheme?.tabsActive || 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950'} shadow-md font-black`
                : 'text-slate-300 hover:text-white'
            }`}
          >
            📜 Paytable
          </button>
          <button
            id="history-tab"
            onClick={() => setActiveTab('history')}
            className={`py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'history'
                ? `${innerTheme?.tabsActive || 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950'} shadow-md font-black`
                : 'text-slate-300 hover:text-white'
            }`}
          >
            📑 My Spins ({spinHistory.length})
          </button>
          <button
            id="stats-tab"
            onClick={() => setActiveTab('stats')}
            className={`py-1.5 px-3.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'stats'
                ? `${innerTheme?.tabsActive || 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950'} shadow-md font-black`
                : 'text-slate-300 hover:text-white'
            }`}
          >
            📊 My Stats
          </button>
        </div>

        <div className={`text-[11px] font-mono ${innerTheme?.headerTitle || 'text-amber-300'} font-bold hidden sm:block`}>
          {currentGame.icon} {currentGame.displayName} &bull; 3&times;3
        </div>
      </div>

      {/* TAB 1: CLEAN PAYTABLE */}
      {activeTab === 'paytable' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl border border-amber-400/30 bg-slate-900/60 flex items-center gap-3">
              <div className="w-10 h-10 shrink-0">
                <PinataSymbolIcon symbol="WILD" game={currentGame} />
              </div>
              <div>
                <div className="font-bold text-amber-300">WILD Symbol</div>
                <div className="text-slate-300 text-[11px]">Substitutes for any regular symbol across all 5 paylines (3 rows + 2 diagonals).</div>
              </div>
            </div>
            <div className="p-3 rounded-xl border border-cyan-400/30 bg-slate-900/60 flex items-center gap-3">
              <div className="w-10 h-10 shrink-0">
                <PinataSymbolIcon symbol="SCATTER" game={currentGame} />
              </div>
              <div>
                <div className="font-bold text-cyan-300">SCATTER Bonus</div>
                <div className="text-slate-300 text-[11px]">Land 3 or more Scatters on the 3&times;3 grid to trigger {freeSpinsQuantity} Free Spins!</div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                  <th className="py-2.5 px-3">Symbol</th>
                  <th className="py-2.5 px-3">3 of a Kind (Line Payout)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {symbolPaytable.map((row) => (
                  <tr key={row.id} className="hover:bg-white/[0.04]">
                    <td className="py-2 px-3 font-sans font-bold text-white flex items-center gap-2.5">
                      <div className="w-7 h-7 shrink-0">
                        <PinataSymbolIcon symbol={row.id} game={currentGame} />
                      </div>
                      <span>{row.label}</span>
                    </td>
                    <td className="py-2 px-3 text-amber-400 font-black">{row.payout}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MY SPINS HISTORY */}
      {activeTab === 'history' && (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60 max-h-80 overflow-y-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 uppercase text-slate-400 bg-white/5 sticky top-0">
                <th className="py-2.5 px-3">Time</th>
                <th className="py-2.5 px-3">Bet</th>
                <th className="py-2.5 px-3">Mult</th>
                <th className="py-2.5 px-3">Result</th>
                <th className="py-2.5 px-3">Win</th>
                <th className="py-2.5 px-3">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {spinHistory.map((spin, idx) => (
                <tr key={idx} className="hover:bg-white/[0.04]">
                  <td className="py-2 px-3 text-slate-400 text-[11px]">{spin.timestamp}</td>
                  <td className="py-2 px-3 text-white">{formatCoins(spin.bet)}</td>
                  <td className="py-2 px-3 text-amber-400 font-bold">{spin.multiplier}×</td>
                  <td className="py-2 px-3 text-slate-300 text-[11px]">{spin.winPattern || 'Line Spin'}</td>
                  <td className={`py-2 px-3 font-bold ${spin.win > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {spin.win > 0 ? `+${formatCoins(spin.win)}` : '0'}
                  </td>
                  <td className="py-2 px-3 text-slate-200">{formatCoins(spin.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: CLEAN SESSION STATS */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3.5 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Spins Played</span>
            <span className="text-xl font-black text-white mt-1 block">
              {formatCoins(stats.spins)}
            </span>
          </div>
          <div className="p-3.5 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Total Bet</span>
            <span className="text-xl font-black text-white mt-1 block">
              {formatCoins(stats.wagered)}
            </span>
          </div>
          <div className="p-3.5 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Total Won</span>
            <span className="text-xl font-black text-emerald-400 mt-1 block">
              {formatCoins(stats.won)}
            </span>
          </div>
          <div className="p-3.5 rounded-xl border border-white/10 bg-slate-900/60 text-center">
            <span className="text-slate-400 block text-[10px] uppercase">Biggest Win</span>
            <span className="text-xl font-black text-amber-400 mt-1 block">
              {formatCoins(stats.biggest)}
            </span>
          </div>
          <div className="col-span-2 sm:col-span-4 p-3 rounded-xl border border-white/10 bg-slate-900/40 flex items-center justify-between px-4">
            <span className="text-slate-400 uppercase text-[11px]">Session Net</span>
            <span className={`text-base font-black ${netSession >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {netSession > 0 ? `+${formatCoins(netSession)}` : formatCoins(netSession)} Coins
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
