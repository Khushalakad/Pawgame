'use client';

import React, { useState } from 'react';
import { useAuth, calculateAge } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';

const COUNTRIES = [
  'International (Licensed Jurisdiction)',
  'United Kingdom',
  'European Union',
  'United States',
  'Canada',
  'Australia',
  'India'
];

export default function KYCModal() {
  const { user, updateKyc, kycModalOpen, setKycModalOpen } = useAuth();
  const { activeModal, setActiveModal, setKyc } = useSlotGame();

  const isOpen = activeModal === 'kyc' || kycModalOpen;
  const closeModal = () => {
    setActiveModal(null);
    setKycModalOpen(false);
  };

  const [dob, setDob] = useState(user?.dob || '2000-01-15');
  const [docType, setDocType] = useState('Passport');
  const [docNumber, setDocNumber] = useState('P98765432');
  const [country, setCountry] = useState(user?.country || 'United Kingdom');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  if (!isOpen) return null;

  const handleVerify = (e) => {
    e.preventDefault();
    const age = calculateAge(dob);
    if (age < 18) {
      setFeedback({
        type: 'error',
        text: 'Age check failed: Players must be at least 18 years old.'
      });
      return;
    }

    const res = updateKyc({
      dob,
      country,
      documentType: docType,
      documentNumber: docNumber
    });

    if (res.success) {
      setKyc({
        status: 'Verified',
        dob,
        country,
        verifiedAt: new Date().toISOString().split('T')[0]
      });
      setFeedback({
        type: 'success',
        text: res.message
      });
      setTimeout(() => {
        closeModal();
      }, 1200);
    } else {
      setFeedback({
        type: 'error',
        text: res.message
      });
    }
  };

  const isVerified = user?.kycStatus === 'Verified';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto select-none">
      <div className="relative w-full max-w-md rounded-[28px] border-2 border-amber-400/60 bg-[#09332f] p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.3)] my-auto">
        <div className="flex items-center justify-between border-b border-amber-400/30 pb-4 mb-5">
          <div>
            <h3 className="text-xl font-serif font-black text-white">365 <span className="text-amber-400">SLOTS</span> &bull; 18+ Verification</h3>
            <p className="text-xs text-emerald-300 font-sans font-bold mt-0.5">
              Identity check for player withdrawals
            </p>
          </div>
          <button
            onClick={closeModal}
            className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Current Status Pill */}
        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 mb-5 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-300">Player KYC Status:</span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${
              isVerified
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}
          >
            {isVerified ? '✓ 18+ Verified' : 'Action Required'}
          </span>
        </div>

        {feedback.text && (
          <div
            className={`mb-4 p-3 rounded-xl text-xs font-mono font-semibold text-center border ${
              feedback.type === 'error'
                ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                : 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {isVerified ? (
          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs font-mono space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Verified Player:</span>
                <span className="text-white font-bold">{user?.gamerTag}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date of Birth:</span>
                <span className="text-white font-bold">{user?.dob} (18+ Verified)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Jurisdiction:</span>
                <span className="text-white font-bold">{user?.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Withdrawals:</span>
                <span className="text-emerald-400 font-bold">UNLOCKED ✓</span>
              </div>
            </div>

            <button
              onClick={closeModal}
              className="w-full py-3 rounded-xl bg-slate-800 text-white font-mono font-bold text-xs uppercase hover:bg-slate-700 transition"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4 mb-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Date of Birth (Must be 18+)
              </label>
              <input
                type="date"
                required
                max="2008-11-23"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Country / Legal Jurisdiction
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  ID Document
                </label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
                >
                  <option value="Passport">Passport</option>
                  <option value="Driving License">Driving License</option>
                  <option value="National ID">National ID Card</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  ID Number
                </label>
                <input
                  type="text"
                  required
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  placeholder="ID Number"
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-mono font-bold text-xs tracking-wider uppercase hover:brightness-110 transition shadow-lg"
            >
              Confirm 18+ KYC Verification
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
