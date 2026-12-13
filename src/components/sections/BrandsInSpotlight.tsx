'use client';

import React from 'react';
import Link from 'next/link';
import { HomeSectionHeader } from '@/components/ui/HomeSectionHeader';
import Image from 'next/image';
import { BRANDS } from '@/data/brands';

export function BrandsInSpotlight() {
  return (
    <section
      id="brands-spotlight"
      className="py-16 sm:py-24 bg-white border-b border-neutral-100 select-none"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeader
          eyebrow="Curated labels"
          title="Shop by brand"
          action={{ href: '/collections', label: 'View all' }}
        />

        {/* 2-Row Clean Circular Brands Grid (8 columns on desktop, 4 on mobile) */}
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-y-7 sm:gap-y-9 md:gap-y-10 gap-x-3 sm:gap-x-6 lg:gap-x-8 justify-items-center">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              href={`/collections?brand=${brand.slug}`}
              className="group flex flex-col items-center cursor-pointer text-center transition-transform"
              title={`Shop ${brand.name}`}
            >
              {/* Pure Circular Image Container - No greyscale, no overlay, no text on it */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36 rounded-full overflow-hidden bg-neutral-100 shadow-xs group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 112px, 144px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Clean Label Underneath (Matching reference style) */}
              <span className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] font-medium text-neutral-800 group-hover:text-black transition-colors whitespace-nowrap">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
