/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { useSlotGame } from '@/context/SlotGameContext';

export default function SlotsFloatingDock() {
  const { setActiveModal } = useSlotGame();

  const socialLinks = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      img: '/567slots/img/wapp.png',
      action: () => window.open('https://whatsapp.com', '_blank')
    },
    {
      id: 'telegram',
      name: 'Telegram',
      img: '/567slots/img/tel.png',
      action: () => window.open('https://telegram.me', '_blank')
    },
    {
      id: 'facebook',
      name: 'Facebook',
      img: '/567slots/img/fb.png',
      action: () => window.open('https://facebook.com', '_blank')
    },
    {
      id: 'youtube',
      name: 'YouTube',
      img: '/567slots/img/ytb.png',
      action: () => window.open('https://youtube.com', '_blank')
    },
    {
      id: 'instagram',
      name: 'Instagram',
      img: '/567slots/img/ins.png',
      action: () => window.open('https://instagram.com', '_blank')
    },
    {
      id: 'livechat',
      name: 'Live Chat Support',
      img: '/567slots/img/chat2.png',
      action: () => setActiveModal('kyc')
    }
  ];

  return (
    <aside
      className="fixed right-1 sm:right-2 top-1/3 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-1.5 p-1.5 rounded-2xl bg-[#3e3e3e]/90 border border-white/20 shadow-2xl backdrop-blur-md"
      aria-label="365 SLOTS Social & Support Desk"
    >
      {socialLinks.map((link) => (
        <button
          key={link.id}
          onClick={link.action}
          className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-xl overflow-hidden hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer shadow flex items-center justify-center bg-black/30 hover:bg-black/10"
          title={link.name}
        >
          <img
            src={link.img}
            alt={link.name}
            className="h-full w-full object-contain p-0.5"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </button>
      ))}
    </aside>
  );
}
