'use client';

import React, { useEffect, useRef } from 'react';

const ANIMAL_3D_PALETTES = {
  lion: {
    primary: '#fbbf24',
    secondary: '#10b981',
    glow: 'rgba(251, 191, 36, 0.55)',
    ring: 'rgba(251, 191, 36, 0.45)',
    spark: '#fef08a'
  },
  cat: {
    primary: '#fb7185',
    secondary: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.55)',
    ring: 'rgba(251, 113, 133, 0.45)',
    spark: '#fbcfe8'
  },
  dog: {
    primary: '#fb923c',
    secondary: '#facc15',
    glow: 'rgba(249, 115, 22, 0.55)',
    ring: 'rgba(251, 146, 60, 0.45)',
    spark: '#fed7aa'
  },
  elephant: {
    primary: '#22d3ee',
    secondary: '#38bdf8',
    glow: 'rgba(34, 211, 238, 0.6)',
    ring: 'rgba(56, 189, 248, 0.48)',
    spark: '#bae6fd'
  },
  wolf: {
    primary: '#a78bfa',
    secondary: '#38bdf8',
    glow: 'rgba(139, 92, 246, 0.6)',
    ring: 'rgba(167, 139, 250, 0.48)',
    spark: '#ddd6fe'
  },
  bird: {
    primary: '#34d399',
    secondary: '#fbbf24',
    glow: 'rgba(16, 185, 129, 0.55)',
    ring: 'rgba(52, 211, 153, 0.48)',
    spark: '#a7f3d0'
  },
  god: {
    primary: '#facc15',
    secondary: '#f97316',
    glow: 'rgba(250, 204, 21, 0.58)',
    ring: 'rgba(245, 158, 11, 0.48)',
    spark: '#fef08a'
  },
  hero: {
    primary: '#f43f5e',
    secondary: '#38bdf8',
    glow: 'rgba(244, 63, 94, 0.55)',
    ring: 'rgba(56, 189, 248, 0.5)',
    spark: '#fecdd3'
  },
  mecha: {
    primary: '#38bdf8',
    secondary: '#c084fc',
    glow: 'rgba(56, 189, 248, 0.58)',
    ring: 'rgba(192, 132, 252, 0.5)',
    spark: '#e0f2fe'
  }
};

function resolvePalette(animal) {
  if (ANIMAL_3D_PALETTES[animal]) return ANIMAL_3D_PALETTES[animal];
  const prefix = String(animal || '').split('-')[0];
  return ANIMAL_3D_PALETTES[prefix] || ANIMAL_3D_PALETTES.lion;
}

/**
 * CardBackdrop3D Component
 * Lightweight 60fps HTML5 3D projection canvas running inside each card background:
 * - Tilted 3D perspective portal rings spinning in space
 * - Floating 3D depth-projected octahedron crystals / energy spheres
 * - Rising ambient light particles & hover-reactive glow
 */
export default function CardBackdrop3D({ animal = 'lion', isHovered = false }) {
  const canvasRef = useRef(null);
  const hoveredRef = useRef(isHovered);

  useEffect(() => {
    hoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = resolvePalette(animal);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let isVisible = true;
    let w = (canvas.width = canvas.offsetWidth || 300);
    let h = (canvas.height = canvas.offsetHeight || 420);

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth || 300;
      h = canvas.height = canvas.offsetHeight || 420;
    };
    window.addEventListener('resize', handleResize);

    // 3D Octahedron vertices for floating orbiting crystals
    const octVerts = [
      [0, -1, 0],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0],
      [0, 0, -1],
      [0, 1, 0]
    ];
    const octEdges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];

    // Seed deterministic particles per animal
    const seedOffset = animal.charCodeAt(0) * 17;
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 53 + seedOffset) % 100) / 100,
      y: ((i * 37 + seedOffset) % 100) / 100,
      z: 0.35 + ((i * 19) % 65) / 100,
      speed: 0.0014 + ((i % 5) * 0.0005),
      size: 1.8 + (i % 4) * 1.1,
      phase: i * 0.7
    }));

    const project3D = (x, y, z, cx, cy, fov = 260) => {
      const scale = fov / (fov + z);
      return {
        x: cx + x * scale,
        y: cy + y * scale,
        scale
      };
    };

    const drawCrystal = (cx, cy, radius, rotY, rotX, color) => {
      const pts = octVerts.map(([vx, vy, vz]) => {
        // Rotate Y then X
        const x1 = vx * Math.cos(rotY) - vz * Math.sin(rotY);
        const z1 = vx * Math.sin(rotY) + vz * Math.cos(rotY);
        const y2 = vy * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = vy * Math.sin(rotX) + z1 * Math.cos(rotX);
        return project3D(x1 * radius, y2 * radius, z2 * radius + 120, cx, cy, 240);
      });

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (const [a, b] of octEdges) {
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
      }
      ctx.stroke();
    };

    let t = (animal.charCodeAt(0) % 7) * 1.1;

    const render = () => {
      const boost = hoveredRef.current ? 1.8 : 1.0;
      t += 0.018 * boost;

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const topCy = h * 0.25;

      // 1. Radial 3D Portal Glow behind Character Window
      const grad = ctx.createRadialGradient(cx, topCy, 8, cx, topCy, w * 0.52);
      grad.addColorStop(0, palette.glow);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h * 0.65);

      // 2. Two Counter-Rotating 3D Perspective Orbit Rings
      for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ringRadius = rIdx === 0 ? w * 0.36 : w * 0.27;
        const tilt = rIdx === 0 ? 0.38 : -0.32;
        const spin = t * (rIdx === 0 ? 0.9 : -1.2);
        const steps = 36;

        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const ang = (i / steps) * Math.PI * 2 + spin;
          const rx = Math.cos(ang) * ringRadius;
          const rz = Math.sin(ang) * ringRadius;
          const ry = rz * Math.sin(tilt);
          const p = project3D(rx, ry, rz + 180, cx, topCy + 6, 300);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = rIdx === 0 ? palette.ring : palette.secondary;
        ctx.globalAlpha = hoveredRef.current ? 0.72 : 0.44;
        ctx.lineWidth = rIdx === 0 ? 2.0 : 1.4;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // 3. Two Orbiting 3D Wireframe Crystals flanking the showcase
      const leftOrbX = w * 0.16 + Math.sin(t * 1.1) * 8;
      const leftOrbY = h * 0.28 + Math.cos(t * 1.4) * 10;
      const rightOrbX = w * 0.84 + Math.cos(t * 1.1) * 8;
      const rightOrbY = h * 0.22 + Math.sin(t * 1.3) * 10;

      ctx.save();
      ctx.globalAlpha = hoveredRef.current ? 0.9 : 0.62;
      drawCrystal(leftOrbX, leftOrbY, 22, t * 1.4, 0.55, palette.primary);
      drawCrystal(rightOrbX, rightOrbY, 26, -t * 1.2, 0.45, palette.secondary);
      ctx.restore();

      // 4. Rising 3D Depth Particles across the full card
      for (const p of particles) {
        p.y -= p.speed * boost * p.z;
        if (p.y < -0.05) p.y = 1.05;

        const px = p.x * w + Math.sin(t * 1.5 + p.phase) * 9 * p.z;
        const py = p.y * h;
        const r = p.size * p.z * (hoveredRef.current ? 1.25 : 1);

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = p.phase % 2 > 1 ? palette.spark : palette.primary;
        ctx.globalAlpha = (0.28 + 0.45 * Math.sin(t * 2 + p.phase) * 0.5 + 0.25) * p.z;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion && isVisible) {
        animId = requestAnimationFrame(render);
      } else {
        animId = 0;
      }
    };

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible && !animId && !reducedMotion) {
            animId = requestAnimationFrame(render);
          } else if (!isVisible && animId) {
            cancelAnimationFrame(animId);
            animId = 0;
          }
        },
        { rootMargin: '120px' }
      );
      observer.observe(canvas);
    }

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [animal]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full opacity-95"
      aria-hidden="true"
    />
  );
}
