'use client';

import React, { useEffect, useRef } from 'react';

/**
 * 567SLOTS / Royal Emerald & Gold 3D Casino Canvas Graphics Engine.
 * Features:
 * - Deep velvet emerald & dark jade canvas with central golden radial spotlight
 * - 3D rotating and tumbling Golden Coins with metallic specular shine
 * - 3D multi-layered Casino Chips with rim notches in 3D perspective
 * - 3D Tumbling Lucky Golden Dice with glowing pips
 * - 120+ ambient Golden Bokeh Sparkles & Stardust Particles
 * - Royal Emerald perspective floor with geometric gold horizon lines
 * - Centerpiece 3D Golden Crown / Crystal core with orbiting golden satellites
 * - Mobile-safe, 60fps hardware-accelerated, responsive to mouse and touch parallax
 */
export default function CyberScene3D({ variant = 'hero', className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse and Touch tracking for 3D camera parallax tilt
    let pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      pointer.targetX = (e.clientX - width / 2) * 0.0008;
      pointer.targetY = (e.clientY - height / 2) * 0.0008;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.targetX = (e.touches[0].clientX - width / 2) * 0.0012;
        pointer.targetY = (e.touches[0].clientY - height / 2) * 0.0012;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // 3D Icosahedron Core Geometry (Faceted Royal Crown Diamond)
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
      [4, 5], [5, 9], [9, 1], [1, 8], [8, 7],
      [7, 6], [6, 10], [10, 2], [2, 11], [11, 4]
    ];

    // Orbiting Golden Satellites (Stars, Coins & Diamonds)
    const satellites = Array.from({ length: 8 }).map((_, i) => ({
      orbitRadiusBase: 140 + i * 30,
      orbitSpeed: 0.006 * (i % 2 === 0 ? 1 : -1) * (1 + i * 0.08),
      angle: (i * Math.PI * 2) / 8,
      yOffset: Math.sin(i * 1.5) * 55,
      size: 9 + (i % 3) * 5,
      rotX: Math.random() * Math.PI,
      rotY: Math.random() * Math.PI,
      color: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#34d399' : '#f59e0b',
      isCoin: i % 2 === 0
    }));

    // 3D Floating Casino Chips with alternating rim notches
    const casinoChips = Array.from({ length: 6 }).map((_, i) => ({
      x: (Math.random() - 0.5) * 1100,
      y: (Math.random() - 0.5) * 700,
      z: Math.random() * 800 + 200,
      radius: 22 + (i % 3) * 6,
      rotX: Math.random() * Math.PI * 2,
      rotY: Math.random() * Math.PI * 2,
      rotSpeedX: (Math.random() - 0.5) * 0.015,
      rotSpeedY: (Math.random() - 0.5) * 0.02,
      baseColor: i % 3 === 0 ? '#10b981' : i % 3 === 1 ? '#dc2626' : '#d97706',
      accentColor: '#fef08a'
    }));

    // 3D Tumbling Golden Dice
    const tumblingDice = Array.from({ length: 4 }).map((_, i) => ({
      x: (Math.random() - 0.5) * 1000,
      y: (Math.random() - 0.5) * 800,
      z: Math.random() * 700 + 300,
      size: 18 + (i % 2) * 6,
      rotX: Math.random() * Math.PI * 2,
      rotY: Math.random() * Math.PI * 2,
      rotZ: Math.random() * Math.PI * 2,
      speedX: (Math.random() - 0.5) * 0.018,
      speedY: (Math.random() - 0.5) * 0.015,
      speedZ: (Math.random() - 0.5) * 0.012
    }));

    // Ambient Golden Bokeh & Emerald Stardust Particles
    const isSmallScreen = width < 768;
    const particleCount = isSmallScreen ? 65 : (variant === 'hero' ? 140 : 85);
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: (Math.random() - 0.5) * 1500,
      y: (Math.random() - 0.5) * 1500,
      z: Math.random() * 1100 + 100,
      size: Math.random() * 2.2 + 0.9,
      speedZ: Math.random() * 1.1 + 0.35,
      color: Math.random() > 0.65 ? '#fbbf24' : Math.random() > 0.35 ? '#fde047' : '#34d399',
      isStar: Math.random() > 0.75
    }));

    const focalLength = 480;
    const project = (x, y, z) => {
      const zOffset = z + focalLength;
      if (zOffset <= 10) return null;
      const scale = focalLength / zOffset;
      return {
        x: width / 2 + x * scale,
        y: height / 2 + y * scale,
        scale
      };
    };

    const rotate3D = (x, y, z, rotX, rotY, rotZ) => {
      let cos = Math.cos(rotX), sin = Math.sin(rotX);
      let y1 = y * cos - z * sin;
      let z1 = y * sin + z * cos;
      let x1 = x;

      cos = Math.cos(rotY); sin = Math.sin(rotY);
      let x2 = x1 * cos + z1 * sin;
      let z2 = -x1 * sin + z1 * cos;
      let y2 = y1;

      cos = Math.cos(rotZ); sin = Math.sin(rotZ);
      let x3 = x2 * cos - y2 * sin;
      let y3 = x2 * sin + y2 * cos;
      let z3 = z2;

      return [x3, y3, z3];
    };

    let mainRotX = 0;
    let mainRotY = 0;
    let mainRotZ = 0;
    let gridOffset = 0;

    const render = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // 1. Velvet Emerald Deep Canvas Background (#09332f)
      ctx.fillStyle = '#09332f';
      ctx.fillRect(0, 0, width, height);

      // 2. Central Warm Golden & Jade Radial Spotlight
      const radialGlow = ctx.createRadialGradient(
        width / 2 + pointer.x * 120, height * 0.42 + pointer.y * 120, 20,
        width / 2, height / 2, Math.max(width, height) * 0.75
      );
      radialGlow.addColorStop(0, 'rgba(251, 191, 36, 0.22)'); // Warm Amber Gold Spotlight
      radialGlow.addColorStop(0.35, 'rgba(0, 60, 59, 0.45)');  // Rich Jade Center
      radialGlow.addColorStop(0.7, 'rgba(9, 51, 47, 0.85)');   // Deep Emerald Velvet
      radialGlow.addColorStop(1, 'rgba(4, 38, 34, 1)');        // Dark Emerald Vignette
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. Perspective Gold & Emerald Velvet Floor Grid
      gridOffset = (gridOffset + 0.45) % 40;
      const gridY = height * 0.82;
      const horizon = height * 0.54;

      ctx.save();
      ctx.lineWidth = 1;

      for (let z = 30 + gridOffset; z < 450; z += 40) {
        const factor = (z / 450) ** 2;
        const lineY = horizon + (gridY - horizon) * factor;
        const alpha = Math.min(0.24, factor * 0.38);
        ctx.strokeStyle = `rgba(251, 191, 36, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, lineY);
        ctx.lineTo(width, lineY);
        ctx.stroke();
      }

      const vanishingX = width / 2 + pointer.x * 220;
      const colStep = width < 640 ? 65 : 95;
      for (let x = -width; x < width * 2; x += colStep) {
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.08)';
        ctx.beginPath();
        ctx.moveTo(vanishingX, horizon);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Ambient Golden Bokeh & Stardust Particles
      particles.forEach((p) => {
        p.z -= p.speedZ;
        if (p.z <= 0) {
          p.z = 1100;
          p.x = (Math.random() - 0.5) * 1500;
          p.y = (Math.random() - 0.5) * 1500;
        }

        const rot = rotate3D(p.x, p.y, p.z, pointer.y * 0.4, pointer.x * 0.4, 0);
        const proj = project(rot[0], rot[1], rot[2]);

        if (proj) {
          const alpha = Math.min(1, Math.max(0.12, (1100 - p.z) / 850));
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, p.size * proj.scale, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.fill();

          if (p.isStar) {
            ctx.shadowColor = '#fde047';
            ctx.shadowBlur = 6 * proj.scale;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
          ctx.globalAlpha = 1;
        }
      });

      // 5. 3D Tumbling Casino Chips
      casinoChips.forEach((chip) => {
        chip.rotX += chip.rotSpeedX;
        chip.rotY += chip.rotSpeedY;

        const rot = rotate3D(chip.x, chip.y, chip.z, pointer.y * 0.3 + chip.rotX, pointer.x * 0.3 + chip.rotY, 0);
        const proj = project(rot[0], rot[1], rot[2]);

        if (proj && proj.scale > 0.1) {
          const r = chip.radius * proj.scale;
          const alpha = Math.min(0.65, Math.max(0.15, (1000 - chip.z) / 800));

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(proj.x, proj.y);

          // Flatten into ellipse for 3D tilt
          ctx.scale(1, Math.abs(Math.cos(chip.rotX)) * 0.8 + 0.2);

          // Outer Gold Rim
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fillStyle = chip.baseColor;
          ctx.fill();
          ctx.lineWidth = Math.max(1.5, 2.5 * proj.scale);
          ctx.strokeStyle = '#fef08a';
          ctx.stroke();

          // Inner Ring
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
          ctx.lineWidth = Math.max(1, 1.5 * proj.scale);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.stroke();

          ctx.restore();
        }
      });

      // 6. 3D Tumbling Golden Dice
      tumblingDice.forEach((dice) => {
        dice.rotX += dice.speedX;
        dice.rotY += dice.speedY;
        dice.rotZ += dice.speedZ;

        const rot = rotate3D(dice.x, dice.y, dice.z, pointer.y * 0.35 + dice.rotX, pointer.x * 0.35 + dice.rotY, dice.rotZ);
        const proj = project(rot[0], rot[1], rot[2]);

        if (proj && proj.scale > 0.1) {
          const s = dice.size * proj.scale;
          const alpha = Math.min(0.7, Math.max(0.15, (1000 - dice.z) / 800));

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(proj.x, proj.y);
          ctx.rotate(dice.rotZ);

          // Golden Dice Body
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(-s / 2, -s / 2, s, s);
          ctx.lineWidth = Math.max(1, 1.5 * proj.scale);
          ctx.strokeStyle = '#fef08a';
          ctx.strokeRect(-s / 2, -s / 2, s, s);

          // Center Pip
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, Math.max(1, 2.2 * proj.scale), 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      });

      // 7. Adaptive Scale for Centerpiece 3D Royal Crown Diamond Core
      const mobile = width < 640;
      const tablet = width >= 640 && width < 1024;
      const baseScale = mobile ? 65 : tablet ? 90 : 125;

      mainRotX += 0.005;
      mainRotY += 0.007;
      mainRotZ += 0.003;

      const totalRotX = mainRotX + pointer.y * 0.8;
      const totalRotY = mainRotY + pointer.x * 0.8;
      const totalRotZ = mainRotZ;

      // Project Icosahedron Vertices
      const projectedVertices = rawVertices.map(([vx, vy, vz]) => {
        const x = vx * baseScale;
        const y = vy * baseScale;
        const z = vz * baseScale;
        const [rx, ry, rz] = rotate3D(x, y, z, totalRotX, totalRotY, totalRotZ);
        return project(rx, ry, rz);
      });

      // Render 3D Golden Diamond Wireframe
      ctx.save();
      edges.forEach(([i1, i2]) => {
        const p1 = projectedVertices[i1];
        const p2 = projectedVertices[i2];
        if (!p1 || !p2) return;

        const avgScale = (p1.scale + p2.scale) / 2;
        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        grad.addColorStop(0, '#fde047'); // Bright Gold
        grad.addColorStop(0.5, '#f59e0b'); // Amber Gold
        grad.addColorStop(1, '#10b981'); // Emerald Green
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.2, 2.2 * avgScale);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Render Vertices as Glowing Gold Spheres
      projectedVertices.forEach((p) => {
        if (!p) return;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(2.5, 4.2 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 10 * p.scale;
        ctx.fill();
      });
      ctx.restore();

      // 8. Orbiting Golden Satellites (Stars & Coins)
      satellites.forEach((sat) => {
        sat.angle += sat.orbitSpeed;
        const radius = sat.orbitRadiusBase * (mobile ? 0.65 : tablet ? 0.85 : 1);
        const x = Math.cos(sat.angle) * radius;
        const z = Math.sin(sat.angle) * radius;
        const y = sat.yOffset;

        const [rx, ry, rz] = rotate3D(x, y, z, pointer.y * 0.4, pointer.x * 0.4, 0);
        const proj = project(rx, ry, rz);

        if (proj) {
          ctx.save();
          ctx.translate(proj.x, proj.y);
          ctx.rotate(sat.angle * 2);

          const satSize = sat.size * proj.scale;
          if (sat.isCoin) {
            // Spinning Gold Coin
            ctx.beginPath();
            ctx.arc(0, 0, satSize, 0, Math.PI * 2);
            ctx.fillStyle = '#fbbf24';
            ctx.fill();
            ctx.lineWidth = Math.max(1, 1.8 * proj.scale);
            ctx.strokeStyle = '#fef08a';
            ctx.stroke();

            // Inner Ring
            ctx.beginPath();
            ctx.arc(0, 0, satSize * 0.6, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.stroke();
          } else {
            // Glowing Star / Diamond
            ctx.fillStyle = sat.color;
            ctx.beginPath();
            ctx.moveTo(0, -satSize);
            ctx.lineTo(satSize * 0.7, 0);
            ctx.lineTo(0, satSize);
            ctx.lineTo(-satSize * 0.7, 0);
            ctx.closePath();
            ctx.fill();
            ctx.lineWidth = Math.max(1, 1.5 * proj.scale);
            ctx.strokeStyle = '#fef08a';
            ctx.stroke();
          }
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
