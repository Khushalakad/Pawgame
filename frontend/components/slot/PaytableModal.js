'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { getGameById } from '@/lib/gamesCatalog';
import PinataSymbolIcon from './PinataSymbols';

export default function PaytableModal() {
  const { activeModal, setActiveModal, freeSpinsQuantity, activeGameId } = useSlotGame();
  if (activeModal !== 'paytable') return null;
  const currentGame = getGameById(activeGameId);
  const symbolPaytable = currentGame.symbolLabels || [];
  const innerTheme = currentGame.theme?.inner;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className={`relative w-full max-w-2xl rounded-[28px] border-2 ${innerTheme?.tabsPanel || 'border-amber-400/60 bg-[#09332f]'} p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9)] my-auto max-h-[92vh] overflow-y-auto`}>
        <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white">
              {currentGame.icon} {currentGame.displayName} &bull; Paytable
            </h3>
            <p className="text-xs text-emerald-300 font-sans font-bold mt-0.5">
              3&times;3 Grid &bull; 5 Active Paylines (3 Rows + 2 Diagonals)
            </p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-5">
          <div className="p-3 rounded-xl border border-amber-400/30 bg-slate-900/60 flex items-center gap-3">
            <div className="w-10 h-10 shrink-0">
              <PinataSymbolIcon symbol="WILD" game={currentGame} />
            </div>
            <div>
              <div className="font-bold text-amber-300">WILD Symbol</div>
              <div className="text-slate-300 text-[11px]">Substitutes for regular symbols to complete lines.</div>
            </div>
          </div>
          <div className="p-3 rounded-xl border border-cyan-400/30 bg-slate-900/60 flex items-center gap-3">
            <div className="w-10 h-10 shrink-0">
              <PinataSymbolIcon symbol="SCATTER" game={currentGame} />
            </div>
            <div>
              <div className="font-bold text-cyan-300">SCATTER Bonus</div>
              <div className="text-slate-300 text-[11px]">3+ Scatters trigger {freeSpinsQuantity} Free Spins with multipliers.</div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60">
          <table className="w-full text-left text-xs sm:text-sm font-mono">
            <thead>
              <tr className="border-b border-white/10 text-[10px] uppercase text-slate-400 bg-white/5">
                <th className="py-2.5 px-3">Symbol</th>
                <th className="py-2.5 px-3">3 of a Kind</th>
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
    </div>
  );
}
