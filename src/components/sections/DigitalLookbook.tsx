'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MessageCircle, CheckCircle2, X } from 'lucide-react';
import { LookbookItem } from '@/types';
import { LOOKBOOK_ITEMS } from '@/data/lookbook';
import { getWhatsAppLookbookUrl } from '@/data/business';

export function DigitalLookbook() {
  const [selectedLook, setSelectedLook] = useState<LookbookItem | null>(null);

  const look1 = LOOKBOOK_ITEMS[0];
  const look2 = LOOKBOOK_ITEMS[1];

  if (!look1 || !look2) return null;

  return (
    <section id="lookbook" className="w-full bg-neutral-900 select-none overflow-hidden p-0 m-0">
      {/* 2-Column Seamless Bento Grid with 0 Gap and 0 Padding */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 p-0 m-0">
        {/* =========================================================================
            LOOK 01 BENTO IMAGES (RAW, UNFILTERED, NO OVERLAYS)
           ========================================================================= */}
        <div className="flex flex-col gap-0 p-0 m-0">
          {/* Main Large Image */}
          <button
            type="button"
            className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-900 group cursor-pointer text-left"
            onClick={() => setSelectedLook(look1)}
            aria-label={`View the look: ${look1.title}`}
          >
            <Image
              src={look1.mainImage}
              alt={`${look1.title} - Clubhouse Lookbook`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute left-5 right-5 bottom-5 sm:left-8 sm:bottom-8 z-10 text-white">
              <span className="block text-[11px] uppercase font-mono tracking-[0.2em] text-white/75 mb-1.5">
                {look1.collection}
              </span>
              <span className="block text-xl sm:text-3xl font-bold tracking-tight leading-tight">{look1.title}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider border-b border-white/60 pb-0.5 group-hover:border-white">
                View the look
              </span>
            </div>
          </button>

          {/* Supporting 2 Images */}
          {look1.secondaryImage && (
            <div className="grid grid-cols-2 gap-0 p-0 m-0">
              <div
                className="relative aspect-[4/3] overflow-hidden bg-neutral-900 group cursor-pointer"
                onClick={() => setSelectedLook(look1)}
              >
                <Image
                  src={look1.secondaryImage}
                  alt={`${look1.title} angle detail`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              {look1.detailImage && (
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-neutral-900 group cursor-pointer"
                  onClick={() => setSelectedLook(look1)}
                >
                  <Image
                    src={look1.detailImage}
                    alt={`${look1.title} fabric texture`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* =========================================================================
            LOOK 02 BENTO IMAGES (RAW, UNFILTERED, NO OVERLAYS)
           ========================================================================= */}
        <div className="flex flex-col gap-0 p-0 m-0">
          {/* Main Large Image */}
          <button
            type="button"
            className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-900 group cursor-pointer text-left"
            onClick={() => setSelectedLook(look2)}
            aria-label={`View the look: ${look2.title}`}
          >
            <Image
              src={look2.mainImage}
              alt={`${look2.title} - Clubhouse Lookbook`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute left-5 right-5 bottom-5 sm:left-8 sm:bottom-8 z-10 text-white">
              <span className="block text-[11px] uppercase font-mono tracking-[0.2em] text-white/75 mb-1.5">
                {look2.collection}
              </span>
              <span className="block text-xl sm:text-3xl font-bold tracking-tight leading-tight">{look2.title}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider border-b border-white/60 pb-0.5 group-hover:border-white">
                View the look
              </span>
            </div>
          </button>

          {/* Supporting 2 Images */}
          {look2.secondaryImage && (
            <div className="grid grid-cols-2 gap-0 p-0 m-0">
              <div
                className="relative aspect-[4/3] overflow-hidden bg-neutral-900 group cursor-pointer"
                onClick={() => setSelectedLook(look2)}
              >
                <Image
                  src={look2.secondaryImage}
                  alt={`${look2.title} angle detail`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              {look2.detailImage && (
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-neutral-900 group cursor-pointer"
                  onClick={() => setSelectedLook(look2)}
                >
                  <Image
                    src={look2.detailImage}
                    alt={`${look2.title} fabric texture`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedLook && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedLook(null)}
        >
          <div
            className="bg-white text-neutral-900 max-w-2xl w-full rounded-xs overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 border border-neutral-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-neutral-900">
              <Image
                src={selectedLook.mainImage}
                alt={selectedLook.title}
                fill
                className="object-cover object-top"
              />
              <button
                onClick={() => setSelectedLook(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-lg cursor-pointer hover:bg-neutral-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-500 font-semibold">
                {selectedLook.collection} · {selectedLook.season}
              </span>
              <h3 className="text-2xl font-bold text-neutral-950 mt-1">
                {selectedLook.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 leading-relaxed">
                {selectedLook.description}
              </p>

              {/* Styling Notes */}
              {selectedLook.stylingNotes && selectedLook.stylingNotes.length > 0 && (
                <div className="mt-5 pt-4 border-t border-neutral-100">
                  <span className="text-xs uppercase font-mono tracking-wider font-semibold text-neutral-900 block mb-2.5">
                    Styling Notes
                  </span>
                  <ul className="space-y-2">
                    {selectedLook.stylingNotes.map((note, noteIdx) => (
                      <li
                        key={noteIdx}
                        className="flex items-start gap-2 text-xs text-neutral-600 font-light"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900 shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-neutral-200">
                <a
                  href={getWhatsAppLookbookUrl(selectedLook.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs uppercase tracking-wider font-semibold py-3 px-6 rounded-full shadow-sm flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  Ask Availability on WhatsApp
                </a>
                <button
                  onClick={() => setSelectedLook(null)}
                  className="text-xs font-semibold uppercase text-neutral-600 hover:text-black cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
