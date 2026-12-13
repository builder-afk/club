'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';

export function AnnouncementBar() {
  const { announcements } = useStore();
  const displayItems = announcements.length > 0 ? announcements : ['Visit Our Showroom'];

  return (
    <aside
      aria-label="Store Announcement"
      className="bg-[#F6F4F0] text-neutral-800 border-b border-neutral-200 text-[11px] font-medium py-1.5 overflow-hidden select-none whitespace-nowrap"
    >
      <div className="flex items-center gap-8 animate-marquee">
        {[...displayItems, ...displayItems, ...displayItems].map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-8 shrink-0">
            <span className="tracking-wide">{item}</span>
            <span className="text-neutral-400">•</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
