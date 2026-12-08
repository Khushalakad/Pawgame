'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { slotAudio } from '@/lib/slotAudio';
import { AnimalSvgBody, getAnimalMeta } from './AnimalSvgBody';

/**
 * CircleAnimatedLion Component
 * Articulated full-body 4-legged 3D-shaded cartoon animal inside a circular frame.
 * Uses CSS Animations + the Web Animations API (element.animate):
 * 1. Walks into the circle on all 4 legs on mount.
 * 2. Settles in the center and wags its tail continuously, blinks, and breathes.
 * 3. Vocalizes with animated jaw opening + golden shockwave on periodic cycle, hover, win, or tap.
 */
export default function CircleAnimatedLion({
  animal = 'lion',
  roarLabel,
  cardTheme = null,
  sizeClass = 'w-24 h-24 sm:w-28 sm:h-28',
  isHovered = false,
  isWinning = false,
  playSoundOnClick = true,
  showRoarPill = true,
  className = ''
}) {
  const [roaring, setRoaring] = useState(false);
  const meta = getAnimalMeta(animal);
  const rawId = useId();
  const idPrefix = `circle-${animal}-${rawId.replace(/:/g, '')}`;
  const pillText = roarLabel || meta.sound;

  const moverRef = useRef(null);
  const bodyRef = useRef(null);
  const tailRef = useRef(null);
  const backLeftLegRef = useRef(null);
  const backRightLegRef = useRef(null);
  const frontLeftLegRef = useRef(null);
  const frontRightLegRef = useRef(null);
  const headRef = useRef(null);
  const maneRef = useRef(null);
  const jawRef = useRef(null);
  const eyesRef = useRef(null);
  const waveRef = useRef(null);
  const trunkRef = useRef(null);
  const waterSprayRef = useRef(null);
  const outerSplashRef = useRef(null);

  const triggerRoar = (e) => {
    if (e) e.stopPropagation();
    if (playSoundOnClick) {
      slotAudio.playAnimalSound(animal, 1.1);
    }
    setRoaring(true);

    // Immediate WAAPI roar/spray burst
    const opts = { duration: 1100, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' };
    jawRef.current?.animate?.(
      [
        { transform: 'translateY(0px) scaleY(1)' },
        { transform: 'translateY(14px) scaleY(1.38)', offset: 0.2 },
        { transform: 'translateY(16px) scaleY(1.42)', offset: 0.65 },
        { transform: 'translateY(0px) scaleY(1)' }
      ],
      opts
    );
    headRef.current?.animate?.(
      [
        { transform: 'rotate(0deg) translateY(0px)' },
        { transform: 'rotate(-8deg) translateY(-5px)', offset: 0.25 },
        { transform: 'rotate(4deg) translateY(-6px)', offset: 0.55 },
        { transform: 'rotate(0deg) translateY(0px)' }
      ],
      opts
    );
    maneRef.current?.animate?.(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.09)', offset: 0.4 }, { transform: 'scale(1)' }],
      opts
    );
    if (animal === 'elephant') {
      trunkRef.current?.animate?.(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(106deg)', offset: 0.22 },
          { transform: 'rotate(114deg)', offset: 0.55 },
          { transform: 'rotate(102deg)', offset: 0.78 },
          { transform: 'rotate(0deg)' }
        ],
        opts
      );
      waterSprayRef.current?.animate?.(
        [
          { transform: 'scale(0.25)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1, offset: 0.3 },
          { transform: 'scale(1.22) translate(-5px, -2px)', opacity: 0.95, offset: 0.68 },
          { transform: 'scale(1.35) translate(-8px, 6px)', opacity: 0 }
        ],
        { duration: 1050, easing: 'ease-out' }
      );
      outerSplashRef.current?.animate?.(
        [
          { transform: 'translate(10px, 12px) scale(0.3)', opacity: 0 },
          { transform: 'translate(0px, 0px) scale(1)', opacity: 1, offset: 0.35 },
          { transform: 'translate(-6px, 6px) scale(1.18)', opacity: 0.9, offset: 0.72 },
          { transform: 'translate(-10px, 14px) scale(1.25)', opacity: 0 }
        ],
        { duration: 1050, easing: 'ease-out' }
      );
    }
    waveRef.current?.animate?.(
      [
        { transform: 'scale(0.5)', opacity: 0 },
        { transform: 'scale(1.0)', opacity: 0.9, offset: 0.25 },
        { transform: 'scale(1.55)', opacity: 0 }
      ],
      { duration: 950, easing: 'ease-out' }
    );

    setTimeout(() => setRoaring(false), 1150);
  };

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const anims = [];
    const track = (el, keyframes, options) => {
      if (!el || typeof el.animate !== 'function') return null;
      const a = el.animate(keyframes, options);
      anims.push(a);
      return a;
    };

    const walkDuration = 1200;

    // 1. Lion walks into the circle from the left
    track(
      moverRef.current,
      [
        { transform: 'translate3d(-175px, 14px, 0) scale(0.68)', opacity: 0 },
        { transform: 'translate3d(-110px, 6px, 0) scale(0.84)', opacity: 1, offset: 0.25 },
        { transform: 'translate3d(-40px, 2px, 0) scale(0.95)', opacity: 1, offset: 0.65 },
        { transform: 'translate3d(0px, 0px, 0) scale(1)', opacity: 1 }
      ],
      { duration: walkDuration, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    );

    // 2. Four-leg diagonal walking cycle while entering circle
    const strideA = [
      { transform: 'rotate(0deg) translateY(0px)' },
      { transform: 'rotate(-24deg) translateY(-9px)' },
      { transform: 'rotate(0deg) translateY(0px)' },
      { transform: 'rotate(18deg) translateY(-2px)' },
      { transform: 'rotate(0deg) translateY(0px)' }
    ];
    const strideB = [
      { transform: 'rotate(0deg) translateY(0px)' },
      { transform: 'rotate(18deg) translateY(-2px)' },
      { transform: 'rotate(0deg) translateY(0px)' },
      { transform: 'rotate(-24deg) translateY(-9px)' },
      { transform: 'rotate(0deg) translateY(0px)' }
    ];

    [frontLeftLegRef.current, backRightLegRef.current].forEach((leg) =>
      track(leg, strideA, { duration: 300, iterations: 4, easing: 'ease-in-out' })
    );
    [frontRightLegRef.current, backLeftLegRef.current].forEach((leg) =>
      track(leg, strideB, { duration: 300, iterations: 4, easing: 'ease-in-out' })
    );

    // 3. Body step bounce while walking, then gentle idle breathing
    track(
      bodyRef.current,
      [
        { transform: 'translateY(0px)' },
        { transform: 'translateY(-5px)' },
        { transform: 'translateY(0px)' }
      ],
      { duration: 150, iterations: 8, easing: 'ease-in-out' }
    );

    track(
      bodyRef.current,
      [
        { transform: 'translateY(0px) scale(1)' },
        { transform: 'translateY(-3px) scale(1.02, 0.99)' },
        { transform: 'translateY(0px) scale(1)' }
      ],
      { delay: walkDuration, duration: 1800, iterations: Infinity, easing: 'ease-in-out' }
    );

    // 4. Continuous Tail Wagging!
    track(
      tailRef.current,
      [
        { transform: 'rotate(-16deg)' },
        { transform: 'rotate(22deg)' },
        { transform: 'rotate(-16deg)' }
      ],
      {
        duration: isHovered || isWinning ? 340 : 540,
        iterations: Infinity,
        easing: 'ease-in-out'
      }
    );

    // 5. Periodic Eye Blink
    track(
      eyesRef.current,
      [
        { transform: 'scaleY(1)' },
        { transform: 'scaleY(1)', offset: 0.92 },
        { transform: 'scaleY(0.12)', offset: 0.96 },
        { transform: 'scaleY(1)' }
      ],
      { duration: 3400, iterations: Infinity, easing: 'ease-in-out' }
    );

    // 6. Periodic Gentle Roar after settling in the circle
    const roarDur = isHovered || isWinning ? 1600 : 3200;
    track(
      jawRef.current,
      [
        { transform: 'translateY(0px) scaleY(1)' },
        { transform: 'translateY(0px) scaleY(1)', offset: 0.45 },
        { transform: 'translateY(13px) scaleY(1.36)', offset: 0.58 },
        { transform: 'translateY(14px) scaleY(1.38)', offset: 0.78 },
        { transform: 'translateY(0px) scaleY(1)' }
      ],
      { delay: walkDuration + 200, duration: roarDur, iterations: Infinity, easing: 'ease-in-out' }
    );

    track(
      headRef.current,
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(0deg)', offset: 0.45 },
        { transform: 'rotate(-6deg) translateY(-3px)', offset: 0.6 },
        { transform: 'rotate(3deg) translateY(-4px)', offset: 0.76 },
        { transform: 'rotate(0deg)' }
      ],
      { delay: walkDuration + 200, duration: roarDur, iterations: Infinity, easing: 'ease-in-out' }
    );

    track(
      waveRef.current,
      [
        { transform: 'scale(0.5)', opacity: 0 },
        { transform: 'scale(0.5)', opacity: 0, offset: 0.48 },
        { transform: 'scale(1.0)', opacity: 0.85, offset: 0.65 },
        { transform: 'scale(1.45)', opacity: 0 }
      ],
      { delay: walkDuration + 200, duration: roarDur, iterations: Infinity, easing: 'ease-out' }
    );

    if (animal === 'elephant') {
      track(
        trunkRef.current,
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(0deg)', offset: 0.36 },
          { transform: 'rotate(106deg)', offset: 0.5 },
          { transform: 'rotate(114deg)', offset: 0.66 },
          { transform: 'rotate(100deg)', offset: 0.8 },
          { transform: 'rotate(0deg)' }
        ],
        { delay: walkDuration + 200, duration: roarDur, iterations: Infinity, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
      );
      track(
        waterSprayRef.current,
        [
          { transform: 'scale(0.2)', opacity: 0 },
          { transform: 'scale(0.2)', opacity: 0, offset: 0.46 },
          { transform: 'scale(1)', opacity: 1, offset: 0.56 },
          { transform: 'scale(1.22) translate(-5px, -2px)', opacity: 0.95, offset: 0.72 },
          { transform: 'scale(1.36) translate(-8px, 6px)', opacity: 0, offset: 0.88 },
          { transform: 'scale(0.2)', opacity: 0 }
        ],
        { delay: walkDuration + 200, duration: roarDur, iterations: Infinity, easing: 'ease-out' }
      );
      track(
        outerSplashRef.current,
        [
          { transform: 'translate(10px, 12px) scale(0.3)', opacity: 0 },
          { transform: 'translate(10px, 12px) scale(0.3)', opacity: 0, offset: 0.48 },
          { transform: 'translate(0px, 0px) scale(1)', opacity: 1, offset: 0.58 },
          { transform: 'translate(-6px, 6px) scale(1.18)', opacity: 0.9, offset: 0.76 },
          { transform: 'translate(-10px, 14px) scale(1.25)', opacity: 0, offset: 0.9 },
          { transform: 'translate(10px, 12px) scale(0.3)', opacity: 0 }
        ],
        { delay: walkDuration + 200, duration: roarDur, iterations: Infinity, easing: 'ease-out' }
      );
    }

    return () => {
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch {}
      });
    };
  }, [animal, isHovered, isWinning]);

  return (
    <div
      onClick={triggerRoar}
      className={`relative inline-flex items-center justify-center select-none cursor-pointer group/circle ${className}`}
      title={`Tap ${meta.name} to ${pillText}`}
    >
      {/* Expanding Theme Shockwave Ring Around Circle */}
      <div
        ref={waveRef}
        style={{ opacity: 0 }}
        className={`pointer-events-none absolute inset-0 rounded-full border-2 ${
          cardTheme?.waveRing || 'border-amber-300/85 shadow-[0_0_20px_rgba(251,191,36,0.85)]'
        }`}
      />

      {/* Outward Water Spray Splash Bursting Outside the Elephant Circle Rim */}
      {animal === 'elephant' && (
        <div
          ref={outerSplashRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute -top-4 -left-4 w-12 h-12 z-30"
        >
          <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-[0_0_8px_rgba(56,189,248,0.9)]">
            <path d="M 48 44 Q 34 10 12 24" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
            <path d="M 44 48 Q 22 20 8 42" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
            <circle cx="10" cy="22" r="4" fill="#7dd3fc" />
            <circle cx="24" cy="12" r="3.5" fill="#e0f2fe" />
            <circle cx="7" cy="40" r="4" fill="#38bdf8" />
            <circle cx="16" cy="50" r="3" fill="#bae6fd" />
          </svg>
        </div>
      )}

      {/* Circular Animal Stage */}
      <div
        className={`relative ${sizeClass} rounded-full overflow-hidden border-2 ${
          roaring || isWinning
            ? `${meta.accentBorder} shadow-[0_0_32px_rgba(251,191,36,0.95)]`
            : 'border-amber-400/85 shadow-[0_10px_28px_rgba(0,0,0,0.85),0_0_20px_rgba(251,191,36,0.45)] group-hover/circle:border-amber-300'
        } bg-gradient-to-b ${cardTheme?.circleBg || 'from-[#0d4d46] via-[#062e2a] to-[#021917]'} transition-all duration-300`}
      >
        {/* Subtle Inner Radial Glow */}
        <div className={`pointer-events-none absolute inset-0 bg-radial ${cardTheme?.circleGlow || 'from-amber-400/20'} via-transparent to-transparent`} />

        {/* Full-Body Walking & Tail-Wagging Animal SVG */}
        <svg viewBox="0 0 360 320" className="w-full h-full" aria-label={meta.name}>
          <ellipse cx="180" cy="288" rx="125" ry="18" fill="rgba(0,0,0,0.45)" />
          <g ref={moverRef}>
            <AnimalSvgBody
              animal={animal}
              idPrefix={idPrefix}
              refs={{
                bodyRef,
                tailRef,
                backLeftLegRef,
                frontLeftLegRef,
                backRightLegRef,
                frontRightLegRef,
                headRef,
                maneRef,
                eyesRef,
                jawRef,
                trunkRef,
                waterSprayRef
              }}
            />
          </g>
        </svg>

        {/* Inner Volumetric Vignette */}
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_16px_rgba(0,0,0,0.65)]" />
      </div>

      {showRoarPill && (
        <span
          className={`ml-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-black uppercase tracking-wider border transition-all duration-300 shadow-md ${
            roaring || isHovered
              ? `${cardTheme?.pillActive || 'bg-gradient-to-r from-amber-500 to-rose-500 border-amber-200 text-white'} scale-105`
              : `${cardTheme?.pillIdle || 'bg-amber-950/90 border-amber-400/60 text-amber-300'} scale-95`
          }`}
        >
          {pillText}
        </span>
      )}
    </div>
  );
}
