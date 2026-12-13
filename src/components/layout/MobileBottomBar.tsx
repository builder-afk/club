'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { STORE_DATA, getWhatsAppGeneralUrl } from '@/data/business';

export function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-neutral-200 py-2 px-3 shadow-2xl safe-area-bottom select-none">
      <div className="grid grid-cols-3 gap-1.5">
        {/* Collections */}
        <Link
          href="/collections"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xs bg-neutral-50 text-neutral-900 hover:bg-neutral-100 transition-all text-center active:scale-95 border border-neutral-200"
          aria-label="Explore Collections"
        >
          <Sparkles className="w-4 h-4 text-neutral-900 mb-0.5" />
          <span className="text-[9.5px] font-semibold uppercase tracking-wider">
            Shop
          </span>
        </Link>

        {/* Call Store */}
        <a
          href={`tel:${STORE_DATA.phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xs bg-neutral-50 text-neutral-900 hover:bg-neutral-100 transition-all text-center active:scale-95 border border-neutral-200"
          aria-label="Call Clubhouse store"
        >
          <Phone className="w-4 h-4 text-neutral-900 mb-0.5" />
          <span className="text-[9.5px] font-semibold uppercase tracking-wider">
            Call
          </span>
        </a>

        {/* WhatsApp Inquiry */}
        <a
          href={getWhatsAppGeneralUrl('Mobile Bottom Bar Direct Inquiry')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xs bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-all text-center active:scale-95 shadow-sm"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 fill-white text-white mb-0.5" />
          <span className="text-[9.5px] font-bold uppercase tracking-wider">
            WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
