'use client';

import React from 'react';
import CyberScene3D from '@/components/CyberScene3D';
import AuthPortal from '@/components/AuthPortal';

export default function SignupPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 text-slate-100 overflow-hidden bg-[#09332f]">
      {/* 3D Realtime Canvas Engine */}
      <CyberScene3D variant="auth" />
      <AuthPortal initialMode="signup" redirectOnSuccess />
    </div>
  );
}
