'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, PRESET_DEMO_ACCOUNTS } from '@/context/AuthContext';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';
import { PawLogo, LockIcon, MailIcon, ArrowRightIcon, CheckCircleIcon } from '@/components/Icons';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  const autofillDemo = (demoAccount) => {
    setEmail(demoAccount.email);
    setPassword(demoAccount.password);
    setStatusMsg({
      type: 'info',
      text: `Autofilled: ${demoAccount.gamerTag} (${demoAccount.rank})`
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
          text: `${result.message} Entering arena...`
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
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: 'Connection error. Demo credentials still work offline.'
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
      <div className="relative z-10 w-full max-w-md my-auto">
        <Card3D maxTilt={6} className="p-5 sm:p-8 border-white/10 bg-slate-950/85 backdrop-blur-2xl">
          {/* Header */}
          <div className="text-center mb-5 sm:mb-6">
            <div className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-fuchsia-600 to-cyan-500 p-0.5 shadow-lg shadow-purple-500/30 mb-3">
              <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950">
                <PawLogo className="h-6 w-6 sm:h-8 sm:w-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Gamer <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">Sign In</span>
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Sign in to sync stats, ranks & battle pass
            </p>
          </div>

          {/* Quick Dummy Credentials Autofill Bar */}
          <div className="mb-5 rounded-xl border border-cyan-500/20 bg-cyan-950/25 p-3 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
                Demo Accounts (Click to Fill)
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PRESET_DEMO_ACCOUNTS.slice(0, 2).map((acc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => autofillDemo(acc)}
                  className="flex flex-col items-start rounded-lg border border-white/5 bg-slate-900/70 p-2 text-left transition hover:border-cyan-400/50 hover:bg-cyan-500/10 active:scale-95"
                >
                  <span className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{acc.avatar}</span> {acc.gamerTag}
                  </span>
                  <span className="text-[10px] text-cyan-300/80 font-mono">Lv. {acc.level} &bull; Click to Fill</span>
                </button>
              ))}
            </div>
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

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                Gamer Email / ID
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

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Password
                </label>
                <span className="text-[10px] sm:text-[11px] text-slate-400">
                  Demo: <code className="text-cyan-400 font-mono">PawPass123!</code>
                </span>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <LockIcon className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2.5 pl-10 pr-4 text-base sm:text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-0"
                />
                Remember Rig
              </label>
              <span className="text-cyan-400/80 hover:text-cyan-300 cursor-pointer">
                Forgot Passkey?
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="relative w-full group overflow-hidden rounded-xl p-0.5 text-xs sm:text-sm font-bold shadow-lg shadow-cyan-500/20 transition-transform active:scale-[0.98] disabled:opacity-50 mt-1"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 transition-all duration-300 group-hover:opacity-90" />
              <span className="relative flex items-center justify-center gap-2 rounded-[10px] bg-slate-950/70 px-4 py-3 text-white backdrop-blur-sm group-hover:bg-transparent transition-all">
                {loading ? (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <span>Enter Pawgame Arena</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-5 text-center text-xs text-slate-400">
            Need a new player account?{' '}
            <Link href="/signup" className="font-bold text-cyan-400 hover:text-cyan-300 hover:underline">
              Register Gamer Tag
            </Link>
          </div>
        </Card3D>
      </div>
    </div>
  );
}
