'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '@/data/collections';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';

export function CollectionExplorer() {
  const scrollToNewArrivals = () => {
    const el = document.getElementById('new-arrivals');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="collections" className="py-16 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Occasion & Lifestyle"
          title="Collections for Every Occasion."
          hindiTitle="हर अवसर के लिए विशेष संग्रह"
          description="Whether dressing for an auspicious family pooja, a cousin’s wedding reception, or everyday refinement, explore designs curated by occasion."
        />

        {/* Collection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              onClick={scrollToNewArrivals}
              className="group relative flex flex-col bg-white border border-[#E6DFD3] overflow-hidden rounded-xs cursor-pointer shadow-xs hover:shadow-xl transition-all duration-500 hover:border-[#C5A059]/60"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131B17]">
                <Image
                  src={col.image}
                  alt={`${col.title} - Clubhouse`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {col.badge && (
                  <div className="absolute top-3 left-3 z-10">
                    <Badge variant="emerald" size="sm">
                      {col.badge}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Text Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-xl font-serif-editorial text-[#131B17] font-normal group-hover:text-[#144A37] transition-colors">
                      {col.title}
                    </h3>
                    <div className="w-7 h-7 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#131B17] group-hover:bg-[#144A37] group-hover:text-white transition-colors shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {col.hindiTitle && (
                    <span className="text-xs font-devanagari text-[#828E87] block mb-2">
                      {col.hindiTitle}
                    </span>
                  )}

                  <p className="text-xs font-medium text-[#144A37] tracking-wide mb-2">
                    {col.tagline}
                  </p>

                  <p className="text-xs text-[#525D57] font-light leading-relaxed line-clamp-2">
                    {col.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F4EFE6] flex items-center justify-between text-[11px] text-[#828E87]">
                  <span>Curated for Our Shoppers</span>
                  <span className="text-[#131B17] font-medium group-hover:text-[#C5A059]">
                    Explore Styles →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
