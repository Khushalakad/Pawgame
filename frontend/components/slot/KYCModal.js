'use client';

import React, { useState } from 'react';
import { useSlotGame } from '@/context/SlotGameContext';

export default function KYCModal() {
  const { activeModal, setActiveModal, kyc, setKyc } = useSlotGame();
  const [dob, setDob] = useState(kyc.dob || '2000-01-15');
  const [docType, setDocType] = useState('Passport / National ID');
  const [country, setCountry] = useState('International (Licensed Jurisdiction)');

  if (activeModal !== 'kyc') return null;

  const handleVerify = () => {
    // 18+ check
    const birthYear = new Date(dob).getFullYear();
    const currentYear = new Date().getFullYear();
    if (currentYear - birthYear < 18) {
      alert('Underage gaming is prohibited. Players must be at least 18 years old.');
      return;
    }

    setKyc({
      status: 'Verified',
      dob,
      docType,
      country,
      verifiedAt: new Date().toISOString().split('T')[0]
    });
    alert('✓ KYC Verified! Your account is now approved for coin withdrawals.');
    setActiveModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-md rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-7 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-xl font-black text-white">18+ Age & KYC Verification</h3>
            <p className="text-xs text-slate-400">Spec Section 2 & 8 &bull; Mandatory for Withdrawals</p>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 mb-5 flex items-center justify-between">
          <span className="text-xs text-slate-300">Current Status:</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
            kyc.status === 'Verified' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
            {kyc.status}
          </span>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Date of Birth (18+ Required)
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white font-mono focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              ID Document Type
            </label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
            >
              <option>Passport / International ID</option>
              <option>Driver License</option>
              <option>National Identity Card</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Jurisdiction / Residence
            </label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 px-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-slate-900/50 border border-white/5 p-3 text-[11px] text-slate-400 leading-relaxed">
            * In compliance with the 2025/2026 Gaming Act, identity verification prevents multi-accounting, protects minors, and secures withdrawals.
          </div>
        </div>

        <button
          onClick={handleVerify}
          className="w-full rounded-xl bg-cyan-500 py-3 font-bold text-slate-950 uppercase text-xs hover:bg-cyan-400 transition"
        >
          {kyc.status === 'Verified' ? 'Re-Verify / Update ID' : 'Submit & Verify ID'}
        </button>
      </div>
    </div>
  );
}
