'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const PRESET_DEMO_ACCOUNTS = [
  {
    gamerTag: 'CyberPaw99',
    email: 'gamer@pawgame.com',
    password: 'PawPass123!',
    avatar: '🐱',
    level: 42,
    rank: 'Grandmaster Feline',
    role: 'Alpha Gamer'
  },
  {
    gamerTag: 'NeonWolf',
    email: 'wolf@pawgame.com',
    password: 'WolfPass123!',
    avatar: '🐺',
    level: 28,
    rank: 'Elite Striker',
    role: 'Tactician'
  },
  {
    gamerTag: 'MechaFox',
    email: 'fox@pawgame.com',
    password: 'FoxPass123!',
    avatar: '🦊',
    level: 19,
    rank: 'Cyber Scout',
    role: 'Speedrunner'
  }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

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
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(data.user));
        localStorage.setItem('pawgame_token', data.token);
        return { success: true, user: data.user, message: data.message };
      }
    } catch (err) {
      console.warn('Backend server unreachable; falling back to client-side dummy auth.');
    }

    // Client-side dummy verification fallback
    const matchedPreset = PRESET_DEMO_ACCOUNTS.find(
      a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );

    if (matchedPreset) {
      const mockUser = {
        id: `paw_${Date.now()}`,
        gamerTag: matchedPreset.gamerTag,
        email: matchedPreset.email,
        avatar: matchedPreset.avatar,
        level: matchedPreset.level,
        rank: matchedPreset.rank,
        role: matchedPreset.role
      };
      const mockToken = `mock_token_${Date.now()}`;
      setUser(mockUser);
      setToken(mockToken);
      localStorage.setItem('pawgame_user', JSON.stringify(mockUser));
      localStorage.setItem('pawgame_token', mockToken);
      return { success: true, user: mockUser, message: 'Logged in with Demo Account!' };
    }

    // Allow dummy login if password is at least 6 characters
    if (password && password.length >= 6) {
      const fallbackUser = {
        id: `paw_${Date.now()}`,
        gamerTag: email.split('@')[0] || 'PawWarrior',
        email,
        avatar: '🐾',
        level: 1,
        rank: 'Novice Prowler',
        role: 'Recruit'
      };
      const mockToken = `mock_token_${Date.now()}`;
      setUser(fallbackUser);
      setToken(mockToken);
      localStorage.setItem('pawgame_user', JSON.stringify(fallbackUser));
      localStorage.setItem('pawgame_token', mockToken);
      return { success: true, user: fallbackUser, message: 'Logged in with Test Credentials!' };
    }

    return {
      success: false,
      message: 'Invalid credentials. Please click a Demo account or enter password with 6+ chars.'
    };
  };

  const signup = async (gamerTag, email, password, avatar = '🐾') => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gamerTag, email, password, avatar })
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('pawgame_user', JSON.stringify(data.user));
        localStorage.setItem('pawgame_token', data.token);
        return { success: true, user: data.user, message: data.message };
      }
    } catch (err) {
      console.warn('Backend server unreachable; falling back to client-side dummy registration.');
    }

    // Client-side fallback registration
    const newUser = {
      id: `paw_${Date.now()}`,
      gamerTag: gamerTag || 'Prowler',
      email,
      avatar,
      level: 1,
      rank: 'Initiate Prowler',
      role: 'Recruit'
    };
    const mockToken = `mock_token_${Date.now()}`;
    setUser(newUser);
    setToken(mockToken);
    localStorage.setItem('pawgame_user', JSON.stringify(newUser));
    localStorage.setItem('pawgame_token', mockToken);
    return { success: true, user: newUser, message: 'Account registered successfully!' };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('pawgame_user');
    localStorage.removeItem('pawgame_token');
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      signup,
      logout,
      demoAccounts: PRESET_DEMO_ACCOUNTS
    }}>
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
