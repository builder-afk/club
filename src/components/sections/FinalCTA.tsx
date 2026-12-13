'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, MapPin, ArrowRight } from 'lucide-react';
import { getWhatsAppGeneralUrl } from '@/data/business';

export function FinalCTA() {
  return (
    <section className="relative py-24 sm:py-32 bg-neutral-950 text-white overflow-hidden select-none border-t border-neutral-900">
      {/* Background Editorial Visual */}
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="/photo/photo-02-collections.jpeg"
          alt="Clubhouse Final Call to Action"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <span className="text-xs uppercase font-mono tracking-[0.25em] text-neutral-400 font-semibold mb-6">
          CLUBHOUSE
        </span>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight uppercase leading-[1.05] max-w-3xl text-white">
          Your Next Look Is Waiting
        </h2>

        <div className="w-16 h-[1.5px] bg-white/40 my-6" />

        <p className="text-sm sm:text-lg text-neutral-300 font-light max-w-xl leading-relaxed mb-10">
          “Explore the collection online. Then come see what feels right.”
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/collections"
            className="w-full sm:w-auto bg-white hover:bg-neutral-200 text-black text-xs sm:text-sm font-semibold uppercase tracking-wider px-8 py-3.5 rounded-full transition-all shadow-md text-center"
          >
            Explore Collection
          </Link>

          <a
            href={getWhatsAppGeneralUrl('Final CTA Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-8 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md transition-all text-center"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Final Brand Sign-off */}
        <div className="mt-16 pt-10 border-t border-neutral-800 w-full max-w-md">
          <p className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-neutral-400">
            SEE IT. FEEL IT. MAKE IT YOURS.
          </p>
        </div>
      </div>
    </section>
  );
}
