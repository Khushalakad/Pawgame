'use client';

import React from 'react';
import CyberScene3D from '@/components/CyberScene3D';
import Card3D from '@/components/Card3D';
import SpinRoyaleGame from '@/components/slot/SpinRoyaleGame';
import GameTabs from '@/components/slot/GameTabs';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-slate-100 py-6 sm:py-10 px-3 sm:px-6">
      {/* 3D Realtime Interactive Cyber Scene Canvas (60FPS WebGL/Canvas 3D Engine) */}
      <CyberScene3D variant="hero" />

      {/* Hero Header */}
      <section className="relative z-10 text-center max-w-4xl mx-auto mb-6 sm:mb-8">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase">
          SPIN{' '}
          <span className="bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(251,191,36,0.45)]">
            ROYALE
          </span>
        </h1>
      </section>

      {/* Centerpiece 3-Reel Slot Game with 3D Perspective Tilt Cabinet */}
      <section id="machine" className="relative z-10 w-full max-w-4xl mx-auto mb-6">
        <Card3D
          maxTilt={5}
          className="p-1 sm:p-1.5 bg-gradient-to-b from-purple-500/25 via-slate-900/40 to-cyan-500/25 border-2 border-purple-500/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_40px_rgba(168,85,247,0.25)]"
        >
          <SpinRoyaleGame />
        </Card3D>
      </section>

      {/* Integrated Clean Tabs with 3D Card Tilt */}
      <section className="relative z-10 w-full max-w-4xl mx-auto">
        <Card3D
          maxTilt={3}
          className="border border-white/10 bg-slate-950/80 shadow-2xl"
        >
          <GameTabs />
        </Card3D>
      </section>

      {/* Minimal Footer */}
      <footer className="relative z-10 mt-12 py-6 border-t border-white/10 text-center text-[11px] font-mono text-slate-400 backdrop-blur-md">
        SPIN ROYALE &bull; Cryptographically Verified Slot Game Engine &bull; RFC 4086 CSPRNG
      </footer>
    </div>
  );
}
