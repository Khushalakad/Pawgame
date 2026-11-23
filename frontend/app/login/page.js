'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, PRESET_DEMO_ACCOUNTS } from '@/context/AuthContext';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  const autofillDemo = (demoAccount) => {
    setEmail(demoAccount.email);
    setPassword(demoAccount.password);
    setStatusMsg({
      type: 'info',
      text: `Autofilled: ${demoAccount.gamerTag} (${demoAccount.rank} · 18+ KYC Verified)`
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: '', text: '' });
    setLoading(true);

    try {
      const result = await login(email, password);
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
          text: result.message || 'Login failed. Please check credentials.'
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Login failed. Please click a Demo account or re-enter credentials.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 text-slate-100 overflow-hidden">
      {/* 3D Realtime Canvas Engine */}
      <CyberScene3D variant="auth" />

      <Card3D maxTilt={7} className="relative z-10 w-full max-w-md p-6 sm:p-8">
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
          <h2 className="text-2xl font-black text-white">Sign In to Play</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Access certified slot reels & 18+ player wallet
          </p>
        </div>

        {/* 1-Click Instant Demo Accounts Section */}
        <div className="mb-6">
          <div className="text-[11px] font-mono font-bold uppercase text-amber-400 mb-2 flex items-center justify-between">
            <span>⚡ 1-Click Demo Profiles (Pre-Verified)</span>
            <span className="text-slate-500">Tap to load</span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {PRESET_DEMO_ACCOUNTS.map((demo) => (
              <button
                key={demo.email}
                type="button"
                onClick={() => autofillDemo(demo)}
                className="flex items-center justify-between p-2.5 rounded-xl border border-white/10 bg-slate-950/70 hover:border-cyan-400/50 hover:bg-slate-950 transition text-left group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{demo.avatar}</span>
                  <div>
                    <div className="text-xs font-mono font-bold text-white group-hover:text-cyan-300">
                      {demo.gamerTag}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {demo.rank} &bull; <span className="text-emerald-400">18+ KYC ✓</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-cyan-400 font-mono font-bold group-hover:translate-x-0.5 transition">
                  Autofill →
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Message */}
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

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="gamer@pawgame.com"
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none font-mono"
            />
          </div>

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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-mono font-bold text-sm tracking-wider uppercase bg-gradient-to-r from-amber-500 via-rose-600 to-cyan-500 text-white shadow-lg shadow-rose-600/30 hover:brightness-110 disabled:opacity-50 transition"
          >
            {loading ? 'Authenticating…' : 'Sign In & Play'}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 font-mono">
          New player?{' '}
          <Link href="/signup" className="text-cyan-400 font-bold hover:underline">
            Create 18+ Account
          </Link>
        </div>
      </Card3D>
    </div>
  );
}
