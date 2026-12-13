'use client';

import React, { useState, useEffect, useRef } from 'react';
import { HomeSectionHeader } from '@/components/ui/HomeSectionHeader';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MoodItem {
  id: string;
  headline: string;
  subline: string;
  image: string;
  link: string;
  alt: string;
  textColor?: string;
  subtextColor?: string;
}

const MOODS: MoodItem[] = [
  {
    id: 'luxury',
    headline: 'LUXURY',
    subline: 'REFINED',
    image: '/photo/photo-06-linen-yuxus.jpeg',
    link: '/collections?dept=men',
    alt: 'Luxury Refined - Clubhouse',
    textColor: 'text-white/90',
    subtextColor: 'text-white',
  },
  {
    id: 'athleisure',
    headline: 'ATHLEISURE',
    subline: 'FITS',
    image: '/photo/photo-04-gullyside.jpeg',
    link: '/collections?dept=men',
    alt: 'Athleisure Fits - Clubhouse',
    textColor: 'text-stone-200/90',
    subtextColor: 'text-white',
  },
  {
    id: 'summer',
    headline: 'SUMMER',
    subline: 'ESCAPE',
    image: '/photo/photo-09-sail-tee-1.jpeg',
    link: '/collections',
    alt: 'Summer Escape - Clubhouse',
    textColor: 'text-[#6EA8C2]/90',
    subtextColor: 'text-white',
  },
  {
    id: 'basics',
    headline: 'BASICS',
    subline: 'DAILY',
    image: '/photo/photo-12-fall-to-rise.jpeg',
    link: '/collections',
    alt: 'Basics Daily - Clubhouse',
    textColor: 'text-stone-300/85',
    subtextColor: 'text-white',
  },
  {
    id: 'streetwear',
    headline: 'STREETWEAR',
    subline: 'BOLD',
    image: '/photo/photo-08-streetwear-red.jpeg',
    link: '/collections',
    alt: 'Streetwear Bold - Clubhouse',
    textColor: 'text-red-400/90',
    subtextColor: 'text-white',
  },
  {
    id: 'winter',
    headline: 'WINTER',
    subline: 'COZY',
    image: '/photo/photo-01-winter-story.jpeg',
    link: '/collections',
    alt: 'A Winter Story - Clubhouse',
    textColor: 'text-[#DFC794]/90',
    subtextColor: 'text-white',
  },
  {
    id: 'urban',
    headline: 'CONCRETE',
    subline: 'DREAMS',
    image: '/photo/photo-07-monoic-concrete.jpeg',
    link: '/collections',
    alt: 'Concrete Dreams - Clubhouse',
    textColor: 'text-stone-100/90',
    subtextColor: 'text-white',
  },
  {
    id: 'editorial',
    headline: 'ARCHIVE',
    subline: 'EDITION',
    image: '/photo/photo-17-merch-design.jpeg',
    link: '/collections',
    alt: 'Archive Edition - Clubhouse',
    textColor: 'text-[#DFC794]/90',
    subtextColor: 'text-white',
  },
];

export function MatchTheMood() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardWidthPercent, setCardWidthPercent] = useState(33.333);

  // Responsive column step calculation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardWidthPercent(88); // 1 card visible on mobile
      } else if (window.innerWidth < 1024) {
        setCardWidthPercent(48); // 2 cards visible on tablet
      } else {
        setCardWidthPercent(32.5); // 3 cards visible on desktop (matching reference screenshot)
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 2.5 Second Automatic Sliding Loop
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MOODS.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + MOODS.length) % MOODS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % MOODS.length);
  };

  // Repeated list for continuous carousel wrapping
  const allMoods = [...MOODS, ...MOODS, ...MOODS];

  return (
    <section
      className="py-16 sm:py-24 bg-white text-neutral-900 overflow-hidden relative select-none border-b border-neutral-200"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeader
          eyebrow="Dress for the moment"
          title="Match the mood"
          description="Curated looks for every moment, mood and season."
        />

        {/* 2.5s Motion Carousel Track */}
        <div className="relative overflow-hidden group/track">
          {/* Cards Flex Container */}
          <div
            className="flex transition-transform duration-700 ease-out gap-4 sm:gap-6"
            style={{
              transform: `translateX(-${currentIndex * (cardWidthPercent + 1.5)}%)`,
            }}
          >
            {allMoods.map((mood, idx) => (
              <Link
                key={`${mood.id}-${idx}`}
                href={mood.link}
                className="w-[88%] sm:w-[48%] lg:w-[32.2%] shrink-0 relative aspect-[4/5] bg-neutral-100 overflow-hidden block group"
              >
                {/* Background Lifestyle Image */}
                <Image
                  src={mood.image}
                  alt={mood.alt}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 48vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Soft Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

                {/* Big Bold Embossed Headline at Top */}
                <div className="absolute top-5 left-5 right-5 z-10 pointer-events-none">
                  <h3
                    className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-none ${
                      mood.textColor || 'text-white/85'
                    }`}
                  >
                    {mood.headline}
                  </h3>
                  <span
                    className={`text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase block mt-1 ${
                      mood.subtextColor || 'text-white'
                    }`}
                  >
                    {mood.subline}
                  </span>
                </div>

                {/* Bottom Center "EXPLORE NOW" Box Button (Exact match to reference screenshot) */}
                <div className="absolute bottom-6 left-0 right-0 z-10 flex justify-center">
                  <span className="inline-block px-5 py-2 border border-white text-white text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur-xs group-hover:bg-white group-hover:text-black transition-all duration-300 shadow-md">
                    EXPLORE NOW
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-900 flex items-center justify-center shadow-lg transition-all opacity-0 group-hover/track:opacity-100 hover:scale-105 cursor-pointer"
            aria-label="Previous mood"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-900 flex items-center justify-center shadow-lg transition-all opacity-0 group-hover/track:opacity-100 hover:scale-105 cursor-pointer"
            aria-label="Next mood"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {MOODS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i
                  ? 'w-8 bg-neutral-900'
                  : 'w-2 bg-neutral-300 hover:bg-neutral-500'
              }`}
              aria-label={`Go to mood ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
