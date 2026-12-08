'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

const POOL_A_PLAYERS = [
  { id: 1, name: 'Person 1', bet: 100, totalBet: 15000, totalWon: 15800, net: '+800', spins: 42, best: '23× Bell' },
  { id: 2, name: 'Person 2', bet: 500, totalBet: 75000, totalWon: 118500, net: '+43,500', spins: 41, best: '150× Diamond' },
  { id: 3, name: 'Person 3', bet: 50, totalBet: 7500, totalWon: 5550, net: '−1,950', spins: 46, best: '23× Bell' }
];

const POOL_B_PLAYERS = [
  { id: 4, name: 'Person 4', bet: 200, totalBet: 30000, totalWon: 34800, net: '+4,800', spins: 55, best: '23× Bell' },
  { id: 5, name: 'Person 5', bet: 1000, totalBet: 150000, totalWon: 128000, net: '−22,000', spins: 48, best: '23× Bell' },
  { id: 6, name: 'Person 6', bet: 20, totalBet: 3000, totalWon: 3620, net: '+620', spins: 51, best: '23× Bell' },
  { id: 7, name: 'Person 7', bet: 300, totalBet: 45000, totalWon: 89700, net: '+44,700', spins: 41, best: '150× Diamond' }
];

export default function RoomsModal() {
  const { activeModal, setActiveModal, currentRoom, setCurrentRoom } = useSlotGame();
  if (activeModal !== 'rooms') return null;

  const currentList = currentRoom === 'Pool A' ? POOL_A_PLAYERS : POOL_B_PLAYERS;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-2xl rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white">
              365 <span className="text-amber-400">SLOTS</span> &bull; Social Pools (A & B)
            </h3>
            <p className="text-xs text-emerald-300 font-sans font-bold">Section 5 &bull; Real Simulated Group Play Example</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Room Switcher */}
        <div className="flex items-center gap-2 mb-5">
          {['Pool A', 'Pool B'].map((room) => (
            <button
              key={room}
              onClick={() => setCurrentRoom(room)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase transition ${
                currentRoom === room
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 border border-white/10 text-slate-300 hover:border-white/30'
              }`}
            >
              {room} {room === 'Pool A' ? '(High Variance Sample)' : '(Volume Play Sample)'}
            </button>
          ))}
        </div>

        {/* Info Callout */}
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3 mb-5 text-xs text-cyan-200 leading-relaxed font-sans">
          💡 <strong>What this demonstrates (Spec Page 5):</strong> Pools are social lobbies. Players do not play against each other; each spin is against the certified house RNG. Even when some players land a big Diamond 150× hit, the house edge locks in predictably over volume.
        </div>

        {/* Lobby Members Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60 mb-5">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 uppercase text-slate-400 bg-white/5">
                <th className="py-2.5 px-3">Player</th>
                <th className="py-2.5 px-3">Bet / Spin</th>
                <th className="py-2.5 px-3">Total Wagered</th>
                <th className="py-2.5 px-3">Total Paid</th>
                <th className="py-2.5 px-3">Player Net</th>
                <th className="py-2.5 px-3">Biggest Hit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {currentList.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.04]">
                  <td className="py-2.5 px-3 font-sans font-bold text-white flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{p.name}</span>
                  </td>
                  <td className="py-2.5 px-3 text-cyan-300">{formatCoins(p.bet)}</td>
                  <td className="py-2.5 px-3 text-slate-300">{formatCoins(p.totalBet)}</td>
                  <td className="py-2.5 px-3 text-slate-300">{formatCoins(p.totalWon)}</td>
                  <td className={`py-2.5 px-3 font-bold ${p.net.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {p.net}
                  </td>
                  <td className="py-2.5 px-3 text-amber-300 font-semibold">{p.best}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={() => setActiveModal(null)}
          className="w-full rounded-xl bg-cyan-500 py-2.5 font-bold text-slate-950 text-xs uppercase"
        >
          Join {currentRoom} & Spin
        </button>
      </div>
    </div>
  );
}
