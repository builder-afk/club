'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface SneakerCategoryItem {
  id: string;
  label: string;
  image: string;
  filterType: string;
}

export const SNEAKER_CATEGORIES: SneakerCategoryItem[] = [
  {
    id: 'men-footwear',
    label: 'MEN FOOTWEAR',
    image: '/sneakers/nike-air-street-icon.jpg',
    filterType: 'men',
  },
  {
    id: 'women-footwear',
    label: 'WOMEN FOOTWEAR',
    image: '/sneakers/puma-speedcat-elevated.jpg',
    filterType: 'women',
  },
  {
    id: 'low-tops',
    label: 'ALL LOW TOPS',
    image: '/sneakers/onitsuka-tiger-mexico-66.jpg',
    filterType: 'low-tops',
  },
  {
    id: 'high-tops',
    label: 'ALL HIGH TOPS',
    image: '/sneakers/street-culture-low-10.jpg',
    filterType: 'high-tops',
  },
  {
    id: 'midtops',
    label: 'ALL MIDTOPS',
    image: '/sneakers/new-balance-vibrant-low.jpg',
    filterType: 'midtops',
  },
  {
    id: 'official-collabs',
    label: 'OFFICIAL COLLABS',
    image: '/sneakers/wales-bonner-adidas-samba.jpg',
    filterType: 'official-collabs',
  },
];

interface SneakersCategoryGridProps {
  onSelectCategory?: (filterType: string) => void;
  activeFilter?: string;
}

export function SneakersCategoryGrid({ onSelectCategory, activeFilter }: SneakersCategoryGridProps) {
  const handleClick = (e: React.MouseEvent, filterType: string) => {
    if (onSelectCategory) {
      e.preventDefault();
      onSelectCategory(filterType);
      const gridElem = document.getElementById('sneakers-product-grid');
      if (gridElem) {
        gridElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section className="bg-white py-8 sm:py-14">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-6 sm:mb-10">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-neutral-900 uppercase">
            Shop By Category
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 tracking-wide">
            Curated footwear edits for every profile
          </p>
        </div>

        {/* 3x2 Category Grid matching reference */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {SNEAKER_CATEGORIES.map((cat) => {
            const isSelected = activeFilter === cat.filterType;

            return (
              <Link
                key={cat.id}
                href={`/sneakers?type=${cat.filterType}#sneakers-product-grid`}
                onClick={(e) => handleClick(e, cat.filterType)}
                className={`group flex flex-col cursor-pointer transition-all ${
                  isSelected ? 'scale-[1.01]' : ''
                }`}
              >
                {/* Image Card on clean neutral background */}
                <div
                  className={`relative aspect-[11/10] w-full overflow-hidden bg-[#f4f4f4] rounded-sm transition-all duration-300 ${
                    isSelected ? 'ring-2 ring-neutral-900 ring-offset-2' : 'group-hover:shadow-md'
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </div>

                {/* Label matching reference: bold uppercase with letter-spacing */}
                <h3 className="mt-3 sm:mt-4 text-[11px] sm:text-[13px] font-extrabold tracking-[0.14em] text-neutral-900 uppercase transition-colors group-hover:text-neutral-600">
                  {cat.label}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
