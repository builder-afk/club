import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function EditorialPhilosophy() {
  return (
    <section className="relative w-full h-[520px] sm:h-[650px] lg:h-[720px] overflow-hidden select-none bg-neutral-900">
      <Image
        src="/photo/photo-01-winter-story.jpeg"
        alt="Clubhouse editorial look"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
      <div className="absolute inset-0 hidden sm:block bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-6 lg:px-8 pb-10 sm:pb-16 text-white">
          <span className="block text-[11px] uppercase font-mono tracking-[0.2em] text-white/75 mb-3">
            Clubhouse
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] max-w-3xl">
            Wear what feels like you.
          </h2>
          <p className="text-sm sm:text-base text-white/80 mt-4 max-w-md leading-relaxed">
            Try a look on virtually, then come in and feel the fabric before you decide.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href="/try-on"
              className="bg-white hover:bg-neutral-200 text-black text-sm font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Try it on
            </Link>
            <Link
              href="/collections"
              className="border border-white/70 hover:bg-white hover:text-black text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Browse collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
