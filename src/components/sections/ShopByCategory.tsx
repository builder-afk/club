'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { HomeSectionHeader } from '@/components/ui/HomeSectionHeader';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CategoryItem {
  id: string;
  title: string;
  badge?: string;
  image: string;
  href: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-shirts',
    title: 'SHIRTS',
    image: '/categories/cat_shirts.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-trousers',
    title: 'TROUSERS',
    image: '/categories/cat_trousers.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-tshirts',
    title: 'T-SHIRTS',
    image: '/categories/cat_tshirts.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-jeans',
    title: 'JEANS',
    image: '/categories/cat_jeans.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-cargos',
    title: 'CARGOS',
    image: '/categories/cat_cargos.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-polos',
    title: 'POLOS',
    image: '/categories/cat_polos.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-outerwear',
    title: 'OUTERWEAR',
    image: '/categories/cat_outerwear.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-plussize',
    title: 'PLUS SIZE',
    badge: '3XL TO 6XL',
    image: '/categories/cat_plussize.jpg',
    href: '/collections?dept=men',
  },
  {
    id: 'cat-sneakers',
    title: 'SNEAKERS',
    image: '/categories/cat_sneakers.jpg',
    href: '/collections?category=sneakers',
  },
];

export function ShopByCategory() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 340;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="shop-by-category"
      className="py-16 sm:py-24 bg-white border-b border-neutral-100 select-none overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeader
          eyebrow="Find your fit"
          title="Shop by category"
          action={{ href: '/collections', label: 'Shop all' }}
        />

        {/* Categories Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="flex items-start gap-8 sm:gap-10 md:gap-12 lg:gap-14 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 pt-1 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group flex flex-col items-center flex-shrink-0 cursor-pointer snap-start transition-transform duration-300 w-[180px] sm:w-[220px] md:w-[240px]"
              title={`Shop ${cat.title}`}
            >
              {/* Category Name ABOVE the image */}
              <div className="flex items-center justify-center gap-1.5 mb-5 sm:mb-6 min-h-[32px] text-center">
                <h3 className="text-base sm:text-lg font-bold tracking-wider text-neutral-950 group-hover:text-[#E05A38] uppercase transition-colors">
                  {cat.title}
                </h3>
                {cat.badge && (
                  <span className="text-[10px] sm:text-[11px] font-semibold text-[#E05A38] border border-[#E05A38]/50 px-2 py-0.5 rounded-full uppercase tracking-tight shrink-0">
                    {cat.badge}
                  </span>
                )}
              </div>

              {/* Floating Apparel Image on Pure White Background */}
              <div className="relative w-full h-[220px] sm:h-[260px] md:h-[280px] flex items-center justify-center overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, 240px"
                  className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-108"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Scroll arrows (the "Shop all" link sits in the header) */}
        <div className="mt-6 sm:mt-8 flex items-center justify-end">
          {/* Desktop Arrow Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:text-black hover:border-black disabled:opacity-20 disabled:cursor-not-allowed transition-all"
              aria-label="Previous categories"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:text-black hover:border-black disabled:opacity-20 disabled:cursor-not-allowed transition-all"
              aria-label="Next categories"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
