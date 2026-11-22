'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

export default function WalletModal() {
  const {
    activeModal,
    setActiveModal,
    balance,
    ledger,
    deposit,
    withdraw,
    kyc
  } = useSlotGame();

  const [tab, setTab] = useState('deposit'); // 'deposit' | 'withdraw' | 'ledger'
  const [depositAmount, setDepositAmount] = useState(5000);
  const [withdrawAmount, setWithdrawAmount] = useState(10000);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  if (activeModal !== 'wallet') return null;

  const handleDeposit = () => {
    deposit(Number(depositAmount));
    setStatusMsg({ type: 'success', text: `Successfully credited ${formatCoins(depositAmount)} coins to wallet!` });
    setTimeout(() => setStatusMsg({ type: '', text: '' }), 3000);
  };

  const handleWithdraw = () => {
    const res = withdraw(Number(withdrawAmount));
    if (res.success) {
      setStatusMsg({ type: 'success', text: res.msg });
    } else {
      setStatusMsg({ type: 'error', text: res.msg });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Player Wallet & Financial Ledger
            </h3>
            <p className="text-xs text-slate-400">Segregated Player Funds &bull; Section 6 & 8</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Current Balance Banner */}
        <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-purple-950/40 p-4 mb-6 flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-mono">
              Available Cashable Balance
            </div>
            <div
              suppressHydrationWarning
              className="text-2xl sm:text-3xl font-black text-white font-mono mt-0.5"
            >
              {formatCoins(balance)} <span className="text-sm font-sans text-cyan-400">COINS</span>
            </div>
          </div>
          <div className="text-right">
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              kyc.status === 'Verified' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}>
              KYC: {kyc.status}
            </span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 gap-2 border-b border-white/10 pb-4 mb-5 text-xs font-bold uppercase">
          <button
            onClick={() => { setTab('deposit'); setStatusMsg({ type: '', text: '' }); }}
            className={`py-2 rounded-xl transition ${
              tab === 'deposit' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            + Deposit
          </button>
          <button
            onClick={() => { setTab('withdraw'); setStatusMsg({ type: '', text: '' }); }}
            className={`py-2 rounded-xl transition ${
              tab === 'withdraw' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            − Withdraw
          </button>
          <button
            onClick={() => { setTab('ledger'); setStatusMsg({ type: '', text: '' }); }}
            className={`py-2 rounded-xl transition ${
              tab === 'ledger' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            📜 Full Ledger
          </button>
        </div>

        {/* Notification */}
        {statusMsg.text && (
          <div className={`p-3 rounded-xl mb-4 text-xs font-semibold ${
            statusMsg.type === 'success' ? 'bg-emerald-950/60 border border-emerald-500 text-emerald-300' : 'bg-rose-950/60 border border-rose-500 text-rose-300'
          }`}>
            {statusMsg.text}
          </div>
        )}

        {/* Deposit Tab */}
        {tab === 'deposit' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Quick Preset Amount (Coins)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {[1000, 5000, 10000, 25000, 50000].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setDepositAmount(amt)}
                    className={`py-2 rounded-xl text-xs font-mono font-bold border ${
                      depositAmount === amt
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                        : 'border-white/10 bg-slate-900 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    +{formatCoins(amt)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Custom Deposit Coins
              </label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              onClick={handleDeposit}
              className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 py-3 font-bold text-white uppercase tracking-wider shadow-lg shadow-cyan-500/20 active:scale-95 transition text-xs"
            >
              Deposit Via Payment Gateway
            </button>
          </div>
        )}

        {/* Withdraw Tab */}
        {tab === 'withdraw' && (
          <div className="space-y-4">
            {kyc.status !== 'Verified' && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 p-3 text-xs text-amber-200 leading-relaxed">
                ⚠️ <strong>Withdrawals Require 18+ Verified KYC:</strong> To prevent fraud and comply with gaming regulations, identity verification is required prior to withdrawal.
                <button
                  onClick={() => setActiveModal('kyc')}
                  className="block font-bold underline mt-1 text-cyan-300 hover:text-white"
                >
                  Verify KYC Now (1-Click) &rarr;
                </button>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Withdrawal Amount (Coins)
              </label>
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              onClick={handleWithdraw}
              className="w-full rounded-xl bg-emerald-500 py-3 font-bold text-slate-950 uppercase tracking-wider shadow-lg shadow-emerald-500/20 active:scale-95 transition text-xs"
            >
              Withdraw to Verified Account
            </button>
          </div>
        )}

        {/* Ledger Tab (Page 8 Specification) */}
        {tab === 'ledger' && (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/60 max-h-64 overflow-y-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 uppercase text-slate-400 bg-white/5 sticky top-0">
                  <th className="py-2 px-3">Type</th>
                  <th className="py-2 px-3">Amount</th>
                  <th className="py-2 px-3">Balance After</th>
                  <th className="py-2 px-3">Reference</th>
                  <th className="py-2 px-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {ledger.map((entry) => (
                  <tr key={entry.id} className="hover:bg-white/[0.03]">
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        entry.type === 'WIN_CREDIT' || entry.type === 'DEPOSIT'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}>
                        {entry.type}
                      </span>
                    </td>
                    <td className={`py-2 px-3 font-bold ${
                      entry.type === 'WIN_CREDIT' || entry.type === 'DEPOSIT' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {entry.type === 'BET_DEBIT' || entry.type === 'WITHDRAW' ? '−' : '+'}{formatCoins(entry.amount)}
                    </td>
                    <td className="py-2 px-3 text-white">{formatCoins(entry.balanceAfter)}</td>
                    <td className="py-2 px-3 text-slate-400 text-[11px] truncate max-w-[120px]">{entry.ref}</td>
                    <td className="py-2 px-3 text-slate-500 text-[11px]">{entry.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
