'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimalSvgBody, getAnimalMeta } from './AnimalSvgBody';

/**
 * AnimatedWalkingLion Component
 * Articulated 3D-shaded SVG Animal animated with CSS Animations + the Web Animations API (element.animate).
 * Sequence:
 * 1. Walks forward out of the machine in 3D space on all 4 independently animated legs (diagonal gait).
 * 2. Plants all 4 paws, tilts head back, opens jaw wide (or raises trunk), emits sonic waves, and calls out.
 */
export default function AnimatedWalkingLion({
  animal = 'lion',
  roarLabel,
  mode = 'walk-and-roar', // 'walk-and-roar' | 'roar'
  onRoarStart = null,
  className = ''
}) {
  const [phase, setPhase] = useState(mode === 'roar' ? 'roaring' : 'walking');
  const meta = getAnimalMeta(animal);
  const rawId = useId();
  const idPrefix = `walk-${animal}-${rawId.replace(/:/g, '')}`;
  const roarBannerText = roarLabel || meta.winSound;

  const stageRef = useRef(null);
  const bodyRef = useRef(null);
  const tailRef = useRef(null);
  const backLeftLegRef = useRef(null);
  const backRightLegRef = useRef(null);
  const frontLeftLegRef = useRef(null);
  const frontRightLegRef = useRef(null);
  const headRef = useRef(null);
  const maneRef = useRef(null);
  const eyesRef = useRef(null);
  const jawRef = useRef(null);
  const trunkRef = useRef(null);
  const waterSprayRef = useRef(null);
  const roarWavesRef = useRef(null);
  const onRoarStartRef = useRef(onRoarStart);

  useEffect(() => {
    onRoarStartRef.current = onRoarStart;
  }, [onRoarStart]);

  useEffect(() => {
    const animations = [];
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const track = (el, keyframes, options) => {
      if (!el || typeof el.animate !== 'function') return null;
      const anim = el.animate(keyframes, options);
      animations.push(anim);
      return anim;
    };

    const walkDuration = mode === 'roar' ? 0 : 1050;

    if (!reducedMotion) {
      // 1. 3D Stage Walk-Out from inside the slot machine toward the player
      if (mode === 'walk-and-roar') {
        track(
          stageRef.current,
          [
            {
              transform: 'perspective(950px) translate3d(-90px, -95px, -360px) scale(0.24) rotateY(16deg)',
              opacity: 0
            },
            {
              transform: 'perspective(950px) translate3d(-55px, -45px, -210px) scale(0.52) rotateY(10deg)',
              opacity: 1,
              offset: 0.25
            },
            {
              transform: 'perspective(950px) translate3d(-20px, -12px, -70px) scale(0.82) rotateY(4deg)',
              opacity: 1,
              offset: 0.65
            },
            {
              transform: 'perspective(950px) translate3d(0px, 0px, 28px) scale(1.06) rotateY(0deg)',
              opacity: 1
            }
          ],
          {
            duration: walkDuration,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards'
          }
        );

        // 2. Four-Leg Diagonal Walking Gait (3 strides over 1050ms)
        const stridePairA = [
          { transform: 'rotate(0deg) translateY(0px)' },
          { transform: 'rotate(-24deg) translateY(-10px)' },
          { transform: 'rotate(0deg) translateY(0px)' },
          { transform: 'rotate(18deg) translateY(-2px)' },
          { transform: 'rotate(0deg) translateY(0px)' }
        ];
        const stridePairB = [
          { transform: 'rotate(0deg) translateY(0px)' },
          { transform: 'rotate(18deg) translateY(-2px)' },
          { transform: 'rotate(0deg) translateY(0px)' },
          { transform: 'rotate(-24deg) translateY(-10px)' },
          { transform: 'rotate(0deg) translateY(0px)' }
        ];

        track(frontLeftLegRef.current, stridePairA, {
          duration: 350,
          iterations: 3,
          easing: 'ease-in-out'
        });
        track(backRightLegRef.current, stridePairA, {
          duration: 350,
          iterations: 3,
          easing: 'ease-in-out'
        });
        track(frontRightLegRef.current, stridePairB, {
          duration: 350,
          iterations: 3,
          easing: 'ease-in-out'
        });
        track(backLeftLegRef.current, stridePairB, {
          duration: 350,
          iterations: 3,
          easing: 'ease-in-out'
        });

        // Body rhythmic step bounce during walk
        track(
          bodyRef.current,
          [
            { transform: 'translateY(0px) scale(1)' },
            { transform: 'translateY(-6px) scale(1.01)' },
            { transform: 'translateY(0px) scale(1)' }
          ],
          {
            duration: 175,
            iterations: 6,
            easing: 'ease-in-out'
          }
        );
      }

      // 3. Proud Four-Paw Stance & Body Roar Heave
      track(
        bodyRef.current,
        [
          { transform: 'translateY(0px) scale(1)' },
          { transform: 'translateY(5px) scale(1.03, 0.97)', offset: 0.2 },
          { transform: 'translateY(-6px) scale(1.07)', offset: 0.5 },
          { transform: 'translateY(-3px) scale(1.05)', offset: 0.8 },
          { transform: 'translateY(0px) scale(1)' }
        ],
        {
          delay: walkDuration,
          duration: 850,
          iterations: 2,
          easing: 'ease-in-out'
        }
      );

      // 4. Tail Wagging & Swishing
      track(
        tailRef.current,
        [
          { transform: 'rotate(-8deg)' },
          { transform: 'rotate(16deg)' },
          { transform: 'rotate(-8deg)' }
        ],
        {
          duration: 520,
          iterations: Infinity,
          easing: 'ease-in-out'
        }
      );

      // 5. Head Tilt Up & Powerful Shake during ROAR
      track(
        headRef.current,
        [
          { transform: 'rotate(0deg) translateY(0px)' },
          { transform: 'rotate(-7deg) translateY(-6px)', offset: 0.18 },
          { transform: 'rotate(-3deg) translateY(-8px)', offset: 0.42 },
          { transform: 'rotate(-8deg) translateY(-6px)', offset: 0.68 },
          { transform: 'rotate(0deg) translateY(0px)' }
        ],
        {
          delay: walkDuration,
          duration: 1350,
          iterations: Infinity,
          easing: 'ease-in-out'
        }
      );

      // 6. Mane Flare Pulse during ROAR
      track(
        maneRef.current,
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.08)', offset: 0.35 },
          { transform: 'scale(1.04)', offset: 0.7 },
          { transform: 'scale(1)' }
        ],
        {
          delay: walkDuration,
          duration: 1350,
          iterations: Infinity,
          easing: 'ease-in-out'
        }
      );

      // 7. Articulated Jaw Opening Wide to ROAR (not a static image!)
      track(
        jawRef.current,
        [
          { transform: 'translateY(0px) scaleY(1)' },
          { transform: 'translateY(14px) scaleY(1.36)', offset: 0.16 },
          { transform: 'translateY(17px) scaleY(1.42)', offset: 0.55 },
          { transform: 'translateY(13px) scaleY(1.32)', offset: 0.82 },
          { transform: 'translateY(0px) scaleY(1)' }
        ],
        {
          delay: walkDuration,
          duration: 1350,
          iterations: Infinity,
          easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        }
      );

      // 8. Sonic Roar Waves Bursting from Mouth
      track(
        roarWavesRef.current,
        [
          { transform: 'scale(0.3)', opacity: 0 },
          { transform: 'scale(0.85)', opacity: 0.95, offset: 0.2 },
          { transform: 'scale(1.55)', opacity: 0 }
        ],
        {
          delay: walkDuration + 80,
          duration: 950,
          iterations: Infinity,
          easing: 'ease-out'
        }
      );

      // 9. Elephant Trunk Lift & Outward Water Spray
      if (animal === 'elephant') {
        track(
          trunkRef.current,
          [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(106deg)', offset: 0.18 },
            { transform: 'rotate(114deg)', offset: 0.55 },
            { transform: 'rotate(100deg)', offset: 0.8 },
            { transform: 'rotate(0deg)' }
          ],
          {
            delay: walkDuration,
            duration: 1350,
            iterations: Infinity,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
          }
        );
        track(
          waterSprayRef.current,
          [
            { transform: 'scale(0.25)', opacity: 0 },
            { transform: 'scale(1)', opacity: 1, offset: 0.26 },
            { transform: 'scale(1.22) translate(-5px, -2px)', opacity: 0.95, offset: 0.66 },
            { transform: 'scale(1.36) translate(-8px, 6px)', opacity: 0 }
          ],
          {
            delay: walkDuration + 60,
            duration: 1250,
            iterations: Infinity,
            easing: 'ease-out'
          }
        );
      }
    }

    const roarTimer = setTimeout(() => {
      setPhase('roaring');
      if (onRoarStartRef.current) onRoarStartRef.current();
    }, walkDuration);

    return () => {
      clearTimeout(roarTimer);
      animations.forEach((a) => {
        try {
          a.cancel();
        } catch {}
      });
    };
  }, [mode, animal]);

  return (
    <div
      ref={stageRef}
      style={{ transformStyle: 'preserve-3d' }}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* Dynamic Phase Badge */}
      <div className="mb-1 z-20">
        <span
          className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full border-2 font-mono font-black text-xs sm:text-sm tracking-widest shadow-lg transition-all duration-300 ${
            phase === 'roaring'
              ? 'bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 border-amber-200 text-white scale-110 shadow-[0_0_25px_rgba(251,191,36,0.95)]'
              : 'bg-[#003c3b]/95 border-amber-400 text-amber-300'
          }`}
        >
          <span>{meta.icon}</span>
          <span>{phase === 'roaring' ? roarBannerText : 'COMING OUT...'}</span>
        </span>
      </div>

      {/* Rigged 3D-Shaded Cartoon Animal SVG (Four Articulated Legs + Tail + Head + Jaw) */}
      <div className="relative w-72 h-64 sm:w-88 sm:h-76 flex items-center justify-center">
        {/* Expanding Sonic Roar Waves (WAAPI animated) */}
        <div
          ref={roarWavesRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute left-10 top-12 w-36 h-36 rounded-full border-4 border-amber-300/80 shadow-[0_0_30px_rgba(251,191,36,0.8)]"
        />

        {/* Four-Paw Ground Shockwave Rings during Roar */}
        {phase === 'roaring' && (
          <>
            <div className="pointer-events-none absolute bottom-2 w-60 sm:w-72 h-14 rounded-full border-2 border-amber-300/80 animate-paw-shockwave" />
            <div
              className="pointer-events-none absolute bottom-2 w-60 sm:w-72 h-14 rounded-full border-2 border-emerald-300/70 animate-paw-shockwave"
              style={{ animationDelay: '360ms' }}
            />
          </>
        )}

        <svg
          viewBox="0 0 360 320"
          className="w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] overflow-visible"
          aria-label={`Animated 4-Legged Walking ${meta.name}`}
        >
          {/* Ground Contact Shadow */}
          <ellipse cx="185" cy="292" rx="108" ry="15" fill="rgba(0,0,0,0.48)" />

          <AnimalSvgBody
            animal={animal}
            idPrefix={idPrefix}
            detailed={true}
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
        </svg>
      </div>
    </div>
  );
}
