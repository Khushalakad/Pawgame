'use client';

import React, { useRef, useState } from 'react';

/**
 * Mobile-safe 3D Perspective Tilt Card with holographic specular sheen.
 */
export default function Card3D({
  children,
  className = '',
  maxTilt = 8,
  overflowHidden = true,
  customStyle = null
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)'
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    // Only apply tilt on pointer devices that support hover (desktops / laptops)
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`,
      transition: 'transform 0.08s ease-out'
    });

    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.22
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)'
    });
    setGlarePos(prev => ({ ...prev, opacity: 0 }));
  };

  const hasCustomBg = className.includes('bg-') || Boolean(customStyle?.background);
  const noBorder = className.includes('border-0') || className.includes('border-none');
  const hasCustomBorder = noBorder || className.includes('border-') || Boolean(customStyle?.borderColor);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={customStyle ? { ...customStyle, ...style } : style}
      className={`relative ${overflowHidden ? 'overflow-hidden' : ''} rounded-[26px] ${
        noBorder ? '' : 'border-2'
      } ${hasCustomBorder ? '' : 'border-amber-400/50'} ${
        hasCustomBg ? '' : 'bg-[#003c3b]/90 backdrop-blur-xl'
      } shadow-2xl transition-all ${className}`}
    >
      {/* 567SLOTS Golden Specular Glare Layer */}
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 340px at ${glarePos.x}% ${glarePos.y}%, rgba(251, 191, 36, ${glarePos.opacity * 0.85}), transparent 70%)`
        }}
      />
      {children}
    </div>
  );
}
