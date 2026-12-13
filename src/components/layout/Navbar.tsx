'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { STORE_DATA, getWhatsAppGeneralUrl } from '@/data/business';
import { useBagCount } from '@/lib/shopper';

export function Navbar() {
  const bagCount = useBagCount();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Shop', href: '/collections' },
    { label: 'Menswear', href: '/mens' },
    { label: 'Womenswear', href: '/womens' },
    { label: 'Kidswear', href: '/kids' },
    { label: 'Collections', href: '/collections' },
    { label: 'Sneakers', href: '/sneakers' },
    { label: 'Try-on', href: '/try-on' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xs py-3 border-b border-neutral-200 text-neutral-900'
            : 'bg-white py-4 border-b border-neutral-200 text-neutral-900'
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* LEFT: Brand Logo (Exact match to Nude Project typography style) */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="font-bold text-xl sm:text-2xl tracking-tighter text-neutral-950 flex items-center gap-1 group"
            >
              <span>Clubhouse</span>
              <span className="text-[10px] align-super text-neutral-400 font-mono -mt-2">®</span>
            </Link>

            {/* Desktop Nav Links (Left-aligned next to logo) */}
            <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-xs font-semibold text-neutral-700 uppercase tracking-wider">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-black transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-black hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* RIGHT: Search, User, Wishlist, Bag Icons */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Search Trigger */}
            <Link
              href="/collections"
              className="hidden md:flex items-center gap-1.5 text-xs text-neutral-600 hover:text-black transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 text-neutral-700" />
              <span className="font-medium tracking-wide">Search</span>
            </Link>

            {/* User Icon */}
            <Link
              href="/account"
              className="hidden sm:block text-neutral-700 hover:text-black transition-colors"
              aria-label="Account"
            >
              <User className="w-4 h-4" />
            </Link>

            {/* Wishlist Heart */}
            <Link
              href="/collections"
              className="text-neutral-700 hover:text-black transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
            </Link>

            {/* Shopping Bag with Cart Count Badge */}
            <Link
              href="/bag"
              className="text-neutral-900 hover:text-black transition-colors flex items-center gap-1.5"
              aria-label="Bag"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-black text-white text-[9px] font-bold flex items-center justify-center">
                  {bagCount}
                </span>
              </div>
            </Link>

            {/* WhatsApp Quick Link */}
            <a
              href={getWhatsAppGeneralUrl('Online Store Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex lg:hidden xl:flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 text-neutral-900 hover:text-black cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-4/5 max-w-sm h-full bg-white p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <div className="font-bold text-lg tracking-tight">
                  Clubhouse
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-neutral-700"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="py-6 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm uppercase tracking-wider font-semibold text-neutral-800 py-2 border-b border-neutral-100"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-neutral-200">
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 border border-neutral-300 text-neutral-900 text-xs font-semibold uppercase tracking-wider py-3 rounded-full"
              >
                <User className="w-4 h-4" />
                My account / Log in
              </Link>
              <a
                href={getWhatsAppGeneralUrl('Mobile Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                Chat on WhatsApp
              </a>
              <p className="text-[11px] text-center text-neutral-500">
                We’re real people. We reply. We care.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
