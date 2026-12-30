'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';

export default function WalletModal() {
  const {
    activeModal,
    setActiveModal,
    balance,
    ledger,
    processClientPayment,
    submitQrDepositRequest,
    depositQr,
    depositRequests,
    requestWithdrawal,
    turnover,
    withdrawals,
    kyc
  } = useSlotGame();

  const [tab, setTab] = useState('deposit'); // 'deposit' | 'withdraw' | 'ledger'
  const [depositAmount, setDepositAmount] = useState(5000);
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking' | 'crypto'
  const [utrRef, setUtrRef] = useState('');
  const [zoomQr, setZoomQr] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState(5000);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  if (activeModal !== 'wallet') return null;

  // Turnover requirement progress (Requirement 14)
  const initialDeposit = turnover?.initialDeposit || 0;
  const totalSpun = turnover?.totalSpun || 0;
  const isTurnoverMet = totalSpun >= initialDeposit;
  const remainingToSpin = Math.max(0, initialDeposit - totalSpun);
  const progressPct = initialDeposit > 0 ? Math.min(100, Math.round((totalSpun / initialDeposit) * 100)) : 100;

  // Submit QR payment for manual Admin verification & credit, or process instant non-QR method
  const handleClientPayment = async () => {
    if (paymentMethod === 'upi') {
      setIsProcessingPayment(true);
      setStatusMsg({ type: 'info', text: 'Submitting QR deposit verification request to Admin...' });
      const res = await submitQrDepositRequest({
        amount: Number(depositAmount),
        paymentMethod: 'QR_UPI',
        transactionRef: utrRef.trim()
      });
      setIsProcessingPayment(false);
      if (res.success) {
        setUtrRef('');
        setStatusMsg({
          type: 'success',
          text: res.msg
        });
      } else {
        setStatusMsg({ type: 'error', text: res.msg || 'Could not submit QR deposit request.' });
      }
      return;
    }

    setIsProcessingPayment(true);
    setStatusMsg({ type: 'info', text: 'Processing transaction with secure payment gateway...' });

    setTimeout(() => {
      const res = processClientPayment({
        amount: Number(depositAmount),
        paymentMethod: paymentMethod.toUpperCase(),
        transactionRef: `PAY_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      });

      setIsProcessingPayment(false);
      if (res.success) {
        setStatusMsg({
          type: 'success',
          text: `Payment verified! ${formatCoins(depositAmount)} points successfully credited to your wallet balance.`
        });
      } else {
        setStatusMsg({ type: 'error', text: res.msg || 'Payment failed' });
      }
    }, 600);
  };

  // Submit withdrawal with two-step verification (Requirements 14 & 15)
  const handleWithdrawRequest = () => {
    const res = requestWithdrawal(Number(withdrawAmount));
    if (res.success) {
      setStatusMsg({ type: 'success', text: res.msg });
    } else {
      setStatusMsg({ type: 'error', text: res.msg });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-2xl rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white">
              365 <span className="text-amber-400">SLOTS</span> &bull; Wallet
            </h3>
            <p className="text-xs text-emerald-300 font-sans font-bold">
              Add Points &bull; Withdrawals &bull; Transaction History
            </p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Current Balance Banner */}
        <div className="rounded-2xl border-2 border-amber-400/50 bg-[#003c3b] p-4 mb-5 flex items-center justify-between shadow-lg">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-amber-300 font-mono font-bold">
              Available Player Balance
            </div>
            <div
              suppressHydrationWarning
              className="text-2xl sm:text-3xl font-serif font-black text-white mt-0.5"
            >
              🪙 {formatCoins(balance)} <span className="text-xs font-mono font-bold text-emerald-400">POINTS / COINS</span>
            </div>
          </div>
          <div className="text-right">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-mono font-bold ${
                kyc.status === 'Verified'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}
            >
              KYC: {kyc.status}
            </span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 gap-2 border-b border-amber-400/20 pb-4 mb-5 text-xs font-serif font-black uppercase">
          <button
            onClick={() => { setTab('deposit'); setStatusMsg({ type: '', text: '' }); }}
            className={`py-2 rounded-xl transition cursor-pointer ${
              tab === 'deposit' ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md font-black' : 'bg-[#003c3b] text-slate-300 hover:bg-[#003c3b]/80 border border-white/5'
            }`}
          >
            + Add Points (Deposit)
          </button>
          <button
            onClick={() => { setTab('withdraw'); setStatusMsg({ type: '', text: '' }); }}
            className={`py-2 rounded-xl transition cursor-pointer ${
              tab === 'withdraw' ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md font-black' : 'bg-[#003c3b] text-slate-300 hover:bg-[#003c3b]/80 border border-white/5'
            }`}
          >
            − Withdraw Points
          </button>
          <button
            onClick={() => { setTab('ledger'); setStatusMsg({ type: '', text: '' }); }}
            className={`py-2 rounded-xl transition cursor-pointer ${
              tab === 'ledger' ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md font-black' : 'bg-[#003c3b] text-slate-300 hover:bg-[#003c3b]/80 border border-white/5'
            }`}
          >
            📜 Full Ledger
          </button>
        </div>

        {/* Status Message */}
        {statusMsg.text && (
          <div
            className={`p-3 rounded-xl mb-4 text-xs font-semibold flex items-center justify-between ${
              statusMsg.type === 'success'
                ? 'bg-emerald-950/70 border border-emerald-500 text-emerald-300'
                : statusMsg.type === 'info'
                ? 'bg-cyan-950/70 border border-cyan-500 text-cyan-300'
                : 'bg-rose-950/70 border border-rose-500 text-rose-300'
            }`}
          >
            <span>{statusMsg.text}</span>
            <button onClick={() => setStatusMsg({ type: '', text: '' })} className="text-white ml-2 opacity-60 hover:opacity-100">✕</button>
          </div>
        )}

        {/* TAB 1: DEPOSIT / ADD POINTS (Requirement 11) */}
        {tab === 'deposit' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Select Points Amount to Buy
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {[1000, 5000, 10000, 25000, 50000].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setDepositAmount(amt)}
                    className={`py-2 rounded-xl text-xs font-mono font-bold border transition cursor-pointer ${
                      depositAmount === amt
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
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
                Custom Points Amount
              </label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {/* Select Payment Gateway Method */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Payment Method
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'upi', name: 'UPI / QR Code', icon: '📱' },
                  { id: 'card', name: 'Debit / Credit Card', icon: '💳' },
                  { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
                  { id: 'crypto', name: 'Instant USDT / Crypto', icon: '🪙' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition cursor-pointer ${
                      paymentMethod === m.id
                        ? 'border-cyan-400 bg-cyan-950/60 text-white'
                        : 'border-white/10 bg-slate-900/60 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-xl mb-1">{m.icon}</span>
                    <span className="text-[10px] font-bold font-mono">{m.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* QR Code Payment Integration (Spec Section 4.1) */}
            {paymentMethod === 'upi' && (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl border border-cyan-400/40 bg-slate-950/85 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    type="button"
                    onClick={() => depositQr?.imageDataUrl && setZoomQr((v) => !v)}
                    title={depositQr?.imageDataUrl ? 'Tap to enlarge QR code' : 'UPI QR Code'}
                    className={`${
                      zoomQr ? 'w-52 h-52' : 'w-28 h-28'
                    } shrink-0 rounded-xl bg-white p-1.5 shadow-md flex items-center justify-center overflow-hidden transition-all cursor-pointer`}
                  >
                    {depositQr?.imageDataUrl ? (
                      <img
                        src={depositQr.imageDataUrl}
                        alt="Admin Payment QR Code"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="UPI Scan and Pay QR Code">
                        <rect x="0" y="0" width="100" height="100" fill="#ffffff" />
                        <rect x="6" y="6" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="5" />
                        <rect x="13" y="13" width="12" height="12" fill="#0f172a" />
                        <rect x="68" y="6" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="5" />
                        <rect x="75" y="13" width="12" height="12" fill="#0f172a" />
                        <rect x="6" y="68" width="26" height="26" fill="none" stroke="#0f172a" strokeWidth="5" />
                        <rect x="13" y="75" width="12" height="12" fill="#0f172a" />
                        <path d="M40 8h8v8h-8zM52 12h8v12h-8zM40 24h8v8h-8zM10 42h12v8H10zM30 40h16v8H30zM54 38h10v14H54zM72 42h18v8H72zM40 56h12v10H40zM60 58h12v8H60zM78 60h14v12H78zM42 74h14v8H42zM62 72h10v20H62zM78 78h14v14H78z" fill="#0f172a" />
                      </svg>
                    )}
                  </button>
                  <div className="text-center sm:text-left font-mono text-xs space-y-1.5 flex-1">
                    <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                      <span className="text-cyan-300 font-bold uppercase">Scan QR &amp; Pay</span>
                      {depositQr?.imageDataUrl && (
                        <button
                          type="button"
                          onClick={() => setZoomQr((v) => !v)}
                          className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-400/40 text-[10px] cursor-pointer"
                        >
                          {zoomQr ? 'Shrink QR' : 'Zoom QR'}
                        </button>
                      )}
                    </div>
                    {depositQr?.upiId && (
                      <div className="text-slate-300 flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                        <span>
                          UPI ID: <strong className="text-white">{depositQr.upiId}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof navigator !== 'undefined' && navigator.clipboard) {
                              navigator.clipboard.writeText(depositQr.upiId);
                              setStatusMsg({ type: 'info', text: `Copied UPI ID: ${depositQr.upiId}` });
                            }
                          }}
                          className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-amber-300 text-[10px] cursor-pointer"
                        >
                          Copy
                        </button>
                      </div>
                    )}
                    <div className="text-[11px] text-slate-400 leading-relaxed">
                      {depositQr?.note ||
                        `Scan this QR and pay ${formatCoins(depositAmount)}, then submit below. Admin will verify and manually credit your points.`}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase text-slate-300 mb-1">
                    UTR / UPI Transaction Reference ID (After Paying on QR)
                  </label>
                  <input
                    type="text"
                    value={utrRef}
                    onChange={(e) => setUtrRef(e.target.value)}
                    placeholder="e.g. 432198765432 or payment note (optional)"
                    className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 px-3 text-xs text-white font-mono focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Checkout Confirmation Card */}
            <div className="p-3.5 rounded-2xl border border-white/10 bg-slate-900/80 text-xs font-mono">
              <div className="flex justify-between py-1 text-slate-400">
                <span>Points Requested:</span>
                <span className="text-white font-bold">+{formatCoins(depositAmount)} Coins</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span>Payment Method:</span>
                <span className="text-cyan-300 uppercase font-bold">{paymentMethod}</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span>Credit Mode:</span>
                <span className={paymentMethod === 'upi' ? 'text-amber-300 font-bold' : 'text-emerald-300 font-bold'}>
                  {paymentMethod === 'upi' ? 'Manual Admin Verification' : 'Instant Gateway'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-t border-white/10 pt-2 font-bold text-slate-200">
                <span>Turnover Requirement:</span>
                <span className="text-amber-400">100% Spin Playthrough</span>
              </div>
            </div>

            <button
              onClick={handleClientPayment}
              disabled={isProcessingPayment || depositAmount <= 0}
              className="w-full rounded-xl bg-gradient-to-r from-cyan-500 via-emerald-500 to-fuchsia-600 py-3 font-bold text-slate-950 uppercase tracking-wider shadow-lg active:scale-95 transition text-xs cursor-pointer disabled:opacity-50"
            >
              {isProcessingPayment
                ? 'Submitting...'
                : paymentMethod === 'upi'
                ? `I Have Paid ${formatCoins(depositAmount)} • Request Admin Credit`
                : `Complete Payment & Receive ${formatCoins(depositAmount)} Points`}
            </button>

            {/* Recent QR Deposit Requests Tracker */}
            {Array.isArray(depositRequests) && depositRequests.length > 0 && (
              <div className="pt-3 border-t border-white/10">
                <h4 className="text-xs font-mono font-bold text-slate-300 uppercase mb-2 flex items-center justify-between">
                  <span>Recent QR Deposit Requests</span>
                  <span className="text-[10px] text-amber-300">Admin Manual Credit</span>
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {depositRequests.slice(0, 10).map((req) => (
                    <div
                      key={req.id || req.requestId}
                      className="p-2.5 rounded-xl border border-white/10 bg-slate-900/70 flex items-center justify-between gap-2 text-xs font-mono"
                    >
                      <div>
                        <div className="text-white font-bold">
                          🪙 {formatCoins(req.status === 'CREDITED' && req.creditedAmount > 0 ? req.creditedAmount : req.amount)} Points
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Ref: {req.transactionRef || req.requestId} &bull; {req.requestedAt}
                        </div>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            req.status === 'CREDITED'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : req.status === 'REJECTED'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                          }`}
                        >
                          <span>{req.status === 'CREDITED' ? '✅' : req.status === 'REJECTED' ? '❌' : '⏳'}</span>
                          <span>
                            {req.status === 'PENDING_ADMIN_CREDIT'
                              ? 'Pending Admin Credit'
                              : req.status === 'CREDITED'
                              ? 'Credited'
                              : 'Rejected'}
                          </span>
                        </span>
                        {req.adminNote && (
                          <span className="text-[9px] text-slate-400 block mt-0.5">{req.adminNote}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: WITHDRAW / 2-STEP WITHDRAWAL WITH TURNOVER CHECK & OWNER APPROVAL (Requirements 14 & 15) */}
        {tab === 'withdraw' && (
          <div className="space-y-4">
            {/* Wagering Turnover Requirement Card (Requirement 14) */}
            <div className={`p-4 rounded-2xl border ${
              isTurnoverMet ? 'border-emerald-500/40 bg-emerald-950/20' : 'border-amber-500/40 bg-amber-950/20'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase text-slate-200 flex items-center gap-1.5">
                  <span>{isTurnoverMet ? '✅' : '🔒'}</span>
                  <span>Playthrough Progress</span>
                </span>
                <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full border ${
                  isTurnoverMet
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}>
                  {isTurnoverMet ? 'UNLOCKED' : 'PLAYTHROUGH REQUIRED'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono my-2.5">
                <div className="p-2 rounded-lg bg-slate-900/80 border border-white/5">
                  <span className="text-[10px] text-slate-400 block uppercase">Initial Inserted</span>
                  <span className="font-bold text-white">{formatCoins(initialDeposit)}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/80 border border-white/5">
                  <span className="text-[10px] text-slate-400 block uppercase">Total Spun</span>
                  <span className="font-bold text-cyan-400">{formatCoins(totalSpun)}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-900/80 border border-white/5">
                  <span className="text-[10px] text-slate-400 block uppercase">Remaining to Spin</span>
                  <span className={`font-bold ${remainingToSpin > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {formatCoins(remainingToSpin)}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/10 mt-2">
                <div
                  className={`h-full transition-all duration-500 ${
                    isTurnoverMet ? 'bg-gradient-to-r from-emerald-500 to-cyan-400' : 'bg-gradient-to-r from-amber-500 to-yellow-400'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {!isTurnoverMet && (
                <p className="text-[11px] text-amber-300/90 font-mono mt-2 leading-relaxed">
                  ⚠️ Spin <strong>{formatCoins(remainingToSpin)} more points</strong> to unlock withdrawals.
                </p>
              )}
            </div>

            {/* KYC Notice */}
            {kyc.status !== 'Verified' && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 p-3 text-xs text-amber-200 leading-relaxed">
                ⚠️ <strong>Withdrawals Require 18+ Verified KYC:</strong> Identity verification is required prior to withdrawal.
                <button
                  onClick={() => setActiveModal('kyc')}
                  className="block font-bold underline mt-1 text-cyan-300 hover:text-white cursor-pointer"
                >
                  Verify KYC Now (1-Click) &rarr;
                </button>
              </div>
            )}

            {/* Withdrawal Form */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Withdrawal Amount (Points / Coins)
              </label>
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
              />
              <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                Available to withdraw: {formatCoins(balance)} coins
              </span>
            </div>

            <button
              onClick={handleWithdrawRequest}
              disabled={!isTurnoverMet || kyc.status !== 'Verified' || withdrawAmount <= 0 || balance < withdrawAmount}
              className={`w-full rounded-xl py-3 font-bold uppercase tracking-wider text-xs shadow-lg transition cursor-pointer ${
                isTurnoverMet && kyc.status === 'Verified' && balance >= withdrawAmount && withdrawAmount > 0
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 active:scale-95'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
              }`}
            >
              {!isTurnoverMet
                ? '🔒 Complete Playthrough First'
                : 'Request Withdrawal'}
            </button>

            {/* Owner Approval Status Tracker (Requirement 15) */}
            <div className="mt-4 pt-3 border-t border-white/10">
              <h4 className="text-xs font-mono font-bold text-slate-300 uppercase mb-2 flex items-center justify-between">
                <span>Recent Withdrawal Requests</span>
                <span className="text-[10px] text-cyan-400">Owner Approval Desk</span>
              </h4>

              {withdrawals.length === 0 ? (
                <div className="text-center py-4 text-xs font-mono text-slate-500 bg-slate-900/40 rounded-xl border border-white/5">
                  No withdrawal requests yet.
                </div>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {withdrawals.map((req) => (
                    <div
                      key={req.id}
                      className="p-3 rounded-xl border border-white/10 bg-slate-900/60 flex items-center justify-between text-xs font-mono"
                    >
                      <div>
                        <div className="text-white font-bold">
                          🪙 {formatCoins(req.amount)} Coins
                        </div>
                        <div className="text-[10px] text-slate-400">
                          ID: {req.id} &bull; Requested: {req.requestedAt}
                        </div>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            req.status === 'APPROVED'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : req.status === 'REJECTED'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                          }`}
                        >
                          <span>{req.status === 'APPROVED' ? '✅' : req.status === 'REJECTED' ? '❌' : '⏳'}</span>
                          <span>{req.status === 'PENDING_OWNER_APPROVAL' ? 'Pending Owner Approval' : req.status}</span>
                        </span>
                        {req.ownerNote && (
                          <span className="text-[9px] text-slate-400 block mt-0.5">{req.ownerNote}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: FULL FINANCIAL LEDGER */}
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
                        entry.type === 'WIN_CREDIT' || entry.type === 'DEPOSIT' || entry.type === 'ADMIN_CREDIT'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}>
                        {entry.type}
                      </span>
                    </td>
                    <td className={`py-2 px-3 font-bold ${
                      entry.type === 'WIN_CREDIT' || entry.type === 'DEPOSIT' || entry.type === 'ADMIN_CREDIT' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {entry.type === 'BET_DEBIT' || entry.type === 'WITHDRAW' ? '−' : '+'}{formatCoins(entry.amount)}
                    </td>
                    <td className="py-2 px-3 text-white">{formatCoins(entry.balanceAfter)}</td>
                    <td className="py-2 px-3 text-slate-400 text-[11px] truncate max-w-[140px]">{entry.ref}</td>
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
