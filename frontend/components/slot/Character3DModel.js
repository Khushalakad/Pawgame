'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Pure-Canvas 3D Hierarchical Character Sculpting Engine
 * Renders real perspective-projected, Z-depth-sorted, specular-lit 3D models
 * (spheres, ellipsoids, extruded 3D boxes, halos, and props) at 60fps when visible,
 * pausing cleanly offscreen via IntersectionObserver.
 */

function shadeHex(hex, percent) {
  const clean = String(hex || '#fbbf24').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16) || 0;
  const amt = Math.round(2.55 * percent);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export default function Character3DModel({
  animal = 'hero-iron',
  isHovered = false,
  isWinning = false,
  onClick = null,
  className = 'w-full h-full'
}) {
  const canvasRef = useRef(null);
  const hoverRef = useRef(isHovered);
  const winRef = useRef(isWinning);
  const burstRef = useRef(0);

  useEffect(() => {
    hoverRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    winRef.current = isWinning;
  }, [isWinning]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = canvas.offsetWidth || 240;
    let h = canvas.offsetHeight || 240;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.offsetWidth || 240;
      h = canvas.offsetHeight || 240;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };
    window.addEventListener('resize', handleResize);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let isVisible = true;
    let t = (animal.charCodeAt(animal.length - 1) % 9) * 0.7;

    const proj = (x, y, z, yaw, pitch, cx, cy, scaleUnit) => {
      const cy1 = Math.cos(yaw);
      const sy1 = Math.sin(yaw);
      const x1 = x * cy1 - z * sy1;
      const z1 = x * sy1 + z * cy1;

      const cp1 = Math.cos(pitch);
      const sp1 = Math.sin(pitch);
      const y2 = y * cp1 - z1 * sp1;
      const z2 = y * sp1 + z1 * cp1;

      const fov = 4.2;
      const depthScale = fov / Math.max(1.2, fov + z2);
      return {
        x: cx + x1 * scaleUnit * depthScale,
        y: cy + y2 * scaleUnit * depthScale,
        z: z2,
        s: scaleUnit * depthScale
      };
    };

    const drawSphere3D = (ctx, x, y, rX, rY, baseHex, rimHex = null, outline = 'rgba(0,0,0,0.45)') => {
      const lightX = x - rX * 0.34;
      const lightY = y - rY * 0.36;
      const grad = ctx.createRadialGradient(lightX, lightY, Math.max(1, rX * 0.08), x, y, Math.max(rX, rY) * 1.15);
      grad.addColorStop(0, shadeHex(baseHex, 38));
      grad.addColorStop(0.45, baseHex);
      grad.addColorStop(1, shadeHex(baseHex, -38));

      ctx.beginPath();
      ctx.ellipse(x, y, Math.max(1, rX), Math.max(1, rY), 0, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      if (rimHex) {
        ctx.strokeStyle = rimHex;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    };

    const drawBox3D = (ctx, cx, cy, sx, sy, baseHex, yaw, tiltAngle = 0) => {
      const shadeFront = baseHex;
      const shadeSide = shadeHex(baseHex, -26);
      const shadeTop = shadeHex(baseHex, 24);
      const sideW = sx * Math.min(0.45, Math.abs(Math.sin(yaw)) * 0.75 + 0.14);
      const dir = yaw >= 0 ? -1 : 1;

      ctx.save();
      ctx.translate(cx, cy);
      if (tiltAngle) ctx.rotate(tiltAngle);

      // Top angled bevel
      ctx.beginPath();
      ctx.moveTo(-sx, -sy);
      ctx.lineTo(sx, -sy);
      ctx.lineTo(sx + dir * sideW * 0.5, -sy - sy * 0.24);
      ctx.lineTo(-sx + dir * sideW * 0.5, -sy - sy * 0.24);
      ctx.closePath();
      ctx.fillStyle = shadeTop;
      ctx.fill();

      // Side extruded face
      ctx.beginPath();
      if (dir < 0) {
        ctx.moveTo(-sx, -sy);
        ctx.lineTo(-sx - sideW, -sy - sy * 0.24);
        ctx.lineTo(-sx - sideW, sy - sy * 0.24);
        ctx.lineTo(-sx, sy);
      } else {
        ctx.moveTo(sx, -sy);
        ctx.lineTo(sx + sideW, -sy - sy * 0.24);
        ctx.lineTo(sx + sideW, sy - sy * 0.24);
        ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = shadeSide;
      ctx.fill();

      // Front metallic plate
      const fg = ctx.createLinearGradient(-sx, -sy, sx, sy);
      fg.addColorStop(0, shadeHex(shadeFront, 18));
      fg.addColorStop(0.55, shadeFront);
      fg.addColorStop(1, shadeHex(shadeFront, -24));
      ctx.fillStyle = fg;
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-sx, -sy, sx * 2, sy * 2, Math.min(sx, sy) * 0.22);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const renderFrame = () => {
      const speed = hoverRef.current || winRef.current ? 1.8 : 1.0;
      t += 0.025 * speed;
      if (burstRef.current > 0) burstRef.current = Math.max(0, burstRef.current - 0.05);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.54;
      const unit = Math.min(w, h) * 0.28;
      const yaw = Math.sin(t * 0.75) * 0.34 + (hoverRef.current ? 0.16 : 0);
      const pitch = 0.08 + Math.sin(t * 0.5) * 0.04;
      const bob = Math.sin(t * 2.1) * 0.055 - burstRef.current * 0.18;

      const items = [];
      const addPart = (x, y, z, orderBias, drawFn) => {
        const p = proj(x, y + bob, z, yaw, pitch, cx, cy, unit);
        items.push({ z: p.z + orderBias, p, drawFn });
      };

      // Ground Contact Elliptical Shadow
      ctx.beginPath();
      ctx.ellipse(cx, cy + unit * 1.38, unit * 0.92, unit * 0.22, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      ctx.fill();

      // Build character-specific 3D rig
      const isDino = animal === 'mecha-dino';
      const isPika = animal === 'cartoon-pika';
      const isRobo = animal === 'cartoon-robo';
      const isBen = animal === 'cartoon-ben10';
      const isBheem = animal === 'cartoon-bheem';
      const isMotu = animal === 'cartoon-motu';
      const isPrime = animal === 'mecha-prime';
      const isBee = animal === 'mecha-bee';
      const isIron = animal === 'hero-iron';
      const isSpider = animal === 'hero-spider';
      const isPanther = animal === 'hero-panther';
      const isGamma = animal === 'hero-gamma';
      const isShield = animal === 'hero-shield';
      const isMystic = animal === 'hero-mystic';
      const isChaos = animal === 'hero-chaos';
      const isCosmic = animal === 'hero-cosmic';
      const isThor = animal === 'god-thor';
      const isAnubis = animal === 'god-anubis';
      const isAgni = animal === 'god-agni';

      const colorMap = {
        'cartoon-ben10': { head: '#fde2c4', hair: '#5c3317', torso: '#16a34a', arm: '#18181b', accent: '#4ade80', eye: '#22c55e', legs: '#3b82f6' },
        'cartoon-bheem': { head: '#e59866', hair: '#171717', torso: '#e59866', arm: '#e59866', accent: '#f97316', eye: '#1e293b', legs: '#f97316' },
        'cartoon-robo': { head: '#0ea5e9', hair: '#0284c7', torso: '#0ea5e9', arm: '#0ea5e9', accent: '#facc15', eye: '#0f172a', legs: '#ffffff' },
        'cartoon-pika': { head: '#facc15', hair: '#18181b', torso: '#facc15', arm: '#facc15', accent: '#ef4444', eye: '#0f172a', legs: '#eab308' },
        'cartoon-motu': { head: '#f3b78b', hair: '#171717', torso: '#dc2626', arm: '#dc2626', accent: '#facc15', eye: '#0f172a', legs: '#facc15' },
        'mecha-prime': { head: '#2563eb', hair: '#94a3b8', torso: '#dc2626', arm: '#dc2626', accent: '#38bdf8', eye: '#38bdf8', legs: '#1d4ed8' },
        'mecha-bee': { head: '#facc15', hair: '#18181b', torso: '#facc15', arm: '#27272a', accent: '#38bdf8', eye: '#38bdf8', legs: '#18181b' },
        'mecha-dino': { head: '#94a3b8', hair: '#f59e0b', torso: '#64748b', arm: '#cbd5e1', accent: '#ef4444', eye: '#ef4444', legs: '#475569' },
        'hero-iron': { head: '#dc2626', hair: '#facc15', torso: '#dc2626', arm: '#b91c1c', accent: '#38bdf8', eye: '#7dd3fc', legs: '#991b1b' },
        'hero-spider': { head: '#ef4444', hair: '#0f172a', torso: '#dc2626', arm: '#2563eb', accent: '#ffffff', eye: '#ffffff', legs: '#1d4ed8' },
        'hero-panther': { head: '#1e1b2e', hair: '#a855f7', torso: '#1e1b2e', arm: '#2e1065', accent: '#c084fc', eye: '#d8b4fe', legs: '#0f0a1a' },
        'hero-gamma': { head: '#22c55e', hair: '#171717', torso: '#22c55e', arm: '#16a34a', accent: '#7e22ce', eye: '#bef264', legs: '#7e22ce' },
        'hero-shield': { head: '#1d4ed8', hair: '#f8fafc', torso: '#1d4ed8', arm: '#1e40af', accent: '#ef4444', eye: '#f8fafc', legs: '#dc2626' },
        'hero-mystic': { head: '#f1c29b', hair: '#334155', torso: '#312e81', arm: '#4338ca', accent: '#f97316', eye: '#10b981', legs: '#be123c' },
        'hero-chaos': { head: '#f5c6a5', hair: '#9a3412', torso: '#be123c', arm: '#9f1239', accent: '#f43f5e', eye: '#fda4af', legs: '#881337' },
        'hero-cosmic': { head: '#f5c6a5', hair: '#facc15', torso: '#1d4ed8', arm: '#dc2626', accent: '#facc15', eye: '#fef08a', legs: '#1e3a8a' },
        'god-thor': { head: '#f5c6a5', hair: '#eab308', torso: '#334155', arm: '#64748b', accent: '#38bdf8', eye: '#7dd3fc', legs: '#1e293b' },
        'god-anubis': { head: '#1e293b', hair: '#fbbf24', torso: '#1e293b', arm: '#0f172a', accent: '#fbbf24', eye: '#facc15', legs: '#d97706' },
        'god-agni': { head: '#fb923c', hair: '#fde047', torso: '#b91c1c', arm: '#ea580c', accent: '#fde047', eye: '#fef08a', legs: '#7f1d1d' }
      };

      const c = colorMap[animal] || colorMap['hero-iron'];
      const armSwing = Math.sin(t * 2.1) * 0.14;

      if (isDino) {
        // 3D Armored Dinobot T-Rex
        addPart(0.85, 0.4, 0.25, 0.15, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.42, p.s * 0.14, c.legs, yaw, -0.3));
        addPart(-0.35, 0.88, -0.1, 0, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.18, p.s * 0.34, c.legs, yaw));
        addPart(0.35, 0.88, 0.1, 0, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.18, p.s * 0.34, c.torso, yaw));
        addPart(0.05, 0.2, 0, 0, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.56, p.s * 0.46, c.torso, yaw, -0.15));
        addPart(0.05, 0.22, -0.35, -0.1, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.32, p.s * 0.28, '#f59e0b', yaw));
        addPart(-0.62, 0.22, -0.25, -0.2, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.22, p.s * 0.11, c.arm, yaw, 0.3));
        // Big 3D Snout & Lower Chomp Jaw
        addPart(-0.22, -0.58, -0.15, -0.1, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.55, p.s * 0.26, c.head, yaw));
        addPart(-0.28, -0.26 - Math.abs(Math.sin(t * 2.5)) * 0.06, -0.12, -0.1, (p) =>
          drawBox3D(ctx, p.x, p.y, p.s * 0.45, p.s * 0.12, '#cbd5e1', yaw)
        );
        addPart(-0.18, -0.66, -0.45, -0.2, (p) => drawSphere3D(ctx, p.x, p.y, p.s * 0.11, p.s * 0.08, c.eye, '#ffffff'));
      } else {
        // Cape / Wing / Electric Tail (behind body)
        if (isMystic || isChaos || isThor || isCosmic) {
          addPart(0, 0.32, 0.38, 0.3, (p) => drawBox3D(ctx, p.x, p.y, p.s * 0.65, p.s * 0.72, isThor ? '#dc2626' : c.legs, yaw));
        }
        if (isPika) {
          addPart(0.62, 0.12 + armSwing * 0.4, 0.35, 0.2, (p) => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(0.25 + armSwing);
            ctx.fillStyle = '#facc15';
            ctx.strokeStyle = '#92400e';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(p.s * 0.42, -p.s * 0.28);
            ctx.lineTo(p.s * 0.22, -p.s * 0.42);
            ctx.lineTo(p.s * 0.62, -p.s * 0.75);
            ctx.lineTo(p.s * 0.32, -p.s * 0.78);
            ctx.lineTo(-p.s * 0.12, -p.s * 0.15);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          });
        }

        // Legs
        addPart(-0.28, 0.88, 0.05, 0, (p) =>
          drawSphere3D(ctx, p.x, p.y, p.s * (isGamma ? 0.24 : 0.18), p.s * 0.38, c.legs, isPrime ? '#e2e8f0' : null)
        );
        addPart(0.28, 0.88, -0.05, 0, (p) =>
          drawSphere3D(ctx, p.x, p.y, p.s * (isGamma ? 0.24 : 0.18), p.s * 0.38, c.legs, isPrime ? '#e2e8f0' : null)
        );

        // 3D Sculpted Torso
        const torsoScale = isGamma || isMotu ? 0.62 : isPika || isRobo ? 0.54 : 0.48;
        addPart(0, 0.22, 0, 0, (p) => {
          if (isPrime || isBee || isIron) {
            drawBox3D(ctx, p.x, p.y, p.s * torsoScale, p.s * 0.48, c.torso, yaw);
            if (isPrime) {
              // Dual windshield glass plates + Matrix core
              drawBox3D(ctx, p.x - p.s * 0.21, p.y - p.s * 0.14, p.s * 0.16, p.s * 0.14, '#38bdf8', yaw);
              drawBox3D(ctx, p.x + p.s * 0.21, p.y - p.s * 0.14, p.s * 0.16, p.s * 0.14, '#38bdf8', yaw);
              drawSphere3D(ctx, p.x, p.y + p.s * 0.18, p.s * 0.15, p.s * 0.15, '#fbbf24', '#ffffff');
            } else if (isIron) {
              drawSphere3D(ctx, p.x, p.y - p.s * 0.04, p.s * 0.18, p.s * 0.18, '#38bdf8', '#fde047');
            } else if (isBee) {
              drawBox3D(ctx, p.x - p.s * 0.2, p.y, p.s * 0.08, p.s * 0.44, '#18181b', yaw);
              drawBox3D(ctx, p.x + p.s * 0.2, p.y, p.s * 0.08, p.s * 0.44, '#18181b', yaw);
            }
          } else {
            drawSphere3D(ctx, p.x, p.y, p.s * torsoScale, p.s * 0.52, c.torso, c.accent);
            if (isRobo) {
              // 4D White Belly & Pocket + Red Collar Gold Bell
              drawSphere3D(ctx, p.x, p.y + p.s * 0.08, p.s * 0.36, p.s * 0.34, '#f8fafc');
              ctx.beginPath();
              ctx.arc(p.x, p.y + p.s * 0.12, p.s * 0.22, 0, Math.PI);
              ctx.fillStyle = '#e2e8f0';
              ctx.strokeStyle = '#64748b';
              ctx.lineWidth = 1.5;
              ctx.fill();
              ctx.stroke();
              drawBox3D(ctx, p.x, p.y - p.s * 0.4, p.s * 0.38, p.s * 0.07, '#ef4444', yaw);
              drawSphere3D(ctx, p.x, p.y - p.s * 0.32, p.s * 0.12, p.s * 0.12, '#facc15', '#92400e');
            } else if (isBen) {
              drawBox3D(ctx, p.x, p.y, p.s * 0.12, p.s * 0.46, '#ffffff', yaw);
            } else if (isBheem) {
              // Dhoti Gold Sash + Sacred Thread
              drawBox3D(ctx, p.x, p.y + p.s * 0.36, p.s * 0.44, p.s * 0.14, '#f97316', yaw);
              drawSphere3D(ctx, p.x, p.y + p.s * 0.36, p.s * 0.11, p.s * 0.11, '#facc15');
            } else if (isMotu) {
              drawBox3D(ctx, p.x - p.s * 0.24, p.y + p.s * 0.02, p.s * 0.14, p.s * 0.42, '#facc15', yaw);
              drawBox3D(ctx, p.x + p.s * 0.24, p.y + p.s * 0.02, p.s * 0.14, p.s * 0.42, '#facc15', yaw);
            } else if (isSpider) {
              drawSphere3D(ctx, p.x, p.y - p.s * 0.05, p.s * 0.13, p.s * 0.17, '#0f172a', '#ffffff');
            } else if (isShield) {
              drawSphere3D(ctx, p.x, p.y - p.s * 0.05, p.s * 0.16, p.s * 0.16, '#f8fafc', '#1e3a8a');
            } else if (isPanther) {
              drawSphere3D(ctx, p.x, p.y - p.s * 0.22, p.s * 0.34, p.s * 0.12, '#e2e8f0', '#c084fc');
            } else if (isCosmic) {
              drawSphere3D(ctx, p.x, p.y - p.s * 0.05, p.s * 0.18, p.s * 0.18, '#facc15', '#ffffff');
            }
          }
        });

        // Left & Right 3D Arms + Character Props (Omnitrix, Laddoo, Samosa, Mjolnir, Shield, Portals!)
        addPart(-0.68, 0.18 + armSwing, -0.18, -0.05, (p) => {
          drawSphere3D(ctx, p.x, p.y, p.s * (isGamma ? 0.25 : 0.17), p.s * 0.32, c.arm, c.accent);
          if (isBen) {
            // Glowing 3D Omnitrix Watch on Wrist!
            drawSphere3D(ctx, p.x, p.y + p.s * 0.18, p.s * 0.19, p.s * 0.19, '#18181b', '#4ade80');
            drawSphere3D(ctx, p.x, p.y + p.s * 0.18, p.s * 0.11, p.s * 0.11, '#4ade80', '#ffffff');
          } else if (isBheem) {
            // Golden Gada Mace
            drawBox3D(ctx, p.x - p.s * 0.05, p.y - p.s * 0.15, p.s * 0.05, p.s * 0.36, '#facc15', yaw);
            drawSphere3D(ctx, p.x - p.s * 0.05, p.y - p.s * 0.52, p.s * 0.22, p.s * 0.22, '#facc15', '#92400e');
          } else if (isThor) {
            // Spinning 3D Mjolnir Hammer
            drawBox3D(ctx, p.x - p.s * 0.04, p.y - p.s * 0.42, p.s * 0.26, p.s * 0.16, '#cbd5e1', yaw);
          } else if (isMystic || isChaos) {
            // Spinning 3D Eldritch Mandala / Chaos Orb
            ctx.beginPath();
            ctx.arc(p.x, p.y + p.s * 0.28, p.s * 0.28, 0, Math.PI * 2);
            ctx.strokeStyle = isMystic ? '#f97316' : '#fb7185';
            ctx.lineWidth = 3;
            ctx.setLineDash([5, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        });

        addPart(0.68, 0.18 - armSwing, -0.18, -0.05, (p) => {
          drawSphere3D(ctx, p.x, p.y, p.s * (isGamma ? 0.25 : 0.17), p.s * 0.32, c.arm, c.accent);
          if (isBheem) {
            // Glowing 3D Laddoo Pyramid!
            drawSphere3D(ctx, p.x + p.s * 0.04, p.y + p.s * 0.14, p.s * 0.14, p.s * 0.14, '#f59e0b', '#fef08a');
            drawSphere3D(ctx, p.x - p.s * 0.12, p.y + p.s * 0.14, p.s * 0.14, p.s * 0.14, '#fbbf24', '#fef08a');
            drawSphere3D(ctx, p.x - p.s * 0.04, p.y, p.s * 0.14, p.s * 0.14, '#facc15', '#ffffff');
          } else if (isMotu) {
            // Crispy Golden 3D Pyramid Samosa!
            ctx.beginPath();
            ctx.moveTo(p.x, p.y - p.s * 0.24);
            ctx.lineTo(p.x + p.s * 0.26, p.y + p.s * 0.16);
            ctx.lineTo(p.x - p.s * 0.22, p.y + p.s * 0.16);
            ctx.closePath();
            ctx.fillStyle = '#f59e0b';
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 2;
            ctx.fill();
            ctx.stroke();
          } else if (isShield) {
            // Iconic Concentric 3D Star Shield!
            drawSphere3D(ctx, p.x + p.s * 0.12, p.y + p.s * 0.12, p.s * 0.38, p.s * 0.38, '#dc2626', '#ffffff');
            drawSphere3D(ctx, p.x + p.s * 0.12, p.y + p.s * 0.12, p.s * 0.25, p.s * 0.25, '#f8fafc');
            drawSphere3D(ctx, p.x + p.s * 0.12, p.y + p.s * 0.12, p.s * 0.13, p.s * 0.13, '#1d4ed8', '#ffffff');
          } else if (isAgni) {
            drawSphere3D(ctx, p.x + p.s * 0.06, p.y + p.s * 0.16, p.s * 0.2, p.s * 0.2, '#f97316', '#fef08a');
          }
        });

        // Sculpted 3D Head, Ears, Helmets, Hair, Beard & Optics
        addPart(0, -0.58, -0.05, -0.15, (p) => {
          const headRx = p.s * (isRobo ? 0.56 : 0.45);
          const headRy = p.s * (isRobo ? 0.52 : 0.48);

          // Character Ears / Wings / Bamboo Copter / Crown behind Head
          if (isPika) {
            [-1, 1].forEach((dir) => {
              ctx.save();
              ctx.translate(p.x + dir * headRx * 0.62, p.y - headRy * 0.72);
              ctx.rotate(dir * 0.42);
              drawSphere3D(ctx, 0, -p.s * 0.24, p.s * 0.13, p.s * 0.32, '#facc15', '#713f12');
              drawSphere3D(ctx, 0, -p.s * 0.46, p.s * 0.09, p.s * 0.12, '#18181b');
              ctx.restore();
            });
          } else if (isRobo) {
            // Spinning Bamboo Take-Copter!
            const bladeSpin = Math.cos(t * 9) * p.s * 0.48;
            drawBox3D(ctx, p.x, p.y - headRy - p.s * 0.16, p.s * 0.04, p.s * 0.16, '#facc15', 0);
            drawBox3D(ctx, p.x, p.y - headRy - p.s * 0.32, Math.abs(bladeSpin) + 6, p.s * 0.04, '#fde047', 0);
          } else if (isPanther || isAnubis) {
            [-1, 1].forEach((dir) => {
              ctx.beginPath();
              ctx.moveTo(p.x + dir * headRx * 0.25, p.y - headRy * 0.72);
              ctx.lineTo(p.x + dir * headRx * 0.88, p.y - headRy * 1.48);
              ctx.lineTo(p.x + dir * headRx * 0.85, p.y - headRy * 0.48);
              ctx.closePath();
              ctx.fillStyle = c.head;
              ctx.strokeStyle = c.accent;
              ctx.lineWidth = 2;
              ctx.fill();
              ctx.stroke();
            });
          } else if (isThor) {
            [-1, 1].forEach((dir) => {
              drawSphere3D(ctx, p.x + dir * headRx * 1.05, p.y - headRy * 0.45, p.s * 0.22, p.s * 0.13, '#f8fafc', '#64748b');
            });
          }

          // Main 3D Head Sphere or Metallic Mech Box
          if (isPrime || isBee) {
            drawBox3D(ctx, p.x, p.y, headRx, headRy, c.head, yaw);
            drawBox3D(ctx, p.x, p.y - headRy * 0.95, p.s * 0.12, p.s * 0.22, c.accent, yaw);
          } else {
            drawSphere3D(ctx, p.x, p.y, headRx, headRy, c.head, isPanther || isAnubis || isAgni ? c.accent : null);
          }

          // Special Face Features & Hair
          if (isRobo) {
            drawSphere3D(ctx, p.x, p.y + headRy * 0.14, headRx * 0.84, headRy * 0.72, '#ffffff');
            drawSphere3D(ctx, p.x, p.y - headRy * 0.04, p.s * 0.11, p.s * 0.11, '#ef4444');
          } else if (isBen || isBheem || isMotu || isGamma || isMystic || isChaos) {
            // 3D Sculpted Hair Dome
            drawSphere3D(ctx, p.x, p.y - headRy * 0.68, headRx * 0.96, headRy * 0.44, c.hair);
            if (isBheem) {
              // Red Tilak Mark!
              drawSphere3D(ctx, p.x, p.y - headRy * 0.25, p.s * 0.05, p.s * 0.09, '#dc2626', '#fde047');
            }
            if (isChaos) {
              drawBox3D(ctx, p.x, p.y - headRy * 0.56, headRx * 0.72, p.s * 0.12, '#e11d48', yaw);
            }
          } else if (isAgni) {
            drawSphere3D(ctx, p.x, p.y - headRy * 0.82, headRx * 0.76, headRy * 0.55, '#fde047', '#ef4444');
          }

          // Eyes / Optics
          const eyeOff = headRx * 0.38;
          const eyeY = p.y - headRy * 0.08;
          if (isPrime || isBee || isIron || isSpider || isPanther) {
            drawBox3D(ctx, p.x - eyeOff, eyeY, p.s * 0.13, p.s * 0.07, c.eye, 0, 0.18);
            drawBox3D(ctx, p.x + eyeOff, eyeY, p.s * 0.13, p.s * 0.07, c.eye, 0, -0.18);
          } else {
            drawSphere3D(ctx, p.x - eyeOff, eyeY, p.s * 0.11, p.s * 0.12, '#ffffff');
            drawSphere3D(ctx, p.x - eyeOff, eyeY, p.s * 0.06, p.s * 0.07, isAnubis || isAgni ? c.eye : '#0f172a');
            drawSphere3D(ctx, p.x + eyeOff, eyeY, p.s * 0.11, p.s * 0.12, '#ffffff');
            drawSphere3D(ctx, p.x + eyeOff, eyeY, p.s * 0.06, p.s * 0.07, isAnubis || isAgni ? c.eye : '#0f172a');
          }

          // Cheek Blush for Pikachu / Motu Mustache / Thor Beard
          if (isPika) {
            drawSphere3D(ctx, p.x - headRx * 0.62, p.y + headRy * 0.22, p.s * 0.11, p.s * 0.11, '#ef4444');
            drawSphere3D(ctx, p.x + headRx * 0.62, p.y + headRy * 0.22, p.s * 0.11, p.s * 0.11, '#ef4444');
          } else if (isMotu) {
            drawSphere3D(ctx, p.x - headRx * 0.26, p.y + headRy * 0.34, p.s * 0.24, p.s * 0.09, '#171717');
            drawSphere3D(ctx, p.x + headRx * 0.26, p.y + headRy * 0.34, p.s * 0.24, p.s * 0.09, '#171717');
          } else if (isThor) {
            drawSphere3D(ctx, p.x, p.y + headRy * 0.56, headRx * 0.68, headRy * 0.44, '#eab308');
          }
        });
      }

      // Painter's Algorithm Depth Sort: Back to Front!
      items.sort((a, b) => b.z - a.z);
      for (const item of items) {
        item.drawFn(item.p);
      }

      ctx.restore();

      if (!reducedMotion && isVisible) {
        animId = requestAnimationFrame(renderFrame);
      } else {
        animId = 0;
      }
    };

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible && !animId && !reducedMotion) {
            animId = requestAnimationFrame(renderFrame);
          } else if (!isVisible && animId) {
            cancelAnimationFrame(animId);
            animId = 0;
          }
        },
        { rootMargin: '140px' }
      );
      observer.observe(canvas);
    }

    renderFrame();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [animal]);

  const handleTap = (e) => {
    burstRef.current = 1.0;
    if (onClick) onClick(e);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleTap}
      className={className}
      aria-label={`${animal} 3D model`}
    />
  );
}
