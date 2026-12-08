'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import SymbolIcon from './SymbolIcon';

export default function HistoryModal() {
  const { activeModal, setActiveModal, spinHistory } = useSlotGame();
  if (activeModal !== 'history') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-3xl rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white">
              365 <span className="text-amber-400">SLOTS</span> &bull; Spin History & Audit Log
            </h3>
            <p className="text-xs text-emerald-300 font-sans font-bold">Auditable RNG Stops & Outcome Verification &bull; Spec Section 4</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60 max-h-96 overflow-y-auto mb-4">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 uppercase text-slate-400 bg-white/5 sticky top-0">
                <th className="py-2.5 px-3">Spin ID</th>
                <th className="py-2.5 px-3">Time</th>
                <th className="py-2.5 px-3">Bet</th>
                <th className="py-2.5 px-3">RNG Stops</th>
                <th className="py-2.5 px-3">Result</th>
                <th className="py-2.5 px-3">Mult</th>
                <th className="py-2.5 px-3">Win</th>
                <th className="py-2.5 px-3">Balance After</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {spinHistory.map((spin, idx) => (
                <tr key={idx} className="hover:bg-white/[0.04]">
                  <td className="py-2 px-3 text-cyan-300 font-bold">{spin.spinId}</td>
                  <td className="py-2 px-3 text-slate-400 text-[11px]">{spin.timestamp}</td>
                  <td className="py-2 px-3 text-white">{formatCoins(spin.bet)}</td>
                  <td className="py-2 px-3 text-slate-300">[{spin.stops?.join(', ')}]</td>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-1">
                      {spin.line?.map((s, i) => (
                        <div key={i} className="w-5 h-5 flex items-center justify-center p-0.5 rounded bg-slate-950 border border-white/15">
                          <SymbolIcon symbol={s} />
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-2 px-3 text-amber-400 font-bold">{spin.multiplier}×</td>
                  <td className={`py-2 px-3 font-bold ${spin.win > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {spin.win > 0 ? `+${formatCoins(spin.win)}` : '0'}
                  </td>
                  <td className="py-2 px-3 text-slate-200">{formatCoins(spin.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed font-mono">
          * Each spin record is permanently saved with stop indices so external gaming auditors can mathematically re-verify every payout independently.
        </p>
      </div>
    </div>
  );
}
