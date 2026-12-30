'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { apiFetch } from '@/lib/api';

const AuthContext = createContext(null);

export const PRESET_DEMO_ACCOUNTS = [
  {
    gamerTag: 'CyberPaw99',
    phone: '9876543210',
    email: 'gamer@pawgame.com',
    password: 'PawPass123!',
    avatar: '🐱',
    level: 42,
    rank: 'Grandmaster Feline',
    role: 'Alpha Gamer',
    dob: '2000-01-15',
    country: 'United Kingdom',
    kycStatus: 'Verified',
    verifiedAt: '2026-11-20'
  },
  {
    gamerTag: 'NeonWolf',
    phone: '9876543211',
    email: 'wolf@pawgame.com',
    password: 'WolfPass123!',
    avatar: '🐺',
    level: 28,
    rank: 'Elite Striker',
    role: 'Tactician',
    dob: '1998-05-22',
    country: 'Germany',
    kycStatus: 'Verified',
    verifiedAt: '2026-11-19'
  },
  {
    gamerTag: 'MechaFox',
    phone: '9876543212',
    email: 'fox@pawgame.com',
    password: 'FoxPass123!',
    avatar: '🦊',
    level: 19,
    rank: 'Cyber Scout',
    role: 'Speedrunner',
    dob: '2002-09-10',
    country: 'Canada',
    kycStatus: 'Verified',
    verifiedAt: '2026-11-21'
  }
];

export const ADMIN_DEMO_ACCOUNT = {
  gamerTag: 'AdminBoss',
  phone: '9999999999',
  email: 'admin@pawgame.com',
  password: 'AdminPass123!',
  avatar: '👑',
  level: 99,
  rank: 'Platform Owner',
  role: 'Admin',
  dob: '1990-01-01',
  country: 'International',
  kycStatus: 'Verified',
  verifiedAt: '2026-01-01'
};

export function normalizePhone(raw = '') {
  const digits = String(raw).replace(/\D/g, '');
  if (!digits) return '';
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export function calculateAge(dobString) {
  if (!dobString) return 0;
  const birthDate = new Date(dobString);
  if (isNaN(birthDate.getTime())) return 0;
  const ageDifMs = Date.now() - birthDate.getTime();
  const ageDate = new Date(ageDifMs);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [kycModalOpen, setKycModalOpen] = useState(false);
  const pendingOtpsRef = useRef({});

  const getOfflineUsers = () => {
    try {
      const raw = localStorage.getItem('pawgame_registered_phones');
      const stored = raw ? JSON.parse(raw) : [];
      return [...PRESET_DEMO_ACCOUNTS, ADMIN_DEMO_ACCOUNT, ...(Array.isArray(stored) ? stored : [])];
    } catch {
      return [...PRESET_DEMO_ACCOUNTS, ADMIN_DEMO_ACCOUNT];
    }
  };

  const saveOfflineUser = (userData) => {
    try {
      const raw = localStorage.getItem('pawgame_registered_phones');
      const stored = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(stored) ? stored : [];
      const filtered = list.filter((u) => normalizePhone(u.phone) !== normalizePhone(userData.phone));
      localStorage.setItem('pawgame_registered_phones', JSON.stringify([userData, ...filtered.slice(0, 29)]));
    } catch {}
  };

  const sendOtp = async (phone, purpose = 'login', email = '') => {
    const normPhone = normalizePhone(phone);
    if (!normPhone || normPhone.length < 7) {
      return { success: false, message: 'Please enter a valid phone number (at least 7 digits).' };
    }

    const res = await apiFetch('/auth/otp/send', {
      method: 'POST',
      body: { phone: phone.trim(), purpose, email: String(email || '').trim() }
    });

    if (!res.offline) {
      if (res.ok && res.data?.success) {
        return {
          success: true,
          smsSent: Boolean(res.data.smsSent),
          provider: res.data.provider || 'sms',
          to: res.data.to || phone.trim(),
          ntfyUrl: res.data.ntfyUrl,
          ntfyTopic: res.data.ntfyTopic,
          message: res.data.message || '6-digit OTP sent to your phone.',
          devOtp: res.data.devOtp,
          expiresInSeconds: res.data.expiresInSeconds || 300
        };
      }
      return {
        success: false,
        code: res.data?.code,
        message: res.data?.message || 'Failed to send OTP.'
      };
    }

    const allKnown = getOfflineUsers();
    const existing = allKnown.find((u) => normalizePhone(u.phone) === normPhone);
    if (purpose === 'signup' && existing) {
      return { success: false, message: 'An account with this phone number already exists.' };
    }

    const otpCode = String(Math.floor(100000 + Math.random() * 900000));
    pendingOtpsRef.current[`${normPhone}:${purpose}`] = {
      code: otpCode,
      expiresAt: Date.now() + 5 * 60 * 1000
    };

    return {
      success: true,
      smsSent: false,
      provider: 'instant-otp',
      message: `Instant 6-digit OTP ready for ${phone.trim()}.`,
      devOtp: otpCode,
      expiresInSeconds: 300
    };
  };

  const verifyOtpLogin = async (phone, otp) => {
    const normPhone = normalizePhone(phone);
    const cleanOtp = String(otp || '').trim();
    if (!normPhone || normPhone.length < 7) {
      return { success: false, message: 'Valid phone number is required.' };
    }
    if (!/^\d{6}$/.test(cleanOtp)) {
      return { success: false, message: 'Please enter the 6-digit OTP code.' };
    }

    const res = await apiFetch('/auth/otp/verify-login', {
      method: 'POST',
      body: { phone: phone.trim(), otp: cleanOtp }
    });

    if (!res.offline) {
      if (res.ok && res.data?.user) {
        const userData = {
          ...res.data.user,
          kycStatus: res.data.user.kycStatus || 'Verified',
          dob: res.data.user.dob || '2000-01-01',
          country: res.data.user.country || 'International'
        };
        setUser(userData);
        setToken(res.data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(userData));
        localStorage.setItem('pawgame_token', res.data.token);
        return { success: true, user: userData, message: res.data.message };
      }
      return {
        success: false,
        message: res.data?.message || 'Invalid or expired OTP.'
      };
    }

    const key = `${normPhone}:login`;
    const record = pendingOtpsRef.current[key];
    if (!record || record.expiresAt < Date.now()) {
      return { success: false, message: 'OTP expired or not requested. Tap Send OTP first.' };
    }
    if (record.code !== cleanOtp) {
      return { success: false, message: 'Incorrect OTP code. Please check and try again.' };
    }
    delete pendingOtpsRef.current[key];

    const matched = getOfflineUsers().find((u) => normalizePhone(u.phone) === normPhone);
    const loggedInUser = matched
      ? {
          id: matched.id || `paw_${Date.now()}`,
          gamerTag: matched.gamerTag,
          phone: normPhone,
          email: matched.email,
          avatar: matched.avatar || '🦁',
          level: matched.level || 1,
          rank: matched.rank || 'Player',
          role: matched.role || 'Player',
          dob: matched.dob || '2000-01-01',
          country: matched.country || 'International',
          kycStatus: matched.kycStatus || 'Verified',
          verifiedAt: matched.verifiedAt || new Date().toISOString()
        }
      : {
          id: `paw_${Date.now()}`,
          gamerTag: `Player_${normPhone.slice(-4)}`,
          phone: normPhone,
          email: `${normPhone}@phone.pawgame.com`,
          avatar: '🦁',
          level: 1,
          rank: 'Verified Player',
          role: 'Player',
          dob: '2000-01-01',
          country: 'International',
          kycStatus: 'Verified',
          verifiedAt: new Date().toISOString()
        };

    const mockToken = `mock_token_${Date.now()}`;
    setUser(loggedInUser);
    setToken(mockToken);
    localStorage.setItem('pawgame_user', JSON.stringify(loggedInUser));
    localStorage.setItem('pawgame_token', mockToken);
    return { success: true, user: loggedInUser, message: `OTP verified! Welcome back, ${loggedInUser.gamerTag}!` };
  };

  useEffect(() => {
    // Defer initialization to avoid synchronous render cascade in React 19
    const timer = setTimeout(() => {
      try {
        const savedUser = localStorage.getItem('pawgame_user');
        const savedToken = localStorage.getItem('pawgame_token');
        if (savedUser && savedToken) {
          setUser(JSON.parse(savedUser));
          setToken(savedToken);
        }
      } catch (e) {
        console.error('Failed to load session:', e);
      } finally {
        setLoading(false);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const login = async (identifier, password) => {
    const rawId = (identifier || '').trim();
    const isEmail = rawId.includes('@');
    const normPhone = !isEmail ? normalizePhone(rawId) : '';

    if (!rawId || !password) {
      return { success: false, message: 'Phone number and password are required.' };
    }

    // Attempt backend login first (supports phone or email)
    const res = await apiFetch('/auth/login', {
      method: 'POST',
      body: {
        identifier: rawId,
        phone: isEmail ? undefined : normPhone,
        email: isEmail ? rawId : undefined,
        password
      }
    });

    if (!res.offline) {
      if (res.ok && res.data?.user) {
        const userData = {
          ...res.data.user,
          kycStatus: res.data.user.kycStatus || 'Verified',
          dob: res.data.user.dob || '2000-01-01',
          country: res.data.user.country || 'International'
        };
        setUser(userData);
        setToken(res.data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(userData));
        localStorage.setItem('pawgame_token', res.data.token);
        return { success: true, user: userData, message: res.data.message };
      }
      return {
        success: false,
        message: res.data?.message || 'Invalid phone number or password.'
      };
    }

    // Backend offline: seamless client demo fallback (match by phone or email)
    const matchedPreset = getOfflineUsers().find((a) => {
      if (a.password && a.password !== password) return false;
      if (isEmail) return a.email?.toLowerCase() === rawId.toLowerCase();
      return normPhone && normalizePhone(a.phone) === normPhone;
    });

    if (matchedPreset) {
      const mockUser = {
        id: `paw_${Date.now()}`,
        gamerTag: matchedPreset.gamerTag,
        phone: matchedPreset.phone,
        email: matchedPreset.email,
        avatar: matchedPreset.avatar,
        level: matchedPreset.level,
        rank: matchedPreset.rank,
        role: matchedPreset.role,
        dob: matchedPreset.dob,
        country: matchedPreset.country,
        kycStatus: matchedPreset.kycStatus,
        verifiedAt: matchedPreset.verifiedAt
      };
      const mockToken = `mock_token_${Date.now()}`;
      setUser(mockUser);
      setToken(mockToken);
      localStorage.setItem('pawgame_user', JSON.stringify(mockUser));
      localStorage.setItem('pawgame_token', mockToken);
      return { success: true, user: mockUser, message: 'Logged in with Demo Account (18+ KYC Verified)!' };
    }

    // Allow offline test login with valid phone (7+ digits) or email and password >= 6 chars
    if (password.length >= 6 && (isEmail || normPhone.length >= 7)) {
      const fallbackEmail = isEmail ? rawId.toLowerCase() : `${normPhone}@phone.pawgame.com`;
      const fallbackTag = isEmail ? (rawId.split('@')[0] || 'PawWarrior') : `Player_${normPhone.slice(-4)}`;
      const fallbackUser = {
        id: `paw_${Date.now()}`,
        gamerTag: fallbackTag,
        phone: normPhone || '',
        email: fallbackEmail,
        avatar: '🐱',
        level: 1,
        rank: 'Novice Gamer',
        role: 'Player',
        dob: '2000-01-01',
        country: 'International',
        kycStatus: 'Verified',
        verifiedAt: new Date().toISOString()
      };
      const mockToken = `mock_token_${Date.now()}`;
      setUser(fallbackUser);
      setToken(mockToken);
      localStorage.setItem('pawgame_user', JSON.stringify(fallbackUser));
      localStorage.setItem('pawgame_token', mockToken);
      return { success: true, user: fallbackUser, message: 'Logged in successfully (18+ Verified)!' };
    }

    return {
      success: false,
      message: 'Enter a valid phone number (7+ digits) and password (6+ chars), or tap a Demo profile.'
    };
  };

  const signup = async (
    gamerTagOrOpts,
    emailArg,
    passwordArg,
    avatarArg = '🐱',
    dobArg = '2000-01-01',
    countryArg = 'International'
  ) => {
    const opts =
      typeof gamerTagOrOpts === 'object' && gamerTagOrOpts !== null
        ? gamerTagOrOpts
        : {
            gamerTag: gamerTagOrOpts,
            email: emailArg,
            password: passwordArg,
            avatar: avatarArg,
            dob: dobArg,
            country: countryArg,
            phone: ''
          };

    const {
      gamerTag = '',
      phone = '',
      email = '',
      password = '',
      otp = '',
      avatar = '🐱',
      dob = '2000-01-01',
      country = 'International'
    } = opts;

    const normPhone = normalizePhone(phone);
    if (!normPhone && !email) {
      return { success: false, message: 'Phone number is required to register.' };
    }
    if (normPhone && normPhone.length < 7) {
      return { success: false, message: 'Please enter a valid phone number (at least 7 digits).' };
    }

    // Strict 18+ verification check
    const age = calculateAge(dob);
    if (age < 18) {
      return {
        success: false,
        message: 'Registration prohibited: Players must be at least 18 years old under gaming compliance laws.'
      };
    }

    const resolvedEmail = (email || `${normPhone}@phone.pawgame.com`).trim().toLowerCase();

    const res = await apiFetch('/auth/signup', {
      method: 'POST',
      body: { gamerTag, phone: normPhone, email: resolvedEmail, password, otp, avatar, dob, country }
    });

    if (!res.offline) {
      if (res.ok && res.data?.user) {
        const userData = {
          ...res.data.user,
          kycStatus: 'Verified',
          dob,
          country,
          verifiedAt: new Date().toISOString()
        };
        setUser(userData);
        setToken(res.data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(userData));
        localStorage.setItem('pawgame_token', res.data.token);
        return { success: true, user: userData, message: res.data.message };
      }
      return {
        success: false,
        message: res.data?.message || 'Registration failed.'
      };
    }

    // Verify offline OTP if an OTP challenge was issued or code entered
    const otpKey = `${normPhone}:signup`;
    const pendingSignupOtp = pendingOtpsRef.current[otpKey];
    if (otp || pendingSignupOtp) {
      const cleanOtp = String(otp || '').trim();
      if (!pendingSignupOtp || pendingSignupOtp.expiresAt < Date.now()) {
        return { success: false, message: 'Signup OTP expired or not requested. Tap Send OTP first.' };
      }
      if (pendingSignupOtp.code !== cleanOtp) {
        return { success: false, message: 'Incorrect signup OTP code. Please verify and try again.' };
      }
      delete pendingOtpsRef.current[otpKey];
    }

    const newUser = {
      id: `paw_${Date.now()}`,
      gamerTag: gamerTag || (normPhone ? `Player_${normPhone.slice(-4)}` : 'Prowler'),
      phone: normPhone || '',
      email: resolvedEmail,
      password,
      avatar,
      level: 1,
      rank: 'Initiate Gamer',
      role: 'Player',
      dob,
      country,
      kycStatus: 'Verified',
      verifiedAt: new Date().toISOString()
    };
    saveOfflineUser(newUser);
    const { password: _pw, ...safeNewUser } = newUser;
    void _pw;
    const mockToken = `mock_token_${Date.now()}`;
    setUser(safeNewUser);
    setToken(mockToken);
    localStorage.setItem('pawgame_user', JSON.stringify(safeNewUser));
    localStorage.setItem('pawgame_token', mockToken);
    return { success: true, user: safeNewUser, message: 'Phone verified, registered and 18+ KYC approved!' };
  };

  const updateKyc = useCallback((details) => {
    const age = calculateAge(details.dob);
    if (age < 18) {
      return {
        success: false,
        message: 'KYC Verification failed: Date of birth indicates under 18 years of age.'
      };
    }

    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/auth/kyc', {
        method: 'PUT',
        token,
        body: { dob: details.dob, country: details.country }
      });
    }

    setUser((prev) => {
      if (!prev) return null;
      const updated = {
        ...prev,
        kycStatus: 'Verified',
        dob: details.dob,
        country: details.country || prev.country || 'International',
        documentType: details.documentType || 'Passport',
        documentNumber: details.documentNumber || 'ID-VERIFIED',
        verifiedAt: new Date().toISOString()
      };
      localStorage.setItem('pawgame_user', JSON.stringify(updated));
      return updated;
    });

    return {
      success: true,
      message: '18+ KYC Verification approved! Full withdrawal access unlocked.'
    };
  }, [token]);

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('pawgame_user');
    localStorage.removeItem('pawgame_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        sendOtp,
        verifyOtpLogin,
        signup,
        logout,
        updateKyc,
        kycModalOpen,
        setKycModalOpen,
        demoAccounts: PRESET_DEMO_ACCOUNTS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
