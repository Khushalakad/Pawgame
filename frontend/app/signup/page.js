'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';

const AVATARS = ['🐱', '🐺', '🦊', '🐯', '🦁', '🤖', '👾', '🐾'];

const COUNTRIES = [
  'International (Licensed)',
  'United Kingdom',
  'European Union',
  'United States',
  'Canada',
  'Australia',
  'India'
];

const RANDOM_NAMES = [
  'CyberPaw99', 'NeonWhiskers', 'QuantumProwler', 'ApexFeline',
  'MechaPanther', 'ViperClaw', 'ShadowTail', 'HyperLynx'
];

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  const [gamerTag, setGamerTag] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐱');
  const [dob, setDob] = useState('2000-01-15');
  const [country, setCountry] = useState('International (Licensed)');
  const [agreed18, setAgreed18] = useState(true);

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // 1-Click Random 18+ Profile Generator for testing
  const handleRandomize = () => {
    const randomTag = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)] + Math.floor(Math.random() * 90 + 10);
    const randomAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    setGamerTag(randomTag);
    setEmail(`${randomTag.toLowerCase()}@pawgame.com`);
    setPassword('PawSecret123!');
    setConfirmPassword('PawSecret123!');
    setSelectedAvatar(randomAvatar);
    setDob('1999-06-20');
    setCountry('United Kingdom');
    setAgreed18(true);
    setStatusMsg({
      type: 'info',
      text: `Generated verified 18+ profile: ${randomTag}`
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: '', text: '' });

    if (password !== confirmPassword) {
      setStatusMsg({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    if (password.length < 6) {
      setStatusMsg({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }

    if (!agreed18) {
      setStatusMsg({
        type: 'error',
        text: 'Mandatory: You must certify you are at least 18 years of age.'
      });
      return;
    }

    setLoading(true);

    try {
      const result = await signup(gamerTag, email, password, selectedAvatar, dob, country);
      if (result.success) {
        setStatusMsg({
          type: 'success',
          text: `${result.message} Entering game…`
        });
        setTimeout(() => {
          router.push('/');
        }, 800);
      } else {
        setStatusMsg({
          type: 'error',
          text: result.message || 'Registration failed.'
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Registration failed. Please check inputs.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 text-slate-100 overflow-hidden">
      {/* 3D Realtime Canvas Engine */}
      <CyberScene3D variant="auth" />

      <Card3D maxTilt={7} className="relative z-10 w-full max-w-lg p-6 sm:p-8">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-cyan-500 p-0.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950 text-cyan-400 font-black text-lg">
                7
              </div>
            </div>
            <span className="font-extrabold tracking-wider text-xl text-white">
              SPIN<span className="bg-gradient-to-r from-amber-400 via-rose-400 to-cyan-400 bg-clip-text text-transparent">ROYALE</span>
            </span>
          </Link>
          <h2 className="text-2xl font-black text-white">Create 18+ Player Account</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Mandatory age verification &bull; Regulated Fair Play
          </p>
        </div>

        {/* 1-Click Instant Test Fill Button */}
        <div className="mb-5">
          <button
            type="button"
            onClick={handleRandomize}
            className="w-full py-2.5 px-4 rounded-xl border border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300 font-mono font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <span>🎲</span>
            <span>1-Click Autofill 18+ Test Profile</span>
          </button>
        </div>

        {/* Feedback Message Banner */}
        {statusMsg.text && (
          <div
            className={`mb-4 p-3 rounded-xl text-xs font-mono font-semibold text-center border ${
              statusMsg.type === 'error'
                ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                : statusMsg.type === 'success'
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                : 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* GamerTag */}
          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
              Gamer Tag / Username
            </label>
            <input
              type="text"
              required
              value={gamerTag}
              onChange={(e) => setGamerTag(e.target.value)}
              placeholder="e.g. CyberPaw99"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none font-mono"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="player@pawgame.com"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none font-mono"
            />
          </div>

          {/* Password & Confirm */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                Confirm
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Mandatory KYC: Date of Birth & Country */}
          <div className="p-3.5 rounded-2xl border border-purple-500/30 bg-purple-950/20 space-y-3">
            <div className="text-[11px] font-mono font-bold uppercase text-purple-300 flex items-center gap-1.5">
              <span>🆔</span>
              <span>18+ Age & Jurisdiction KYC Verification</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-slate-300 mb-1">
                  Date of Birth (Must be 18+)
                </label>
                <input
                  type="date"
                  required
                  value={dob}
                  max="2008-11-23"
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white focus:border-purple-400 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-300 mb-1">
                  Country / Jurisdiction
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white focus:border-purple-400 focus:outline-none font-mono"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Avatar Selector */}
            <div>
              <label className="block text-[11px] font-mono text-slate-300 mb-1.5">
                Select Player Avatar
              </label>
              <div className="flex flex-wrap gap-2">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setSelectedAvatar(av)}
                    className={`h-9 w-9 rounded-xl flex items-center justify-center text-lg transition border ${
                      selectedAvatar === av
                        ? 'border-cyan-400 bg-cyan-950 scale-110 shadow'
                        : 'border-white/10 bg-slate-950 hover:bg-white/5'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 18+ Legal Consent Checkbox */}
          <div className="flex items-start gap-2 pt-1">
            <input
              type="checkbox"
              id="agree-18"
              checked={agreed18}
              onChange={(e) => setAgreed18(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-white/20 bg-slate-950 text-cyan-500 focus:ring-cyan-400"
            />
            <label htmlFor="agree-18" className="text-xs text-slate-300 font-sans leading-relaxed">
              I certify that I am at least <strong>18 years of age</strong> and accept the platform&apos;s fair play rules and age compliance policy.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-mono font-bold text-sm tracking-wider uppercase bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 text-white shadow-lg shadow-rose-600/30 hover:brightness-110 disabled:opacity-50 transition"
          >
            {loading ? 'Verifying 18+ KYC…' : 'Complete 18+ Registration'}
          </button>
        </form>

        {/* Existing Account Footer Link */}
        <div className="text-center mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 font-mono">
          Already have an account?{' '}
          <Link href="/login" className="text-cyan-400 font-bold hover:underline">
            Sign In Here
          </Link>
        </div>
      </Card3D>
    </div>
  );
}
