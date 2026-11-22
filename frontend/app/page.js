'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';
import {
  PawLogo, GamepadIcon, TrophyIcon, SparklesIcon,
  ShieldIcon, FireIcon, ArrowRightIcon, UserIcon
} from '@/components/Icons';

const FEATURED_GAMES = [
  {
    id: 'cyber-paw-runner',
    title: 'Cyber Paw: Neon Velocity',
    genre: 'Endless Runner',
    rating: '4.9 ★',
    players: '14.2k Active',
    badge: 'Trending #1',
    gradient: 'from-fuchsia-600 to-indigo-800',
    accent: '#ec4899',
    icon: '⚡',
    description: 'Sprint across holographic skyscrapers as an augmented feline. Dodge laser barriers and collect hyper-catnip.'
  },
  {
    id: 'neon-paw-arena',
    title: 'Mecha Feline Tactics',
    genre: 'Turn-Based Mech Arena',
    rating: '4.8 ★',
    players: '9.8k Active',
    badge: 'Tournament',
    gradient: 'from-cyan-600 to-blue-800',
    accent: '#06b6d4',
    icon: '🛡️',
    description: 'Assemble your cybernetic squad, calibrate plasma claws, and dominate tactical hexagonal warfare.'
  },
  {
    id: 'quantum-paws',
    title: 'Quantum Paws: Rift',
    genre: '3D Action Puzzle',
    rating: '4.7 ★',
    players: '6.4k Active',
    badge: 'New Release',
    gradient: 'from-emerald-600 to-teal-800',
    accent: '#10b981',
    icon: '🌀',
    description: 'Bend gravitational vectors and leap through spacetime rifts to outsmart rival cyber predators.'
  },
  {
    id: 'solar-prowler',
    title: 'Solar Prowler Galaxy',
    genre: 'Space Combat Sim',
    rating: '4.9 ★',
    players: '11.5k Active',
    badge: 'Editor Choice',
    gradient: 'from-amber-500 to-rose-700',
    accent: '#f59e0b',
    icon: '🚀',
    description: 'Pilot hyper-drive interceptors through asteroid belts guarding the deep orbital colonies.'
  }
];

const LEADERBOARD_DATA = [
  { rank: '01', tag: 'ShadowViper', avatar: '🐱', score: '98,420 XP', winRate: '88%', status: 'In Match' },
  { rank: '02', tag: 'CyberPaw99', avatar: '🐾', score: '94,150 XP', winRate: '85%', status: 'Online' },
  { rank: '03', tag: 'NeonWolf', avatar: '🐺', score: '89,720 XP', winRate: '81%', status: 'In Match' },
  { rank: '04', tag: 'MechaLynx', avatar: '🦊', score: '82,300 XP', winRate: '79%', status: 'Away' },
  { rank: '05', tag: 'GlitchKitten', avatar: '🐯', score: '78,900 XP', winRate: '76%', status: 'Online' }
];

export default function HomePage() {
  const { user } = useAuth();
  const [activeGameModal, setActiveGameModal] = useState(null);
  const [gameScore, setGameScore] = useState(0);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-slate-100">
      {/* 3D Realtime Canvas Engine */}
      <CyberScene3D variant="hero" />

      {/* Hero Section */}
      <section className="relative z-10 flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4 pt-10 pb-16 text-center sm:px-6 lg:px-8">
        {/* Glow pill badge */}
        <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-cyan-300 backdrop-blur-xl shadow-lg shadow-cyan-500/10">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          Season 1: Neon Ascension is Live
        </div>

        {/* Hero Title */}
        <h1 className="max-w-4xl text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight sm:leading-tight">
          UNLEASH YOUR SKILLS IN THE{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(236,72,153,0.35)]">
            3D CYBER ARENA
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed px-2">
          Enter high-octane 3D multiplayer games, unlock augmented feline mechs, compete in live tournaments, and climb global leaderboards.
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto px-4 sm:px-0">
          <a
            href="#games"
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl sm:rounded-2xl p-0.5 text-xs sm:text-sm font-bold shadow-xl shadow-fuchsia-500/25 transition-transform hover:scale-105 active:scale-95"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500" />
            <span className="relative flex items-center justify-center gap-2 rounded-[10px] sm:rounded-[14px] bg-slate-950 px-6 sm:px-7 py-3 sm:py-3.5 text-white transition group-hover:bg-transparent w-full">
              <GamepadIcon className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400" />
              <span>Explore Games Arena</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          {!user ? (
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl border border-white/15 bg-slate-900/60 px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-900/90 hover:text-white"
            >
              <SparklesIcon className="h-4 w-4 text-cyan-400" />
              <span>Claim Free Battle Pass</span>
            </Link>
          ) : (
            <div className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl border border-emerald-500/30 bg-emerald-950/40 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-emerald-300 backdrop-blur-md">
              <span className="text-base">{user.avatar}</span>
              <span>Ready for Combat, {user.gamerTag}!</span>
            </div>
          )}
        </div>

        {/* Live Arena Metrics Ticker */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 max-w-4xl w-full px-2">
          <div className="rounded-xl sm:rounded-2xl border border-white/5 bg-slate-950/60 p-3 sm:p-4 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-extrabold text-cyan-400 font-mono">48,250+</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 mt-1">Active Gamers</div>
          </div>
          <div className="rounded-xl sm:rounded-2xl border border-white/5 bg-slate-950/60 p-3 sm:p-4 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-extrabold text-fuchsia-400 font-mono">12 ms</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 mt-1">Low Latency</div>
          </div>
          <div className="rounded-xl sm:rounded-2xl border border-white/5 bg-slate-950/60 p-3 sm:p-4 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-mono">$150,000</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 mt-1">Tournament Pool</div>
          </div>
          <div className="rounded-xl sm:rounded-2xl border border-white/5 bg-slate-950/60 p-3 sm:p-4 backdrop-blur-md">
            <div className="text-xl sm:text-2xl font-extrabold text-amber-400 font-mono">60+ FPS</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 mt-1">WebGL 3D Engine</div>
          </div>
        </div>
      </section>

      {/* Featured Games Section */}
      <section id="games" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 sm:mb-12 gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">
              <GamepadIcon className="h-4 w-4" />
              <span>Combat Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-1">
              Featured 3D Games
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md sm:text-right">
            Zero heavy downloads. Hardware-accelerated browser WebGL gaming.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FEATURED_GAMES.map((game) => (
            <Card3D key={game.id} maxTilt={8} className="flex flex-col justify-between p-4 sm:p-6 h-full">
              <div>
                {/* Banner Header */}
                <div className={`relative mb-4 flex h-36 sm:h-40 w-full items-center justify-center rounded-xl bg-gradient-to-tr ${game.gradient} p-4 shadow-inner overflow-hidden group`}>
                  <div className="absolute top-2.5 left-2.5 rounded-full bg-slate-950/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {game.badge}
                  </div>
                  <div className="text-5xl sm:text-6xl filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110">
                    {game.icon}
                  </div>
                  <div className="absolute bottom-2 right-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] sm:text-[11px] font-mono text-cyan-300">
                    {game.players}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-mono">
                  <span>{game.genre}</span>
                  <span className="text-amber-400 font-bold">{game.rating}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-2 line-clamp-1">{game.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-5 line-clamp-3">{game.description}</p>
              </div>

              <button
                onClick={() => {
                  setActiveGameModal(game);
                  setGameScore(0);
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 py-2.5 sm:py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-gradient-to-r hover:from-cyan-500 hover:to-fuchsia-600 active:scale-95 shadow-md"
              >
                <GamepadIcon className="h-4 w-4" />
                <span>Launch Arena</span>
              </button>
            </Card3D>
          ))}
        </div>
      </section>

      {/* Global Leaderboard Section */}
      <section id="leaderboard" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/75 p-4 sm:p-8 md:p-10 backdrop-blur-2xl shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 font-mono">
                <TrophyIcon className="h-4 w-4" />
                <span>Global Standing</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Arena Hall of Fame</h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Rank Updates
            </div>
          </div>

          {/* Responsive Scrollable Leaderboard */}
          <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
            <table className="w-full text-left text-xs sm:text-sm min-w-[540px]">
              <thead>
                <tr className="border-b border-white/10 text-[11px] sm:text-xs uppercase tracking-wider text-slate-400 font-mono">
                  <th className="py-2.5 sm:py-3 px-3 sm:px-4">Rank</th>
                  <th className="py-2.5 sm:py-3 px-3 sm:px-4">Gamer Tag</th>
                  <th className="py-2.5 sm:py-3 px-3 sm:px-4">Combat Rating</th>
                  <th className="py-2.5 sm:py-3 px-3 sm:px-4">Win Ratio</th>
                  <th className="py-2.5 sm:py-3 px-3 sm:px-4">Battle Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {LEADERBOARD_DATA.map((row, i) => (
                  <tr key={i} className="hover:bg-white/[0.03] transition">
                    <td className="py-2.5 sm:py-3.5 px-3 sm:px-4 font-mono font-bold text-cyan-400">#{row.rank}</td>
                    <td className="py-2.5 sm:py-3.5 px-3 sm:px-4 font-semibold text-white flex items-center gap-2">
                      <span className="text-base sm:text-lg">{row.avatar}</span>
                      <span>{row.tag}</span>
                    </td>
                    <td className="py-2.5 sm:py-3.5 px-3 sm:px-4 font-mono text-fuchsia-400 font-bold">{row.score}</td>
                    <td className="py-2.5 sm:py-3.5 px-3 sm:px-4 font-mono text-emerald-400">{row.winRate}</td>
                    <td className="py-2.5 sm:py-3.5 px-3 sm:px-4">
                      <span className={`inline-flex items-center rounded-full px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-xs font-medium ${
                        row.status === 'In Match'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : row.status === 'Online'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-700/30 text-slate-400'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Ecosystem Features Section */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 sm:p-6 backdrop-blur-xl">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 mb-4">
              <ShieldIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-2">Zero Latency Rollback</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Proprietary deterministic state reconciliation delivers arcade-level responsiveness straight through the browser.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 sm:p-6 backdrop-blur-xl">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-fuchsia-500/20 text-fuchsia-400 mb-4">
              <SparklesIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-2">Hardware 3D Acceleration</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Custom real-time WebGL perspective renderer produces stunning lighting, depth fields, and fluid particle simulations.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 sm:p-6 backdrop-blur-xl">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 mb-4">
              <TrophyIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-2">Verified Skill Matchmaking</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Fair, anti-cheat matchmaking pairs you against equal skill tiers across global cyber arenas.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Play Modal */}
      {activeGameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-2xl sm:rounded-3xl border border-white/20 bg-slate-950 p-5 sm:p-8 shadow-2xl my-auto">
            <button
              onClick={() => setActiveGameModal(null)}
              className="absolute top-3.5 right-3.5 h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center font-bold text-sm"
              aria-label="Close Modal"
            >
              ✕
            </button>

            <div className="text-center mb-5">
              <div className="text-4xl sm:text-5xl mb-2">{activeGameModal.icon}</div>
              <h2 className="text-xl sm:text-2xl font-black text-white">{activeGameModal.title}</h2>
              <p className="text-xs text-cyan-400 font-mono mt-1">{activeGameModal.genre}</p>
            </div>

            {/* Mini Game Arena Screen */}
            <div className="relative h-44 sm:h-48 w-full rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-slate-900 to-slate-950 flex flex-col items-center justify-center overflow-hidden p-4">
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-mono mb-2">
                Mini Cyber Training Room
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono mb-3">
                Score: {gameScore} PTS
              </div>
              <button
                onClick={() => setGameScore(s => s + 100)}
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-cyan-500/30 active:scale-95 transition"
              >
                ⚡ TAP TO BOOST CLAWS (+100)
              </button>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="text-slate-400">
                Fighter: <strong className="text-white">{user ? user.gamerTag : 'Guest'}</strong>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setActiveGameModal(null)}
                  className="flex-1 sm:flex-initial rounded-xl border border-white/10 px-4 py-2 text-slate-300 hover:bg-white/10 font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={() => alert(`Launching full ${activeGameModal.title} instance!`)}
                  className="flex-1 sm:flex-initial rounded-xl bg-cyan-500 px-4 py-2 font-bold text-slate-950 hover:bg-cyan-400"
                >
                  Full Screen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 py-8 sm:py-10 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <PawLogo className="h-5 w-5 text-fuchsia-400" />
            <span className="font-bold text-white">PAWGAME &copy; 2026</span>
            <span className="text-slate-600">&bull;</span>
            <span>All Rights Reserved</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a href="#games" className="hover:text-cyan-400 transition">Games</a>
            <a href="#leaderboard" className="hover:text-cyan-400 transition">Leaderboard</a>
            <Link href="/login" className="hover:text-cyan-400 transition">Demo Login</Link>
            <Link href="/signup" className="hover:text-cyan-400 transition">Join Free</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
