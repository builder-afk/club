'use client';

import React from 'react';
import { Eye, MessageCircle, ShieldCheck } from 'lucide-react';
import { HomeSectionHeader } from '@/components/ui/HomeSectionHeader';
import { getWhatsAppGeneralUrl } from '@/data/business';

export function PriceConfidence() {
  const confidencePillars = [
    {
      icon: <Eye className="w-5 h-5 text-neutral-900" />,
      title: 'Explore Before You Visit',
      desc: 'Browse our digital lookbook and category curations from home so you know exactly which styles align with your wardrobe goals.',
    },
    {
      icon: <MessageCircle className="w-5 h-5 text-[#25D366]" />,
      title: 'Instant WhatsApp Inquiries',
      desc: 'Ask about price ranges, fabric composition, and size options over WhatsApp before you visit.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-neutral-900" />,
      title: 'Fabric Longevity & Value',
      desc: 'Every garment is selected for stitch durability, colorfast dyes, and breathable linings — ensuring lasting value well beyond first wear.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-neutral-200 select-none">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeader
          eyebrow="Before you visit"
          title="Know what you’re looking for"
          description="Browse styles at home, ask about price and size on WhatsApp, then try everything on in store."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {confidencePillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 bg-neutral-50 border border-neutral-200 rounded-xs flex flex-col"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center mb-5">
                  {pillar.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp Pre-Visit Help Banner */}
        <div className="mt-8 sm:mt-12 p-6 sm:p-8 bg-neutral-950 text-white rounded-xs flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6 text-[#25D366] fill-[#25D366]" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Want to confirm price & stock before heading out?
              </h4>
              <p className="text-xs sm:text-sm text-neutral-400 font-light">
                Message our store team directly with any garment name or screenshot.
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppGeneralUrl('Price & Stock Inquiry before visiting')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-full md:w-auto text-center bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded-full shadow-sm"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
