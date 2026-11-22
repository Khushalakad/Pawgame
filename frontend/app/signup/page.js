'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';
import { PawLogo, LockIcon, MailIcon, UserIcon, ArrowRightIcon, CheckCircleIcon, SparklesIcon } from '@/components/Icons';

const AVATARS = ['🐱', '🐺', '🦊', '🐯', '🦁', '🤖', '👾', '🐾'];

const RANDOM_NAMES = [
  'CyberClawX', 'NeonWhiskers', 'QuantumProwler', 'ApexFeline',
  'MechaPanther', 'ViperPaw', 'ShadowTail', 'HyperLynx'
];

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  const [gamerTag, setGamerTag] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐱');
  const [agreed, setAgreed] = useState(true);

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  const handleRandomize = () => {
    const randomTag = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)] + Math.floor(Math.random() * 90 + 10);
    const randomAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    setGamerTag(randomTag);
    setEmail(`${randomTag.toLowerCase()}@pawgame.com`);
    setPassword('PawSecret2026!');
    setConfirmPassword('PawSecret2026!');
    setSelectedAvatar(randomAvatar);
    setStatusMsg({
      type: 'info',
      text: `Autofilled profile: ${randomTag}`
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

    if (!agreed) {
      setStatusMsg({ type: 'error', text: 'Please accept the Arena Code of Conduct.' });
      return;
    }

    setLoading(true);

    try {
      const result = await signup(gamerTag, email, password, selectedAvatar);
      if (result.success) {
        setStatusMsg({
          type: 'success',
          text: `${result.message} Spawning in Arena...`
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
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: 'Error connecting to server. Registered locally.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-center p-3.5 sm:p-6 lg:p-8 overflow-hidden">
      {/* 3D Realtime Graphics Background */}
      <CyberScene3D variant="auth" />

      {/* Foreground Container */}
      <div className="relative z-10 w-full max-w-lg my-auto">
        <Card3D maxTilt={6} className="p-5 sm:p-8 border-white/10 bg-slate-950/85 backdrop-blur-2xl">
          {/* Header */}
          <div className="text-center mb-5 sm:mb-6">
            <div className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-fuchsia-600 p-0.5 shadow-lg shadow-cyan-500/30 mb-3">
              <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950">
                <PawLogo className="h-6 w-6 sm:h-8 sm:w-8 text-fuchsia-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Create Gamer <span className="bg-gradient-to-r from-fuchsia-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">Identity</span>
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Claim your tag, pick your mascot & battle
            </p>
          </div>

          {/* Quick Randomizer Dummy Generator Button */}
          <div className="mb-5 flex flex-col sm:flex-row items-center justify-between gap-2 rounded-xl border border-fuchsia-500/20 bg-fuchsia-950/25 p-3 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <SparklesIcon className="h-4 w-4 text-fuchsia-400 shrink-0 animate-pulse" />
              <span className="text-xs font-semibold text-slate-200">Need instant credentials?</span>
            </div>
            <button
              type="button"
              onClick={handleRandomize}
              className="w-full sm:w-auto rounded-lg bg-gradient-to-r from-fuchsia-600 to-purple-600 px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-fuchsia-600/30 transition hover:brightness-110 active:scale-95"
            >
              🎲 Autofill Random Profile
            </button>
          </div>

          {/* Status Message Notification */}
          {statusMsg.text && (
            <div
              className={`mb-4 flex items-center gap-2 rounded-xl border p-3 text-xs font-medium ${
                statusMsg.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                  : statusMsg.type === 'info'
                  ? 'border-cyan-500/40 bg-cyan-950/40 text-cyan-300'
                  : 'border-rose-500/40 bg-rose-950/40 text-rose-300'
              }`}
            >
              {statusMsg.type === 'success' && <CheckCircleIcon className="h-4 w-4 shrink-0" />}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* Avatar Selector */}
          <div className="mb-4">
            <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Select Cyber Mascot
            </label>
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1.5">
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setSelectedAvatar(av)}
                  className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl text-lg sm:text-xl transition-all ${
                    selectedAvatar === av
                      ? 'border-2 border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-400/30 scale-105'
                      : 'border border-white/10 bg-slate-900/60 hover:border-white/30'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Gamer Tag / Username
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <UserIcon className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  required
                  value={gamerTag}
                  onChange={(e) => setGamerTag(e.target.value)}
                  placeholder="e.g. CyberClaw99"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2.5 pl-10 pr-4 text-base sm:text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <MailIcon className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="gamer@pawgame.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2.5 pl-10 pr-4 text-base sm:text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <LockIcon className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2.5 pl-10 pr-4 text-base sm:text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <LockIcon className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2.5 pl-10 pr-4 text-base sm:text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
                  />
                </div>
              </div>
            </div>

            <div className="pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-fuchsia-500 focus:ring-0"
                />
                I agree to the Arena Rules & Anti-Cheat Protocols
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="relative w-full group overflow-hidden rounded-xl p-0.5 text-xs sm:text-sm font-bold shadow-lg shadow-fuchsia-500/25 transition-transform active:scale-[0.98] disabled:opacity-50 mt-2"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 transition-all duration-300 group-hover:opacity-95" />
              <span className="relative flex items-center justify-center gap-2 rounded-[10px] bg-slate-950/70 px-4 py-3 text-white backdrop-blur-sm group-hover:bg-transparent transition-all">
                {loading ? (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <span>Spawn New Gamer ID</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-4 text-center text-xs text-slate-400">
            Already have a gamer profile?{' '}
            <Link href="/login" className="font-bold text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
              Sign In Here
            </Link>
          </div>
        </Card3D>
      </div>
    </div>
  );
}
