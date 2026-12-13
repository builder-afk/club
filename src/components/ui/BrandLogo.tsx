'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'dark' | 'light' | 'gold' | 'monogram';
  size?: 'sm' | 'md' | 'lg';
  showBilingual?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'dark',
  size = 'md',
  showBilingual = true,
  className = '',
}: BrandLogoProps) {
  // Color tokens based on variant
  const isLight = variant === 'light';
  const primaryTextColor = isLight ? 'text-[#FAF8F5]' : 'text-[#131B17]';
  const goldAccentColor = 'text-[#C5A059]';
  const crestStroke = isLight ? '#DFC794' : '#967538';
  const crestFill = isLight ? 'rgba(197, 160, 89, 0.12)' : 'rgba(197, 160, 89, 0.08)';

  // Size scaling
  const monogramSize = size === 'sm' ? 32 : size === 'lg' ? 48 : 38;
  const titleSize =
    size === 'sm'
      ? 'text-lg sm:text-xl'
      : size === 'lg'
      ? 'text-2xl sm:text-3xl md:text-4xl'
      : 'text-xl sm:text-2xl';

  const devanagariSize = size === 'sm' ? 'text-[9.5px]' : size === 'lg' ? 'text-xs' : 'text-[10.5px]';

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 sm:gap-3 group select-none transition-all duration-300 ${className}`}
      aria-label="Clubhouse Home"
    >
      {/* Bespoke Royal Heritage Monogram Emblem */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          width={monogramSize}
          height={monogramSize}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transform transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-1"
        >
          {/* Subtle Outer Glowing Gradient Ring */}
          <circle
            cx="22"
            cy="22"
            r="20"
            stroke="url(#goldGradient)"
            strokeWidth="0.8"
            strokeDasharray="2 3"
            className="opacity-60"
          />

          {/* Octagonal Filigree Crest Frame */}
          <path
            d="M22 2L36 7.8V21.5C36 30.5 29.8 38.5 22 41.5C14.2 38.5 8 30.5 8 21.5V7.8L22 2Z"
            fill={crestFill}
            stroke="url(#goldGradient)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Inner Inset Shield Border */}
          <path
            d="M22 5.5L33.5 10.3V21.2C33.5 28.5 28.5 35 22 37.8C15.5 35 10.5 28.5 10.5 21.2V10.3L22 5.5Z"
            stroke={crestStroke}
            strokeWidth="0.6"
            strokeOpacity="0.5"
            fill="none"
          />

          {/* Royal Crown Finial */}
          <path
            d="M17 12L19.5 14.5L22 11L24.5 14.5L27 12V16.5H17V12Z"
            fill="url(#goldGradient)"
            opacity="0.9"
          />
          <circle cx="17" cy="11.5" r="0.7" fill="#C5A059" />
          <circle cx="22" cy="10" r="0.8" fill="#C5A059" />
          <circle cx="27" cy="11.5" r="0.7" fill="#C5A059" />

          {/* Elegant Artisanal 'K' & 'G' Monogram Letterforms */}
          {/* Vertical Stem of K */}
          <line
            x1="18.5"
            y1="19"
            x2="18.5"
            y2="31"
            stroke="url(#goldGradient)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Serif Foot and Head */}
          <line x1="17" y1="19" x2="20" y2="19" stroke="url(#goldGradient)" strokeWidth="0.8" strokeLinecap="round" />
          <line x1="17" y1="31" x2="20" y2="31" stroke="url(#goldGradient)" strokeWidth="0.8" strokeLinecap="round" />

          {/* Upper Arm of K */}
          <path
            d="M18.5 25L24 19.5"
            stroke="url(#goldGradient)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Lower Arm of K blending into G curvature */}
          <path
            d="M21 23L25.5 31"
            stroke="url(#goldGradient)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Distinctive G Curve and Crossbar */}
          <path
            d="M26 22.5C25.5 21 23.5 20.5 22 21C20 21.6 19.5 23.5 19.5 25.5C19.5 28 21 30 23.8 30C26.5 30 27.5 28.2 27.5 26.5H24"
            stroke={crestStroke}
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.75"
          />

          {/* Central Star Diamond Accent */}
          <polygon
            points="22,33.5 22.6,34.5 23.8,34.5 22.8,35.2 23.2,36.4 22,35.6 20.8,36.4 21.2,35.2 20.2,34.5 21.4,34.5"
            fill="url(#goldGradient)"
            opacity="0.85"
          />

          {/* Definition Gradients */}
          <defs>
            <linearGradient id="goldGradient" x1="8" y1="2" x2="36" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DFC794" />
              <stop offset="0.4" stopColor="#C5A059" />
              <stop offset="0.7" stopColor="#DFC794" />
              <stop offset="1" stopColor="#967538" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typographic Wordmark Architecture */}
      <div className="flex flex-col justify-center">
        {/* Primary Wordmark */}
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className={`font-serif-editorial ${titleSize} font-normal tracking-[0.16em] uppercase ${primaryTextColor} group-hover:text-[#144A37] transition-colors duration-300`}
          >
            Clubhouse
          </span>
         
        </div>

        {/* Subtitle & Heritage Lockup */}
        <div className="flex items-center gap-1.5 mt-1 leading-none">

          {showBilingual && (
            <>
              <span className={`text-[7px] ${goldAccentColor} opacity-70`}>◆</span>
              <span
                className={`font-devanagari ${devanagariSize} ${isLight ? 'text-[#DCD4C7]/90' : 'text-[#144A37]'} font-medium tracking-wide`}
              >
                क्लबहाउस
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
