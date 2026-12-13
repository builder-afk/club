'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  Check,
  Lock,
} from 'lucide-react';
import { STORE_DATA, getWhatsAppGeneralUrl } from '@/data/business';
import { useStore } from '@/context/StoreContext';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { addLead } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      addLead({
        type: 'newsletter',
        contact: email.trim(),
        message: 'Subscribed via footer newsletter banner',
      });
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800 pt-16 pb-24 md:pb-16 select-none">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-neutral-800">
          {/* Brand & Editorial Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <Link
              href="/"
              className="font-bold text-2xl tracking-tighter text-white flex items-center gap-1"
            >
              <span>Clubhouse</span>
              <span className="text-[10px] align-super text-neutral-400 font-mono -mt-2">®</span>
            </Link>

            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed max-w-sm">
              Fashion, variety and trusted quality. Discover contemporary styles, festive ethnic wear, tailored menswear, and everyday essentials.
            </p>
          </div>

          {/* Quick Categories Column (2 cols) */}
          <div className="lg:col-span-2 flex flex-col space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-neutral-300">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <Link href="/collections?dept=women" className="hover:text-white transition-colors">
                  Women&apos;s Festive & Ethnic
                </Link>
              </li>
              <li>
                <Link href="/collections?dept=men" className="hover:text-white transition-colors">
                  Menswear & Casuals
                </Link>
              </li>
              <li>
                <Link href="/kids" className="hover:text-white transition-colors">
                  Kids Collection
                </Link>
              </li>
              <li>
                <Link href="/collections?collection=the-festive-edit" className="hover:text-white transition-colors">
                  The Festive Edit
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-white transition-colors">
                  Shop All 40 Styles
                </Link>
              </li>
            </ul>
          </div>

          {/* Experience Column (2 cols) */}
          <div className="lg:col-span-2 flex flex-col space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-neutral-300">
              Experience
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <Link href="/#lookbook" className="hover:text-white transition-colors">
                  Digital Lookbook
                </Link>
              </li>
              <li>
                <Link href="/#occasion-lifestyle-videos" className="hover:text-white transition-colors">
                  Motion Lookbook
                </Link>
              </li>
              <li>
                <Link href="/#atelier" className="hover:text-white transition-colors">
                  Design Atelier
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-neutral-300">
              Stay Connected
            </h4>
            <p className="text-xs text-neutral-400 font-light">
              Get notified about new seasonal arrivals and festive collection previews.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white placeholder-neutral-500 rounded-full flex-grow focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-black hover:bg-neutral-200 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
              >
                {subscribed ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>

            <div className="pt-2 flex flex-col space-y-1.5 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                <a href={`tel:${STORE_DATA.phone}`} className="hover:text-white transition-colors">
                  {STORE_DATA.displayPhone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <p>© {currentYear} Clubhouse. All rights reserved.</p>
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <a
              href={getWhatsAppGeneralUrl('Footer Support')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1 text-[#25D366]"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp Support</span>
            </a>
            <span>•</span>
            <Link
              href="/admin"
              className="hover:text-white transition-colors flex items-center gap-1 text-neutral-500 hover:text-neutral-300 group"
              title="Restricted Staff & Admin Portal"
            >
              <Lock className="w-3 h-3 text-neutral-500 group-hover:text-amber-400 transition-colors" />
              <span className="text-[11px] uppercase tracking-wider">Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
