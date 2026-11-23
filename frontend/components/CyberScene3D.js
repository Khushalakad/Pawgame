'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Mobile-optimized & responsive 3D Canvas graphics engine for Pawgame.
 * Handles mouse and touch input with adaptive scaling for smartphones, tablets & desktops.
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

    // Mouse and Touch tracking for 3D camera tilt
    let pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    
    const handleMouseMove = (e) => {
      pointer.targetX = (e.clientX - width / 2) * 0.001;
      pointer.targetY = (e.clientY - height / 2) * 0.001;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.targetX = (e.touches[0].clientX - width / 2) * 0.0015;
        pointer.targetY = (e.touches[0].clientY - height / 2) * 0.0015;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // 3D Icosahedron geometry definition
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

    // Responsive satellite 3D cubes and diamonds
    const satellites = Array.from({ length: 6 }).map((_, i) => ({
      orbitRadiusBase: 150 + i * 35,
      orbitSpeed: 0.007 * (i % 2 === 0 ? 1 : -1) * (1 + i * 0.1),
      angle: (i * Math.PI * 2) / 6,
      yOffset: Math.sin(i) * 65,
      size: 11 + (i % 3) * 4,
      rotX: Math.random() * Math.PI,
      rotY: Math.random() * Math.PI,
      color: i % 3 === 0 ? '#f59e0b' : i % 3 === 1 ? '#38bdf8' : '#ec4899',
      isDiamond: i % 2 === 1
    }));

    // Particles with responsive density
    const isSmallScreen = width < 768;
    const particleCount = isSmallScreen ? 60 : (variant === 'hero' ? 130 : 75);
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * 1100 + 100,
      size: Math.random() * 1.8 + 0.8,
      speedZ: Math.random() * 1.2 + 0.4,
      color: Math.random() > 0.6 ? '#a855f7' : Math.random() > 0.3 ? '#06b6d4' : '#ec4899'
    }));

    const focalLength = 460;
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

      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Deep cyber glow backdrop
      const radialGlow = ctx.createRadialGradient(
        width / 2, height / 2, 20,
        width / 2, height / 2, Math.max(width, height) * 0.65
      );
      radialGlow.addColorStop(0, 'rgba(88, 28, 135, 0.22)');
      radialGlow.addColorStop(0.4, 'rgba(14, 116, 144, 0.12)');
      radialGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Perspective Cyber Grid Floor
      gridOffset = (gridOffset + 0.6) % 35;
      const gridY = height * 0.78;
      const horizon = height * 0.52;

      ctx.save();
      ctx.lineWidth = 1;

      for (let z = 30 + gridOffset; z < 450; z += 35) {
        const factor = (z / 450) ** 2;
        const lineY = horizon + (gridY - horizon) * factor;
        const alpha = Math.min(0.22, factor * 0.35);
        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, lineY);
        ctx.lineTo(width, lineY);
        ctx.stroke();
      }

      const vanishingX = width / 2 + pointer.x * 200;
      const colStep = width < 640 ? 60 : 90;
      for (let x = -width; x < width * 2; x += colStep) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
        ctx.beginPath();
        ctx.moveTo(vanishingX, horizon);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.restore();

      // 3D Particles
      particles.forEach((p) => {
        p.z -= p.speedZ;
        if (p.z <= 0) {
          p.z = 1100;
          p.x = (Math.random() - 0.5) * 1400;
          p.y = (Math.random() - 0.5) * 1400;
        }

        const rot = rotate3D(p.x, p.y, p.z, pointer.y * 0.5, pointer.x * 0.5, 0);
        const proj = project(rot[0], rot[1], rot[2]);

        if (proj) {
          const alpha = Math.min(1, Math.max(0.1, (1100 - p.z) / 900));
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, p.size * proj.scale, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });

      // Adaptive Scale for 3D Icosahedron Core
      const mobile = width < 640;
      const tablet = width >= 640 && width < 1024;
      const mainScale = mobile ? (variant === 'hero' ? 75 : 60) : tablet ? 105 : (variant === 'hero' ? 135 : 90);
      const centerZ = mobile ? 180 : 130;
      const centerYOffset = mobile ? -20 : -35;

      mainRotX += 0.005 + pointer.y * 0.01;
      mainRotY += 0.008 + pointer.x * 0.01;
      mainRotZ += 0.003;

      const projectedVertices = rawVertices.map(([x, y, z]) => {
        const [rx, ry, rz] = rotate3D(
          x * mainScale,
          y * mainScale,
          z * mainScale,
          mainRotX,
          mainRotY,
          mainRotZ
        );
        return {
          coords: [rx, ry + centerYOffset, rz + centerZ],
          proj: project(rx, ry + centerYOffset, rz + centerZ)
        };
      });

      // Wireframe Edges
      ctx.save();
      edges.forEach(([i1, i2]) => {
        const v1 = projectedVertices[i1];
        const v2 = projectedVertices[i2];
        if (!v1.proj || !v2.proj) return;

        const avgZ = (v1.coords[2] + v2.coords[2]) / 2;
        const alpha = Math.min(0.85, Math.max(0.15, (400 - avgZ) / 300));

        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = 1.6 * ((v1.proj.scale + v2.proj.scale) / 2);
        ctx.beginPath();
        ctx.moveTo(v1.proj.x, v1.proj.y);
        ctx.lineTo(v2.proj.x, v2.proj.y);
        ctx.stroke();
      });

      // Glowing Vertices
      projectedVertices.forEach((v) => {
        if (!v.proj) return;
        ctx.beginPath();
        ctx.arc(v.proj.x, v.proj.y, (mobile ? 2 : 2.8) * v.proj.scale, 0, Math.PI * 2);
        ctx.fillStyle = '#ec4899';
        ctx.shadowBlur = mobile ? 6 : 10;
        ctx.shadowColor = '#ec4899';
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      ctx.restore();

      // Orbiting Satellites
      satellites.forEach((sat) => {
        sat.angle += sat.orbitSpeed;
        const radius = mobile ? sat.orbitRadiusBase * 0.6 : sat.orbitRadiusBase;
        const satX = Math.cos(sat.angle) * radius;
        const satZ = Math.sin(sat.angle) * radius + centerZ;
        const satY = sat.yOffset + Math.sin(sat.angle * 2) * 15 + centerYOffset;

        const s = mobile ? sat.size * 0.75 : sat.size;
        
        let shapeVertices;
        let shapeEdges;

        if (sat.isDiamond) {
          // 3D Octahedron (Diamond)
          shapeVertices = [
            [0, -s * 1.35, 0], [0, s * 1.35, 0],
            [-s, 0, 0], [s, 0, 0],
            [0, 0, -s], [0, 0, s]
          ];
          shapeEdges = [
            [0, 2], [0, 3], [0, 4], [0, 5],
            [1, 2], [1, 3], [1, 4], [1, 5],
            [2, 4], [4, 3], [3, 5], [5, 2]
          ];
        } else {
          // 3D Cube
          shapeVertices = [
            [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
            [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]
          ];
          shapeEdges = [
            [0,1],[1,2],[2,3],[3,0],
            [4,5],[5,6],[6,7],[7,4],
            [0,4],[1,5],[2,6],[3,7]
          ];
        }

        sat.rotX += 0.015;
        sat.rotY += 0.015;

        const transformed = shapeVertices.map(([cx, cy, cz]) => {
          const [rx, ry, rz] = rotate3D(cx, cy, cz, sat.rotX, sat.rotY, 0);
          return project(rx + satX, ry + satY, rz + satZ);
        });

        ctx.strokeStyle = sat.color;
        ctx.lineWidth = 1.2;
        shapeEdges.forEach(([c1, c2]) => {
          const p1 = transformed[c1];
          const p2 = transformed[c2];
          if (p1 && p2) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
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
      className={`fixed inset-0 pointer-events-none z-0 ${className}`}
      style={{ opacity: 0.95 }}
    />
  );
}
