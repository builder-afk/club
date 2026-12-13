'use client';

import React from 'react';
import Link from 'next/link';
import { RefreshCw, ShieldCheck, Sparkles, MapPin, ArrowUpRight } from 'lucide-react';

export function TrustStrip() {
  const trustSignals = [
    {
      icon: <RefreshCw className="w-4 h-4 text-neutral-900" />,
      title: '30-Day Easy Exchange',
      subtitle: 'Exchange in store, no fuss',
      detail: 'Bring it back with the tag on and swap for your size',
      badge: 'Hassle-free',
      link: '/collections',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-neutral-900" />,
      title: 'Fabric Quality Promise',
      subtitle: 'Zero Color-Bleed Weaves',
      detail: 'Pure Chanderi, wild Tussar, European flax & cotton mulmul',
      badge: 'Tested & Inspected',
      link: '/collections',
    },
    {
      icon: <Sparkles className="w-4 h-4 text-neutral-900" />,
      title: 'Complete Fashion Range',
      subtitle: 'Ethnic, Menswear, Co-ords & Kids',
      detail: 'Festive edits, everyday co-ords & celebratory silhouettes',
      badge: '40+ Styles',
      link: '/collections',
    },
    {
      icon: <MapPin className="w-4 h-4 text-neutral-900" />,
      title: 'In-Store Trial & Fitting',
      subtitle: 'Try before you buy',
      detail: 'Open daily from 10:30 AM with on-spot trial rooms',
      badge: 'Open daily',
      link: '/collections',
    },
  ];

  return (
    <section id="trust-strip" aria-label="Why shop with Clubhouse" className="bg-white border-b border-neutral-200 py-6 sm:py-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {trustSignals.map((signal, idx) => (
            <Link
              key={idx}
              href={signal.link}
              {...(signal.link.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              className="group snap-start shrink-0 w-[78%] sm:w-auto flex flex-col justify-between p-4 sm:p-5 bg-neutral-50/70 hover:bg-white border border-neutral-200 rounded-xs hover:shadow-md transition-all duration-300 relative"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                  {signal.icon}
                </div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-700 bg-white border border-neutral-200 px-2.5 py-0.5 rounded-full">
                  {signal.badge}
                </span>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-semibold tracking-tight text-neutral-950 flex items-center justify-between">
                  <span>{signal.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-neutral-900" />
                </h4>
                <p className="text-[11px] font-medium text-neutral-600 mt-0.5">
                  {signal.subtitle}
                </p>
                <p className="text-[11px] text-neutral-500 font-light mt-1 line-clamp-1">
                  {signal.detail}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
