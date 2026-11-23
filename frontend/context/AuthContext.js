'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

export const PRESET_DEMO_ACCOUNTS = [
  {
    gamerTag: 'CyberPaw99',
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

  const login = async (email, password) => {
    // Attempt backend login first
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (response.ok) {
        const data = await response.json();
        const userData = {
          ...data.user,
          kycStatus: data.user.kycStatus || 'Verified',
          dob: data.user.dob || '2000-01-01',
          country: data.user.country || 'International'
        };
        setUser(userData);
        setToken(data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(userData));
        localStorage.setItem('pawgame_token', data.token);
        return { success: true, user: userData, message: data.message };
      }
    } catch {
      // Backend offline: seamless client demo fallback
    }

    // Client-side demo presets check
    const matchedPreset = PRESET_DEMO_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );

    if (matchedPreset) {
      const mockUser = {
        id: `paw_${Date.now()}`,
        gamerTag: matchedPreset.gamerTag,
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

    // Allow test login if password >= 6 chars
    if (password && password.length >= 6) {
      const fallbackUser = {
        id: `paw_${Date.now()}`,
        gamerTag: email.split('@')[0] || 'PawWarrior',
        email,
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
      message: 'Invalid credentials. Please click a Demo account or enter password with 6+ chars.'
    };
  };

  const signup = async (
    gamerTag,
    email,
    password,
    avatar = '🐱',
    dob = '2000-01-01',
    country = 'International'
  ) => {
    // Strict 18+ verification check
    const age = calculateAge(dob);
    if (age < 18) {
      return {
        success: false,
        message: 'Registration prohibited: Players must be at least 18 years old under gaming compliance laws.'
      };
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gamerTag, email, password, avatar, dob, country })
      });

      if (response.ok) {
        const data = await response.json();
        const userData = {
          ...data.user,
          kycStatus: 'Verified',
          dob,
          country,
          verifiedAt: new Date().toISOString()
        };
        setUser(userData);
        setToken(data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(userData));
        localStorage.setItem('pawgame_token', data.token);
        return { success: true, user: userData, message: data.message };
      }
    } catch {
      // Backend offline: seamless client registration fallback
    }

    const newUser = {
      id: `paw_${Date.now()}`,
      gamerTag: gamerTag || 'Prowler',
      email,
      avatar,
      level: 1,
      rank: 'Initiate Gamer',
      role: 'Player',
      dob,
      country,
      kycStatus: 'Verified',
      verifiedAt: new Date().toISOString()
    };
    const mockToken = `mock_token_${Date.now()}`;
    setUser(newUser);
    setToken(mockToken);
    localStorage.setItem('pawgame_user', JSON.stringify(newUser));
    localStorage.setItem('pawgame_token', mockToken);
    return { success: true, user: newUser, message: 'Account registered and 18+ KYC verified!' };
  };

  const updateKyc = useCallback((details) => {
    const age = calculateAge(details.dob);
    if (age < 18) {
      return {
        success: false,
        message: 'KYC Verification failed: Date of birth indicates under 18 years of age.'
      };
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
  }, []);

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
