'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS, getProductPriceInfo } from '@/data/products';
import { toggleWishlist, useWishlist } from '@/lib/shopper';

export function Hero() {
  const wishlist = useWishlist();

  // Quick preview products for bottom "New In" strip
  const previewProducts = PRODUCTS.slice(0, 6);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <section className="relative w-full bg-white text-neutral-900 overflow-hidden select-none border-b border-neutral-200">
      {/* =========================================================================
          01. DUAL SPLIT-SCREEN EDITORIAL HERO (50% / 50%) - NUDE PROJECT STYLE
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full h-[650px] sm:h-[750px] lg:h-[calc(100vh-80px)] min-h-[580px] max-h-[920px] relative">
        {/* LEFT COLUMN: FLATLAY / PRODUCT PACK WITH OVERLAY */}
        <div className="relative w-full h-full overflow-hidden bg-neutral-300 group">
          <Image
            src="/photo/photo-07-monoic-concrete.jpeg"
            alt="Clubhouse New Arrivals Lifestyle Flatlay"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Subtle Contrast Gradient for Typography Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Bottom-Left Overlay Content */}
          <div className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 right-6 z-10">
            <span className="text-xs uppercase font-medium tracking-[0.2em] text-white/80 block mb-2 font-mono">
              FW 2026 COLLECTION
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none mb-6">
              New Arrivals
            </h1>

            {/* Dual Pill Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/collections"
                className="bg-white hover:bg-neutral-200 text-black text-sm font-semibold px-7 py-3.5 rounded-full transition-colors duration-200 shadow-md inline-block cursor-pointer"
              >
                Shop new arrivals
              </Link>

              <Link
                href="/womens"
                className="border border-white/70 hover:bg-white hover:text-black text-white text-sm font-semibold px-7 py-3.5 rounded-full backdrop-blur-sm transition-colors duration-200 inline-block cursor-pointer"
              >
                Shop womenswear
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FULL-BLEED EDITORIAL MODEL PHOTOGRAPHY */}
        <div className="relative w-full h-full overflow-hidden bg-neutral-800 hidden lg:block group">
          <Image
            src="/photo/photo-06-linen-yuxus.jpeg"
            alt="Clubhouse Seasonal Editorial Look"
            fill
            preload
            sizes="50vw"
            className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Subtle Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Right Bottom Badge */}
          <div className="absolute bottom-12 right-12 z-10">
            <Link
              href="/collections?dept=men"
              className="bg-white/90 hover:bg-white text-black text-xs font-semibold px-5 py-2.5 rounded-full backdrop-blur-md transition-all duration-200 shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Menswear</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          02. "NEW IN" BOTTOM PRODUCT PREVIEW STRIP (MATCHING SCREENSHOT)
         ========================================================================= */}
      <div className="w-full bg-white border-t border-neutral-200 pt-5 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase font-mono tracking-[0.2em] text-neutral-500">Just in</span>
            <Link
              href="/collections"
              className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-neutral-800 hover:text-black"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-3 gap-y-5 sm:gap-4">
            {previewProducts.map((product) => {
              const isLiked = wishlist.includes(product.id);
              const displayPrice = getProductPriceInfo(product).price;
              const imageSrc = product.images?.[0] || '/photo/photo-02-collections.jpeg';

              return (
                <div key={product.id} className="group relative flex flex-col">
                  <Link href={`/product/${product.id}`} className="flex flex-col">
                    <div className="relative aspect-[3/4] w-full bg-neutral-100 overflow-hidden mb-2 rounded-xs">
                      <Image
                        src={imageSrc}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-xs sm:text-[13px] font-medium text-neutral-800 line-clamp-1 group-hover:text-black transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-xs sm:text-[13px] font-semibold text-neutral-950 mt-0.5">
                      ₹{displayPrice.toLocaleString('en-IN')}
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={(e) => toggleLike(product.id, e)}
                    className="absolute top-1.5 right-1.5 z-10 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center text-neutral-700 hover:text-red-500 shadow-sm transition-colors cursor-pointer"
                    aria-label={isLiked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                    aria-pressed={isLiked}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'fill-transparent'}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
