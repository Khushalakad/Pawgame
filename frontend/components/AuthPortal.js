/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, PRESET_DEMO_ACCOUNTS } from '@/context/AuthContext';
import Card3D from '@/components/Card3D';

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91' },
  { code: '+1', label: '🇺🇸 +1' },
  { code: '+44', label: '🇬🇧 +44' },
  { code: '+61', label: '🇦🇺 +61' },
  { code: '+49', label: '🇩🇪 +49' }
];

const AVATARS = ['🐱', '🐺', '🦊', '🐯', '🦁', '🤖', '👾', '🐾'];

const COUNTRIES = [
  'International (Licensed)',
  'India',
  'United Kingdom',
  'European Union',
  'United States',
  'Canada',
  'Australia'
];

const RANDOM_NAMES = [
  'CyberPaw99',
  'NeonWhiskers',
  'QuantumProwler',
  'ApexFeline',
  'MechaPanther',
  'ViperClaw',
  'ShadowTail',
  'HyperLynx'
];

/**
 * AuthPortal Component (3.1 Authentication Workflow + OTP Verification)
 * Presented immediately on portal landing and on /login & /signup:
 * Offers Phone Number Login (OTP Verification + Password fallback) and
 * New User Sign-up / Registration with Phone OTP Verification.
 */
export default function AuthPortal({
  initialMode = 'login', // 'login' | 'signup'
  redirectOnSuccess = false
}) {
  const router = useRouter();
  const { login, sendOtp, verifyOtpLogin, signup } = useAuth();

  const [mode, setMode] = useState(initialMode);
  const [loginMethod, setLoginMethod] = useState('otp'); // 'otp' | 'password'
  const [countryCode, setCountryCode] = useState('+91');

  // Phone Number Login state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [useEmailLogin, setUseEmailLogin] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginOtp, setLoginOtp] = useState('');
  const [loginOtpSent, setLoginOtpSent] = useState(false);
  const [loginDevOtp, setLoginDevOtp] = useState('');
  const [loginCooldown, setLoginCooldown] = useState(0);

  // New User Sign-up / Registration state
  const [gamerTag, setGamerTag] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupOtp, setSignupOtp] = useState('');
  const [signupOtpSent, setSignupOtpSent] = useState(false);
  const [signupDevOtp, setSignupDevOtp] = useState('');
  const [signupCooldown, setSignupCooldown] = useState(0);
  const [selectedAvatar, setSelectedAvatar] = useState('🦁');
  const [dob, setDob] = useState('2000-01-15');
  const [country, setCountry] = useState('International (Licensed)');
  const [agreed18, setAgreed18] = useState(true);

  const [sendingOtp, setSendingOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // Countdown tick for Login & Signup OTP resend timers
  useEffect(() => {
    if (loginCooldown <= 0 && signupCooldown <= 0) return;
    const timer = setInterval(() => {
      setLoginCooldown((prev) => (prev > 0 ? prev - 1 : 0));
      setSignupCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [loginCooldown, signupCooldown]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStatusMsg({ type: '', text: '' });
  };

  const handleSuccessRedirect = (loggedInUser) => {
    if (redirectOnSuccess) {
      setTimeout(() => {
        router.push(loggedInUser?.role === 'Admin' ? '/admin' : '/');
      }, 450);
    } else if (loggedInUser?.role === 'Admin') {
      setTimeout(() => router.push('/admin'), 450);
    }
  };

  const triggerSendLoginOtp = async (phoneOverride) => {
    const rawNum = (phoneOverride ?? loginIdentifier).replace(/\D/g, '');
    if (rawNum.length < 7) {
      setStatusMsg({ type: 'error', text: 'Enter a valid phone number (at least 7 digits) first.' });
      return;
    }

    setSendingOtp(true);
    setStatusMsg({ type: '', text: '' });
    try {
      const fullPhone = `${countryCode}${rawNum}`;
      const res = await sendOtp(fullPhone, 'login');
      if (res.success) {
        setLoginOtpSent(true);
        setLoginCooldown(30);
        setLoginDevOtp(res.devOtp || '');
        setStatusMsg({
          type: 'success',
          text: res.provider === 'ntfy' && res.ntfyTopic
            ? `📲 Free Mobile Push OTP sent! Open ntfy app or ntfy.sh/${res.ntfyTopic}`
            : res.smsSent
            ? `📲 OTP sent to ${res.to || `${countryCode} ${rawNum}`} via ${res.provider}!`
            : res.devOtp
            ? `✅ Instant OTP for ${rawNum}: ${res.devOtp} — tap "Fill Code" below to verify!`
            : res.message
        });
      } else {
        setStatusMsg({
          type: 'error',
          text: res.message || 'Could not send OTP.',
          suggestSignupPhone: res.code === 'USER_NOT_FOUND' ? rawNum : ''
        });
      }
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to send OTP. Please try again.' });
    } finally {
      setSendingOtp(false);
    }
  };

  const triggerSendSignupOtp = async (phoneOverride, autoFillCode = false) => {
    const rawNum = (phoneOverride ?? regPhone).replace(/\D/g, '');
    if (rawNum.length < 7) {
      setStatusMsg({ type: 'error', text: 'Enter a valid phone number (at least 7 digits) to receive OTP.' });
      return;
    }

    setSendingOtp(true);
    setStatusMsg({ type: '', text: '' });
    try {
      const fullPhone = `${countryCode}${rawNum}`;
      const res = await sendOtp(fullPhone, 'signup', regEmail);
      if (res.success) {
        setSignupOtpSent(true);
        setSignupCooldown(30);
        setSignupDevOtp(res.devOtp || '');
        if (autoFillCode && res.devOtp) {
          setSignupOtp(res.devOtp);
        }
        setStatusMsg({
          type: 'success',
          text: res.provider === 'ntfy' && res.ntfyTopic
            ? `📲 Free Mobile Push OTP sent! Open ntfy app or ntfy.sh/${res.ntfyTopic}`
            : res.smsSent
            ? `📲 OTP sent to ${res.to || `${countryCode} ${rawNum}`} via ${res.provider}!`
            : res.devOtp
            ? `✅ Instant OTP for ${rawNum}: ${res.devOtp} — tap "Fill Code" below to verify!`
            : res.message
        });
      } else {
        setStatusMsg({ type: 'error', text: res.message || 'Could not send signup OTP.' });
      }
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to send signup OTP. Please try again.' });
    } finally {
      setSendingOtp(false);
    }
  };

  const autofillDemo = async (demoAccount) => {
    setUseEmailLogin(false);
    setLoginIdentifier(demoAccount.phone);
    setLoginPassword(demoAccount.password);

    if (loginMethod === 'otp') {
      await triggerSendLoginOtp(demoAccount.phone);
    } else {
      setStatusMsg({
        type: 'info',
        text: `Autofilled: ${demoAccount.gamerTag} (${demoAccount.phone} · 18+ KYC Verified)`
      });
    }
  };

  const handleRandomizeSignup = async () => {
    const numSuffix = Math.floor(1000000 + Math.random() * 8999999);
    const randomPhone = `987${numSuffix}`;
    const randomTag =
      RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)] + Math.floor(Math.random() * 90 + 10);
    const randomAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];

    setGamerTag(randomTag);
    setRegPhone(randomPhone);
    setRegEmail(`${randomTag.toLowerCase()}@pawgame.com`);
    setRegPassword('PawSecret123!');
    setConfirmPassword('PawSecret123!');
    setSelectedAvatar(randomAvatar);
    setDob('1999-06-20');
    setCountry('India');
    setAgreed18(true);

    await triggerSendSignupOtp(randomPhone, true);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: '', text: '' });

    if (loginMethod === 'otp') {
      if (!loginOtpSent) {
        await triggerSendLoginOtp();
        return;
      }
      if (!/^\d{6}$/.test(loginOtp.trim())) {
        setStatusMsg({ type: 'error', text: 'Please enter the 6-digit OTP code sent to your phone.' });
        return;
      }

      setLoading(true);
      try {
        const fullPhone = `${countryCode}${loginIdentifier.replace(/\D/g, '')}`;
        const result = await verifyOtpLogin(fullPhone, loginOtp.trim());
        if (result.success) {
          setStatusMsg({ type: 'success', text: `${result.message} Entering 365 SLOTS…` });
          handleSuccessRedirect(result.user);
        } else {
          setStatusMsg({ type: 'error', text: result.message || 'OTP verification failed.' });
        }
      } catch {
        setStatusMsg({ type: 'error', text: 'OTP verification failed. Please request a new code.' });
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      const payloadId = useEmailLogin
        ? loginIdentifier.trim()
        : loginIdentifier.includes('@')
        ? loginIdentifier.trim()
        : `${countryCode}${loginIdentifier.replace(/\D/g, '')}`;

      const result = await login(payloadId, loginPassword);
      if (result.success) {
        setStatusMsg({
          type: 'success',
          text: `${result.message} Entering 365 SLOTS…`
        });
        handleSuccessRedirect(result.user);
      } else {
        setStatusMsg({
          type: 'error',
          text: result.message || 'Login failed. Check your phone number and password.'
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Login failed. Please select a Demo account or re-enter your phone number.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: '', text: '' });

    if (regPassword !== confirmPassword) {
      setStatusMsg({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    if (regPassword.length < 6) {
      setStatusMsg({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    if (!signupOtpSent) {
      await triggerSendSignupOtp();
      return;
    }
    if (!/^\d{6}$/.test(signupOtp.trim())) {
      setStatusMsg({ type: 'error', text: 'Please enter the 6-digit phone verification OTP.' });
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
      const fullPhone = `${countryCode}${regPhone.replace(/\D/g, '')}`;
      const result = await signup({
        gamerTag,
        phone: fullPhone,
        email: regEmail,
        password: regPassword,
        otp: signupOtp.trim(),
        avatar: selectedAvatar,
        dob,
        country
      });

      if (result.success) {
        setStatusMsg({
          type: 'success',
          text: `${result.message} Entering 365 SLOTS…`
        });
        if (redirectOnSuccess) {
          setTimeout(() => {
            router.push('/');
          }, 500);
        }
      } else {
        setStatusMsg({
          type: 'error',
          text: result.message || 'Registration failed.'
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Registration failed. Please check your phone OTP and inputs.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card3D
      maxTilt={6}
      className="relative z-10 w-full max-w-lg mx-auto p-5 sm:p-8 rounded-[28px] border-2 border-amber-400/65 bg-[#003c3b]/95 shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_40px_rgba(251,191,36,0.32)]"
    >
      {/* Brand Header */}
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-2.5 mb-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-amber-400/50 bg-[#09332f] overflow-hidden shadow-md">
            <img
              src="/567slots/logo.png"
              alt="365 SLOTS"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <span className="font-serif font-black tracking-[3px] text-2xl text-white">
            365 <span className="text-amber-400">SLOTS</span>
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-serif font-black text-white">
          {mode === 'login' ? 'Phone Number Login' : 'New User Sign-up / Registration'}
        </h1>
        <p className="text-xs text-emerald-300 mt-1 font-sans font-bold">
          {mode === 'login'
            ? 'Verify with 6-digit SMS OTP or password to play'
            : 'Verify your phone number via OTP & complete 18+ KYC'}
        </p>
      </div>

      {/* Primary Workflow Switcher: Phone Number Login vs New User Registration */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#09332f] border border-amber-400/35 mb-4">
        <button
          type="button"
          onClick={() => switchMode('login')}
          className={`py-2.5 px-3 rounded-xl font-mono text-xs font-black uppercase tracking-wide transition cursor-pointer flex items-center justify-center gap-1.5 ${
            mode === 'login'
              ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-amber-300'
          }`}
        >
          <span>📱</span>
          <span>Phone Login</span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('signup')}
          className={`py-2.5 px-3 rounded-xl font-mono text-xs font-black uppercase tracking-wide transition cursor-pointer flex items-center justify-center gap-1.5 ${
            mode === 'signup'
              ? 'bg-gradient-to-r from-lime-400 via-emerald-500 to-green-600 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-emerald-300'
          }`}
        >
          <span>✨</span>
          <span>New Sign-Up</span>
        </button>
      </div>

      {/* Status Alert Banner */}
      {statusMsg.text && (
        <div
          className={`mb-4 p-3 rounded-xl text-xs font-mono font-semibold text-center border ${
            statusMsg.type === 'error'
              ? 'bg-rose-500/20 border-rose-500 text-rose-300'
              : statusMsg.type === 'success'
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
              : 'bg-amber-500/20 border-amber-500 text-amber-300'
          }`}
        >
          <div>{statusMsg.text}</div>
          {statusMsg.suggestSignupPhone && (
            <button
              type="button"
              onClick={() => {
                const phoneToReg = statusMsg.suggestSignupPhone;
                setRegPhone(phoneToReg);
                switchMode('signup');
                triggerSendSignupOtp(phoneToReg);
              }}
              className="mt-2 px-3 py-1 rounded-lg bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 hover:bg-emerald-500/40 font-bold uppercase text-[11px] transition cursor-pointer"
            >
              Register {countryCode} {statusMsg.suggestSignupPhone} &amp; Send OTP →
            </button>
          )}
        </div>
      )}

      {mode === 'login' ? (
        <div>
          {/* Login Method Sub-Tabs: OTP vs Password */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black/30 border border-white/10 mb-4 text-[11px] font-mono font-bold">
            <button
              type="button"
              onClick={() => {
                setLoginMethod('otp');
                setUseEmailLogin(false);
                setStatusMsg({ type: '', text: '' });
              }}
              className={`py-1.5 rounded-lg transition cursor-pointer ${
                loginMethod === 'otp'
                  ? 'bg-emerald-500/25 border border-emerald-400/60 text-emerald-300 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📲 OTP Verification
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMethod('password');
                setStatusMsg({ type: '', text: '' });
              }}
              className={`py-1.5 rounded-lg transition cursor-pointer ${
                loginMethod === 'password'
                  ? 'bg-amber-500/25 border border-amber-400/60 text-amber-300 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🔑 Password / Email
            </button>
          </div>

          {/* 1-Click Instant Demo Phone Accounts */}
          <div className="mb-4">
            <div className="text-[11px] font-mono font-bold uppercase text-amber-400 mb-2 flex items-center justify-between">
              <span>⚡ Demo Phone Accounts</span>
              <span className="text-slate-400">
                {loginMethod === 'otp' ? 'Tap to fill & send OTP' : 'Tap to fill'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {PRESET_DEMO_ACCOUNTS.map((demo) => (
                <button
                  key={demo.phone}
                  type="button"
                  onClick={() => autofillDemo(demo)}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-amber-400/30 bg-[#09332f]/80 hover:border-amber-400 hover:bg-[#09332f] transition text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{demo.avatar}</span>
                    <div>
                      <div className="text-xs font-mono font-bold text-white group-hover:text-amber-300">
                        {demo.gamerTag} &bull; {demo.phone}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {demo.rank} &bull; <span className="text-emerald-400">18+ KYC ✓</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-amber-400 font-mono font-bold group-hover:translate-x-0.5 transition">
                    {loginMethod === 'otp' ? 'Send OTP →' : 'Autofill →'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-mono font-bold text-slate-300 uppercase">
                  {loginMethod === 'password' && useEmailLogin ? 'Email Address' : 'Phone Number'}
                </label>
                {loginMethod === 'password' && (
                  <button
                    type="button"
                    onClick={() => {
                      setUseEmailLogin(!useEmailLogin);
                      setLoginIdentifier('');
                    }}
                    className="text-[11px] font-mono text-amber-300 hover:underline cursor-pointer"
                  >
                    {useEmailLogin ? 'Switch to Phone Number' : 'Use Email instead'}
                  </button>
                )}
              </div>

              {loginMethod === 'password' && useEmailLogin ? (
                <input
                  type="email"
                  required
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  placeholder="gamer@pawgame.com"
                  className="w-full rounded-xl border border-amber-400/30 bg-[#09332f] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
                />
              ) : (
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country Code"
                    className="rounded-xl border border-amber-400/30 bg-[#09332f] px-2.5 py-2.5 text-xs text-amber-200 focus:border-amber-400 focus:outline-none font-mono font-bold"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    value={loginIdentifier}
                    onChange={(e) => {
                      setLoginIdentifier(e.target.value);
                      if (loginOtpSent) {
                        setLoginOtpSent(false);
                        setLoginOtp('');
                        setLoginDevOtp('');
                      }
                    }}
                    placeholder="9876543210"
                    className="flex-1 min-w-0 rounded-xl border border-amber-400/30 bg-[#09332f] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
                  />
                  {loginMethod === 'otp' && (
                    <button
                      type="button"
                      disabled={sendingOtp || loginCooldown > 0}
                      onClick={() => triggerSendLoginOtp()}
                      className="shrink-0 px-3 rounded-xl border border-emerald-400/60 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 font-mono text-xs font-black uppercase transition disabled:opacity-50 cursor-pointer"
                    >
                      {sendingOtp ? 'Sending…' : loginCooldown > 0 ? `${loginCooldown}s` : loginOtpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  )}
                </div>
              )}
            </div>

            {loginMethod === 'otp' ? (
              loginOtpSent && (
                <div className="p-3.5 rounded-2xl border border-emerald-400/40 bg-black/30 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-emerald-300 font-bold uppercase">Enter 6-Digit OTP</span>
                    {loginDevOtp && (
                      <button
                        type="button"
                        onClick={() => setLoginOtp(loginDevOtp)}
                        className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/60 text-amber-200 font-bold hover:bg-amber-400/30 transition cursor-pointer"
                      >
                        Fill Code: {loginDevOtp}
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    required
                    value={loginOtp}
                    onChange={(e) => setLoginOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="• • • • • •"
                    className="w-full rounded-xl border border-emerald-400/50 bg-[#09332f] px-4 py-3 text-center text-lg tracking-[0.5em] text-white font-mono font-black focus:border-amber-400 focus:outline-none"
                  />
                </div>
              )
            ) : (
              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-amber-400/30 bg-[#09332f] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading || sendingOtp}
              className="w-full py-3.5 px-4 rounded-xl font-sans font-black text-sm tracking-wider uppercase bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 text-slate-950 shadow-lg shadow-emerald-600/30 hover:brightness-110 disabled:opacity-50 transition cursor-pointer"
            >
              {loading
                ? 'Verifying…'
                : loginMethod === 'otp'
                ? loginOtpSent
                  ? 'Verify OTP & Sign In'
                  : 'Send OTP Code'
                : 'Sign In & Play'}
            </button>
          </form>
        </div>
      ) : (
        <div>
          <div className="mb-4">
            <button
              type="button"
              onClick={handleRandomizeSignup}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-400/40 bg-[#09332f] hover:border-amber-400 text-amber-300 font-mono font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>🎲</span>
              <span>1-Click Autofill 18+ Phone &amp; OTP</span>
            </button>
          </div>

          <form onSubmit={handleSignupSubmit} className="space-y-3.5">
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
                className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                Phone Number &amp; OTP Verification
              </label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  aria-label="Country Code"
                  className="rounded-xl border border-white/15 bg-slate-950/90 px-2.5 py-2.5 text-xs text-amber-200 focus:border-amber-400 focus:outline-none font-mono font-bold"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => {
                    setRegPhone(e.target.value);
                    if (signupOtpSent) {
                      setSignupOtpSent(false);
                      setSignupOtp('');
                      setSignupDevOtp('');
                    }
                  }}
                  placeholder="9876543210"
                  className="flex-1 min-w-0 rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
                />
                <button
                  type="button"
                  disabled={sendingOtp || signupCooldown > 0}
                  onClick={() => triggerSendSignupOtp()}
                  className="shrink-0 px-3 rounded-xl border border-emerald-400/60 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 font-mono text-xs font-black uppercase transition disabled:opacity-50 cursor-pointer"
                >
                  {sendingOtp ? 'Sending…' : signupCooldown > 0 ? `${signupCooldown}s` : signupOtpSent ? 'Resend' : 'Send OTP'}
                </button>
              </div>
            </div>

            {signupOtpSent && (
              <div className="p-3 rounded-2xl border border-emerald-400/40 bg-black/30 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-emerald-300 font-bold uppercase">6-Digit Phone OTP</span>
                  {signupDevOtp && (
                    <button
                      type="button"
                      onClick={() => setSignupOtp(signupDevOtp)}
                      className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/60 text-amber-200 font-bold hover:bg-amber-400/30 transition cursor-pointer"
                    >
                      Fill Code: {signupDevOtp}
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={signupOtp}
                  onChange={(e) => setSignupOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="• • • • • •"
                  className="w-full rounded-xl border border-emerald-400/50 bg-[#09332f] px-4 py-2.5 text-center text-base tracking-[0.5em] text-white font-mono font-black focus:border-amber-400 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                Email Address <span className="text-slate-500 normal-case">(Optional)</span>
              </label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="player@pawgame.com"
                className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-300 mb-1 uppercase">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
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
                  className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Mandatory 18+ KYC */}
            <div className="p-3 rounded-2xl border border-amber-400/25 bg-[#09332f]/70 space-y-2.5">
              <div className="text-[11px] font-mono font-bold uppercase text-amber-300 flex items-center gap-1.5">
                <span>🆔</span>
                <span>18+ Age &amp; Jurisdiction KYC Verification</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-mono text-slate-300 mb-1">
                    Date of Birth (18+)
                  </label>
                  <input
                    type="date"
                    required
                    value={dob}
                    max="2008-11-23"
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-300 mb-1">
                    Country / Jurisdiction
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none font-mono"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-300 mb-1">
                  Select Player Avatar
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setSelectedAvatar(av)}
                      className={`h-8 w-8 rounded-lg flex items-center justify-center text-base transition border cursor-pointer ${
                        selectedAvatar === av
                          ? 'border-amber-400 bg-amber-950/70 scale-110 shadow'
                          : 'border-white/10 bg-slate-950 hover:bg-white/5'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-0.5">
              <input
                type="checkbox"
                id="portal-agree-18"
                checked={agreed18}
                onChange={(e) => setAgreed18(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-white/20 bg-slate-950 text-emerald-500 focus:ring-amber-400"
              />
              <label htmlFor="portal-agree-18" className="text-xs text-slate-300 font-sans leading-relaxed">
                I certify that I am at least <strong>18 years of age</strong> and accept the platform&apos;s fair play rules and age compliance policy.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading || sendingOtp}
              className="w-full py-3.5 px-4 rounded-xl font-sans font-black text-sm tracking-wider uppercase bg-gradient-to-r from-lime-500 via-emerald-500 to-green-600 text-slate-950 shadow-lg shadow-emerald-600/30 hover:brightness-110 disabled:opacity-50 transition cursor-pointer"
            >
              {loading ? 'Verifying OTP & KYC…' : signupOtpSent ? 'Verify OTP & Register' : 'Send Verification OTP'}
            </button>
          </form>
        </div>
      )}
    </Card3D>
  );
}
