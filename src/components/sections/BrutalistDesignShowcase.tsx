'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { HomeSectionHeader } from '@/components/ui/HomeSectionHeader';
import { PRODUCTS, getProductPriceInfo } from '@/data/products';

interface DesignArtifact {
  id: string;
  productId: string;
  code: string;
  title: string;
  hindiTitle: string;
  category: string;
  fabricSpec: string;
  silhouette: string;
  year: string;
  image: string;
  accentColor: string;
  rotation: string;
  stampText: string;
}

const DESIGN_ARTIFACTS: DesignArtifact[] = [
  {
    id: 'art-01',
    productId: 'prod-01',
    code: 'KG-ARCH_01',
    title: 'Zari Chanderi Silk Suit',
    hindiTitle: 'शाही चंदेरी ज़री सूट',
    category: 'Occasion Ethnic',
    fabricSpec: '100% Pure Chanderi Silk + Organza',
    silhouette: 'Sculpted Asymmetric A-Line',
    year: 'EDITION 2026',
    image: '/photo/photo-06-linen-yuxus.jpeg',
    accentColor: '#0A0A0A',
    rotation: '-rotate-1',
    stampText: 'ATELIER SPEC 01',
  },
  {
    id: 'art-02',
    productId: 'prod-02',
    code: 'KG-ARCH_02',
    title: 'Raw Flax Linen Mandarin',
    hindiTitle: 'प्योर लिनन मंदारिन शर्ट',
    category: 'Menswear Minimal',
    fabricSpec: 'European Long-Staple Flax',
    silhouette: 'Relaxed Tailored Box Cut',
    year: 'CORE PERMANENT',
    image: '/photo/photo-04-gullyside.jpeg',
    accentColor: '#0A0A0A',
    rotation: 'rotate-1',
    stampText: '100% PURE FLAX',
  },
  {
    id: 'art-03',
    productId: 'prod-14',
    code: 'KG-ARCH_03',
    title: 'Lakhnavi Shadow Chikankari',
    hindiTitle: 'लखनवी शैडो चिकनकारी',
    category: 'Artisanal Needlework',
    fabricSpec: 'Pure Georgette & Hand-Tied Zari',
    silhouette: 'Cascading Flared Anarkali',
    year: 'HERITAGE ARCHIVE',
    image: '/photo/photo-14-editorial-18.jpeg',
    accentColor: '#0A0A0A',
    rotation: '-rotate-1',
    stampText: 'AWADH HANDLOOM',
  },
  {
    id: 'art-04',
    productId: 'prod-19',
    code: 'KG-ARCH_04',
    title: 'Handloom Tussar Silk Saree',
    hindiTitle: 'तसर सिल्क हथकरघा साड़ी',
    category: 'Classic Drapes',
    fabricSpec: 'Wild Tussar Silk with Zari Border',
    silhouette: 'Traditional 6.3m Drape',
    year: 'AUTHENTIC WEAVE',
    image: '/photo/photo-04-gullyside.jpeg',
    accentColor: '#0A0A0A',
    rotation: 'rotate-1',
    stampText: 'ZERO COLOR BLEED',
  },
  {
    id: 'art-05',
    productId: 'prod-04',
    code: 'KG-ARCH_05',
    title: 'Velvet Bundi Nehru Jacket',
    hindiTitle: 'रॉयल वेलवेट नेहरू जैकेट',
    category: 'Bespoke Layering',
    fabricSpec: 'Micro-Velvet with Antique Buttons',
    silhouette: 'Sharp Structured Waistcoat',
    year: 'WINTER FESTIVE',
    image: '/photo/photo-09-sail-tee-1.jpeg',
    accentColor: '#0A0A0A',
    rotation: '-rotate-1',
    stampText: 'BESPOKE TAILORING',
  },
  {
    id: 'art-06',
    productId: 'prod-20',
    code: 'KG-ARCH_06',
    title: 'Mirror Georgette Sangeet Set',
    hindiTitle: 'मिरर वर्क जॉर्जेट लहंगा सेट',
    category: 'Wedding Festive',
    fabricSpec: 'Mirror Embellished Georgette',
    silhouette: 'High-Volume Flared Skirt',
    year: 'SANGEET 2026',
    image: '/photo/photo-08-streetwear-red.jpeg',
    accentColor: '#0A0A0A',
    rotation: 'rotate-1',
    stampText: 'CRAFT VERIFIED',
  },
];

export function BrutalistDesignShowcase() {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate list to create seamless infinity loop
  const infiniteArtifacts = [...DESIGN_ARTIFACTS, ...DESIGN_ARTIFACTS, ...DESIGN_ARTIFACTS];

  return (
    <section id="atelier" className="pb-16 sm:pb-24 bg-white text-neutral-900 border-b border-neutral-200 relative overflow-hidden select-none">
      {/* Top Running Ribbon Ticker */}
      <div className="w-full bg-neutral-950 text-white py-2.5 overflow-hidden mb-12 sm:mb-16">
        <div className="flex w-max animate-marquee-left whitespace-nowrap text-xs font-mono tracking-[0.2em] uppercase">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="flex items-center gap-6 px-4">
              <span className="text-white font-bold">CLUBHOUSE DESIGN ATELIER</span>
              <span className="text-neutral-400">•</span>
              <span className="text-neutral-300">100% PURE HANDLOOM & CHANDERI</span>
              <span className="text-neutral-400">•</span>
              <span className="text-white">ASYMMETRIC SILHOUETTES</span>
              <span className="text-neutral-400">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <HomeSectionHeader
          eyebrow="Most loved in store"
          title="Bestsellers"
          action={{ href: '/collections', label: 'Shop all' }}
          className="mb-6 sm:mb-8"
        />
      </div>

      {/* Main Asymmetrical Infinity Loop Track */}
      <div
        className="w-full relative py-4 overflow-hidden pause-on-hover"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex gap-5 sm:gap-8 w-max animate-marquee-left motion-reduce:animate-none px-4">
          {infiniteArtifacts.map((artifact, index) => {
            const productHref = `/product/${artifact.productId}`;
            const product = PRODUCTS.find((p) => p.id === artifact.productId);
            const price = product ? getProductPriceInfo(product).price : null;
            const title = product?.name ?? artifact.title;
            const image = product?.images?.[0] ?? artifact.image;

            return (
              <a
                key={`${artifact.id}-${index}`}
                href={productHref}
                className={`w-[280px] sm:w-[320px] shrink-0 bg-neutral-50/60 hover:bg-white border border-neutral-200 p-4 sm:p-5 rounded-xs hover:shadow-xl transition-all duration-500 transform ${artifact.rotation} hover:rotate-0 hover:-translate-y-2 cursor-pointer relative group flex flex-col justify-between block`}
              >
                {/* Card Header Bar */}
                <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-neutral-200 text-[10px] uppercase font-mono text-neutral-500">
                  <span className="font-semibold text-neutral-900 bg-white px-2 py-0.5 rounded-xs border border-neutral-200">
                    {artifact.code}
                  </span>
                  <span className="text-neutral-700 font-medium">
                    {product?.tag ?? artifact.stampText}
                  </span>
                </div>

                {/* Card Image Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xs bg-neutral-900">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="320px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Soft Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Year Tag on Image */}
                  <div className="absolute bottom-2.5 left-2.5 z-10">
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-white bg-black/70 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/20">
                      {product?.collection ?? artifact.year}
                    </span>
                  </div>
                </div>

                {/* Card Meta & Spec Details */}
                <div className="mt-4 pt-3 border-t border-neutral-200 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-neutral-500 mb-1">
                      <span className="uppercase tracking-wider font-medium">{product?.categoryLabel ?? artifact.category}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-neutral-950 group-hover:text-neutral-700 transition-colors leading-snug">
                      {title}
                    </h3>

                    <div className="mt-2 space-y-1 text-[11px] text-neutral-600 font-light">
                      <p className="flex items-center gap-1">
                        <strong className="font-medium text-neutral-900">Fabric:</strong>{' '}
                        <span className="line-clamp-1">{product?.fabric ?? artifact.fabricSpec}</span>
                      </p>
                      <p className="flex items-center gap-1">
                        <strong className="font-medium text-neutral-900">Cut:</strong>{' '}
                        <span className="line-clamp-1">{product?.fit ?? artifact.silhouette}</span>
                      </p>
                    </div>
                  </div>

                  {/* Minimalist Card Footer */}
                  <div className="mt-4 pt-2.5 border-t border-neutral-100 flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-950">
                      {price !== null ? `₹${price.toLocaleString('en-IN')}` : 'View piece'}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-neutral-100 group-hover:bg-black group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
