'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, MessageCircle, CheckCircle2 } from 'lucide-react';
import { getWhatsAppGeneralUrl } from '@/data/business';

export function CategoryExplorer() {
  return (
    <section id="categories" className="py-20 sm:py-28 bg-white border-b border-neutral-200 select-none">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Modern Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-neutral-200">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.2em] text-neutral-500 block mb-2">
              DEPARTMENTS · EXPLORE BY CATEGORY
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 leading-none">
              Explore Collections
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 max-w-xl leading-relaxed">
              Curated ready-to-wear, handloom ethnics, tailored menswear, comfortable kidswear, and contemporary essentials.
            </p>
          </div>

          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-neutral-900 hover:text-black group"
          >
            <span>View All Departments</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Modern Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* 01. Bento Block: Large Featured (Women's Festive & Ethnic) */}
          <Link
            href="/collections?dept=women"
            className="group relative md:col-span-2 md:row-span-2 min-h-[380px] sm:min-h-[480px] rounded-xs overflow-hidden bg-neutral-900 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between p-6 sm:p-8 block"
          >
            <Image
              src="/photo/photo-02-collections.jpeg"
              alt="Women's Ethnic Fashion Collection"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-mono uppercase tracking-wider">
                Flagship Edit
              </span>
              <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            <div className="relative z-10 mt-auto">
              <span className="text-xs uppercase font-mono tracking-[0.2em] text-neutral-300 block mb-1">
                40+ Curated Styles
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Women&apos;s Festive & Ethnic
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed mt-2 max-w-lg">
                Pure Chanderi silks, scalloped organza drapes, hand-embroidered angrakhas, and bespoke bridal wedding ensembles.
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-white/20">
                {['Pure Chanderi', 'Banarasi Zari', 'Lakhnavi Shadow', 'Scalloped Dupattas'].map((pill) => (
                  <span
                    key={pill}
                    className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-xs text-[10.5px] text-white border border-white/20"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </Link>

          {/* 02. Bento Block: Tailored Menswear & Linen */}
          <Link
            href="/collections?dept=men"
            className="group relative min-h-[240px] sm:min-h-[260px] rounded-xs overflow-hidden bg-neutral-900 hover:shadow-xl transition-all duration-500 flex flex-col justify-between p-5 sm:p-6 block"
          >
            <Image
              src="/photo/photo-06-linen-yuxus.jpeg"
              alt="Menswear & Linen Collection"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase text-white bg-black/50 px-2.5 py-1 rounded-full border border-white/20">
                Menswear
              </span>
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            <div className="relative z-10">
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-300 block">
                European Flax & Formals
              </span>
              <h4 className="text-xl font-bold text-white">
                Menswear & Linen
              </h4>
              <p className="text-[11px] text-neutral-300 font-light mt-1 line-clamp-1">
                Mandarin linen shirts, bundi jackets & tailored kurtas
              </p>
            </div>
          </Link>

          {/* 03. Bento Block: Quality Guarantee Micro-Widget */}
          <div className="relative min-h-[240px] sm:min-h-[260px] rounded-xs overflow-hidden border border-neutral-200 bg-neutral-50 text-neutral-900 hover:shadow-lg transition-all duration-300 flex flex-col justify-between p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600 bg-white border border-neutral-200 px-2.5 py-0.5 rounded-full">
                Inspection Spec
              </span>
            </div>

            <div>
              <h4 className="text-lg font-bold text-neutral-950 leading-snug">
                Fabric Integrity Promise
              </h4>
              <ul className="mt-2 space-y-1.5 text-[11px] text-neutral-600 font-light">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-neutral-900 shrink-0" />
                  <span>Zero color-bleed tested weaves</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-neutral-900 shrink-0" />
                  <span>Soft pure cotton inner linings</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-neutral-900 shrink-0" />
                  <span>On-spot trial & fitting support</span>
                </li>
              </ul>
            </div>

            <Link
              href="/collections"
              className="text-[11px] font-semibold text-neutral-900 hover:underline flex items-center gap-1 mt-2"
            >
              Browse 40 Verified Styles →
            </Link>
          </div>

          {/* 04. Bento Block: Contemporary Western & Co-ords */}
          <Link
            href="/collections?collection=casual-and-weekend"
            className="group relative min-h-[240px] sm:min-h-[260px] rounded-xs overflow-hidden bg-neutral-900 hover:shadow-xl transition-all duration-500 flex flex-col justify-between p-5 sm:p-6 block"
          >
            <Image
              src="/photo/photo-09-sail-tee-1.jpeg"
              alt="Contemporary Western Collection"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase text-white bg-black/50 px-2.5 py-1 rounded-full border border-white/20">
                Western
              </span>
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            <div className="relative z-10">
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-300 block">
                Modern Silhouette
              </span>
              <h4 className="text-xl font-bold text-white">
                Contemporary Western
              </h4>
              <p className="text-[11px] text-neutral-300 font-light mt-1 line-clamp-1">
                Tiered dresses, tailored co-ords & weekend layers
              </p>
            </div>
          </Link>

          {/* 05. Bento Block: Kids Celebration & Comfort */}
          <Link
            href="/collections?dept=kids"
            className="group relative min-h-[240px] sm:min-h-[260px] rounded-xs overflow-hidden bg-neutral-900 hover:shadow-xl transition-all duration-500 flex flex-col justify-between p-5 sm:p-6 block"
          >
            <Image
              src="/photo/photo-12-fall-to-rise.jpeg"
              alt="Kids Festive Collection"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase text-white bg-black/50 px-2.5 py-1 rounded-full border border-white/20">
                Kids Wear
              </span>
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>

            <div className="relative z-10">
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-300 block">
                Ages 2Y to 14Y
              </span>
              <h4 className="text-xl font-bold text-white">
                Kids Collection
              </h4>
              <p className="text-[11px] text-neutral-300 font-light mt-1 line-clamp-1">
                Soft lining lehengas, sherwanis & comfy casuals
              </p>
            </div>
          </Link>

          {/* 06. Bento Block: WhatsApp Concierge Widget */}
          <div className="relative md:col-span-2 rounded-xs overflow-hidden border border-neutral-200 bg-neutral-950 text-white shadow-md flex flex-col sm:flex-row items-center justify-between p-6 sm:p-7 gap-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-[#25D366] fill-[#25D366]" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block">
                  Concierge Support
                </span>
                <h4 className="text-lg font-bold text-white mt-0.5">
                  Looking for a specific outfit?
                </h4>
                <p className="text-xs text-neutral-400 font-light mt-1 max-w-sm">
                  Send us a photo on WhatsApp. Our team checks real-time rack availability in store.
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppGeneralUrl('Concierge Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 rounded-full transition-all shadow-sm"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
