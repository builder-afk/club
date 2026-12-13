'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Layers,
  Sparkles,
  Scissors,
  ShieldCheck,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { QUALITY_HOTSPOTS } from '@/data/qualityFeatures';
import { QualityHotspot } from '@/types';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function QualityHotspots() {
  const [activeHotspot, setActiveHotspot] = useState<QualityHotspot>(QUALITY_HOTSPOTS[0]);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Layers':
        return <Layers className="w-4 h-4" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'Scissors':
        return <Scissors className="w-4 h-4" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4" />;
      default:
        return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  return (
    <section id="quality" className="py-20 sm:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Craftsmanship & Integrity"
          title="Look Closer."
          hindiTitle="बारीकी से परखें · असली गुणवत्ता"
          description="Good style starts with good quality. We inspect fabric weave, inner linings, and seam reinforcement so your clothes feel luxurious and wear comfortably season after season."
          badge="Verified Pillar"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Macro Image with Interactive Hotspots (7 cols) */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xs bg-[#131B17] shadow-xl border border-[#E6DFD3]">
              <Image
                src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1400&auto=format&fit=crop"
                alt="Clubhouse Macro Garment Craftsmanship and Texture"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-black/20" />

              {/* Hotspot Pins */}
              {QUALITY_HOTSPOTS.map((spot) => {
                const isActive = activeHotspot.id === spot.id;

                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspot(spot)}
                    className="absolute z-20 group transform -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    aria-label={`Inspect detail: ${spot.title}`}
                  >
                    {/* Glowing outer ring */}
                    <span
                      className={`absolute -inset-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-[#144A37]/40 animate-ping'
                          : 'bg-white/30 group-hover:bg-[#C5A059]/40'
                      }`}
                    />

                    {/* Pin button */}
                    <div
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 shadow-md ${
                        isActive
                          ? 'bg-[#144A37] text-white scale-110 ring-2 ring-[#C5A059]'
                          : 'bg-white/90 text-[#131B17] group-hover:bg-[#C5A059] group-hover:text-white'
                      }`}
                    >
                      {getIcon(spot.iconName)}
                    </div>

                    {/* Mini Tooltip on hover */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden sm:group-hover:block whitespace-nowrap bg-[#131B17] text-[#FAF8F5] text-[10px] tracking-wider uppercase font-semibold px-2.5 py-1 rounded-xs shadow-lg pointer-events-none">
                      {spot.title}
                    </span>
                  </button>
                );
              })}

              {/* Visual Prompt */}
              <div className="absolute bottom-3 left-3 z-10 bg-black/70 backdrop-blur-xs text-white text-[11px] px-3 py-1.5 rounded-xs flex items-center gap-1.5 border border-white/10">
                <Info className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Tap any pin to inspect the craftsmanship</span>
              </div>
            </div>
          </div>

          {/* Hotspot Explanations & Details Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="p-6 sm:p-8 bg-white border border-[#E6DFD3] rounded-xs shadow-xs transition-all duration-300">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#144A37]/10 text-[#144A37] flex items-center justify-center">
                  {getIcon(activeHotspot.iconName)}
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[#8F7142]">
                  Feature Detail
                </span>
              </div>

              <h3 className="text-2xl font-serif-editorial text-[#131B17] font-normal mt-2">
                {activeHotspot.title}
              </h3>

              <p className="text-xs font-semibold text-[#144A37] uppercase tracking-wider mt-1">
                {activeHotspot.shortDesc}
              </p>

              <p className="text-xs sm:text-sm text-[#525D57] font-light leading-relaxed mt-4">
                {activeHotspot.fullDesc}
              </p>
            </div>

            {/* Pillar checklist */}
            <div className="grid grid-cols-2 gap-3">
              {QUALITY_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => setActiveHotspot(spot)}
                  className={`p-3.5 text-left rounded-xs border transition-all cursor-pointer ${
                    activeHotspot.id === spot.id
                      ? 'bg-[#144A37] text-[#FAF8F5] border-[#144A37] shadow-xs'
                      : 'bg-[#F4EFE6] text-[#131B17] border-[#E6DFD3] hover:border-[#C5A059]'
                  }`}
                >
                  <span className="text-xs font-semibold block line-clamp-1">
                    {spot.title}
                  </span>
                  <span
                    className={`text-[10px] block mt-0.5 line-clamp-1 ${
                      activeHotspot.id === spot.id ? 'text-[#DFC794]' : 'text-[#828E87]'
                    }`}
                  >
                    {spot.shortDesc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
