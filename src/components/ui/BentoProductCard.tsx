'use client';

import React from 'react';
import Image from 'next/image';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { Product } from '@/types';
import { getWhatsAppProductUrl } from '@/data/business';
import { Badge } from './Badge';

export type BentoCardVariant = 'large-featured' | 'wide' | 'tall' | 'standard';

export interface BentoProductCardProps {
  product: Product;
  variant?: BentoCardVariant;
  onQuickView?: (product: Product) => void;
}

export function BentoProductCard({
  product,
  variant = 'standard',
  onQuickView,
}: BentoProductCardProps) {
  const whatsappUrl = getWhatsAppProductUrl(product.name, product.categoryLabel);
  const productHref = `/product/${product.id}`;

  // 1. LARGE FEATURED BENTO CARD (2 cols x 2 rows)
  if (variant === 'large-featured') {
    return (
      <div className="group relative col-span-1 sm:col-span-2 lg:col-span-2 sm:row-span-2 bg-[#0D3325] text-[#FAF8F5] rounded-xs border border-[#164735] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:border-[#C5A059]/80">
        {/* Top Image Hero with soft dark luxury gradient */}
        <a href={productHref} className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-[#09241A] block">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 50vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0D3325] via-transparent to-black/20" />

          {/* Badges Overlay */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            {product.tag && (
              <Badge variant="gold" size="md">
                {product.tag}
              </Badge>
            )}
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#FAF8F5] bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/20">
              Spotlight
            </span>
          </div>

          {/* Color Palette Dots */}
          {product.colors && product.colors.length > 0 && (
            <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/50 backdrop-blur-xs px-2.5 py-1.5 rounded-xs border border-white/20">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-white/60 shadow-xs"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}

          {/* WhatsApp Floating Action */}
          <div
            className="absolute bottom-4 right-4 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center w-10 h-10 rounded-xs bg-[#25D366] hover:bg-[#1EBE5D] text-white transition-colors shadow-lg"
              title="Enquire on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>
          </div>
        </a>

        {/* Editorial Content Container */}
        <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow bg-[#0D3325] border-t border-[#164735]">
          <div>
            <div className="flex items-center justify-between text-xs text-[#C5A059] uppercase tracking-widest font-semibold mb-1.5">
              <span>{product.categoryLabel}</span>
              <span className="text-[11px] text-[#DCD4C7]/70 font-normal">{product.season}</span>
            </div>

            <a href={productHref} className="block group/link">
              <h3 className="text-xl sm:text-2xl font-serif-editorial text-[#FAF8F5] font-normal group-hover/link:text-[#C5A059] transition-colors leading-snug">
                {product.name}
              </h3>
            </a>

            {product.hindiName && (
              <p className="text-sm font-devanagari text-[#C5A059] mt-1">
                {product.hindiName}
              </p>
            )}

            <p className="text-xs sm:text-sm text-[#DCD4C7] font-light line-clamp-2 mt-2.5 leading-relaxed">
              {product.description}
            </p>

            {/* Quick Details Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
              <span className="px-2.5 py-1 rounded-xs bg-white/5 border border-white/10 text-[#DCD4C7] text-[11px]">
                Fabric: <strong className="text-white font-medium">{product.fabric}</strong>
              </span>
              <span className="px-2.5 py-1 rounded-xs bg-white/5 border border-white/10 text-[#DCD4C7] text-[11px]">
                Fit: <strong className="text-white font-medium">{product.fit}</strong>
              </span>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-[#A3B2AA]">
              Sizes: <strong className="text-white font-medium">{product.sizes.join(', ')}</strong>
            </span>

            <a
              href={productHref}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#0D3325] text-[#FAF8F5] flex items-center justify-center transition-colors border border-white/20"
              aria-label="View product"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // 2. WIDE LANDSCAPE BENTO CARD (2 cols x 1 row)
  if (variant === 'wide') {
    return (
      <div className="group relative col-span-1 sm:col-span-2 lg:col-span-2 bg-white rounded-xs border border-[#E6DFD3] overflow-hidden flex flex-col sm:flex-row transition-all duration-500 hover:shadow-xl hover:border-[#C5A059]/60">
        {/* Left Visual Half */}
        <a href={productHref} className="relative w-full sm:w-5/12 h-[220px] sm:h-auto overflow-hidden bg-[#F4EFE6] shrink-0 block">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {product.tag && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant="emerald" size="sm">
                {product.tag}
              </Badge>
            </div>
          )}
        </a>

        {/* Right Details Half */}
        <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow bg-white">
          <div>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#828E87] font-semibold mb-1">
              <span>{product.categoryLabel}</span>
              <span className="text-[#144A37] bg-[#ECF5F1] px-2 py-0.5 rounded-xs font-medium">{product.collection}</span>
            </div>

            <a href={productHref} className="block group/link">
              <h3 className="text-lg font-serif-editorial text-[#131B17] font-normal group-hover/link:text-[#144A37] transition-colors leading-snug line-clamp-2">
                {product.name}
              </h3>
            </a>

            {product.hindiName && (
              <span className="text-xs font-devanagari text-[#828E87] block mt-0.5">
                {product.hindiName}
              </span>
            )}

            <p className="text-xs text-[#525D57] font-light line-clamp-2 mt-2 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#525D57]">
              <span className="text-[#828E87]">Sizes:</span>
              <span className="font-semibold text-[#131B17]">{product.sizes.slice(0, 3).join(', ')}</span>
              {product.sizes.length > 3 && (
                <span className="text-[11px] text-[#828E87]">+{product.sizes.length - 3} more</span>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#F4EFE6] flex items-center justify-between">
            <span className="text-xs text-[#828E87]">{product.priceNote || 'In-store collection'}</span>

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-[#25D366]/10 hover:bg-[#25D366] text-[#1EBE5D] hover:text-white flex items-center justify-center transition-colors"
                title="Enquire on WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
              </a>

              <a
                href={productHref}
                className="w-7 h-7 rounded-full bg-[#FAF8F5] group-hover:bg-[#144A37] text-[#131B17] group-hover:text-white flex items-center justify-center transition-colors border border-[#E6DFD3]"
                aria-label="View product details"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. TALL PORTRAIT BENTO CARD (1 col x 2 rows)
  if (variant === 'tall') {
    return (
      <div className="group relative col-span-1 sm:row-span-2 bg-[#0D3325] text-[#FAF8F5] rounded-xs border border-[#164735] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:border-[#C5A059]/70">
        {/* Full Bleed Portrait Image with Gradient */}
        <a href={productHref} className="relative w-full h-[380px] sm:h-[420px] overflow-hidden bg-[#09241A] block">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0D3325] via-[#0D3325]/20 to-black/30" />

          {product.tag && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant="gold" size="sm">
                {product.tag}
              </Badge>
            </div>
          )}

          {/* Color pills top right */}
          {product.colors && product.colors.length > 0 && (
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-xs px-2 py-1 rounded-xs">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  className="w-2.5 h-2.5 rounded-full border border-white/40"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </a>

        {/* Content Box */}
        <div className="p-5 flex flex-col justify-between flex-grow bg-[#0D3325] border-t border-[#164735]">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold mb-1">
              {product.categoryLabel}
            </div>

            <a href={productHref} className="block group/link">
              <h3 className="text-base sm:text-lg font-serif-editorial text-[#FAF8F5] font-normal line-clamp-2 group-hover/link:text-[#C5A059] transition-colors leading-snug">
                {product.name}
              </h3>
            </a>

            {product.hindiName && (
              <span className="text-xs font-devanagari text-[#DCD4C7]/80 line-clamp-1 mt-0.5 block">
                {product.hindiName}
              </span>
            )}

            <div className="mt-2.5 text-xs text-[#DCD4C7]/70 line-clamp-2 font-light">
              {product.description}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-[#A3B2AA]">{product.sizes.length} Sizes</span>

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1EBE5D] transition-colors shadow-md"
                title="WhatsApp Enquiry"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
              </a>

              <a
                href={productHref}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#0D3325] text-white flex items-center justify-center transition-colors border border-white/20"
                aria-label="View product details"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. STANDARD BENTO CARD (1 col x 1 row)
  return (
    <div className="group relative col-span-1 bg-white rounded-xs border border-[#E6DFD3] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-lg hover:border-[#C5A059]/50">
      {/* 4:5 Aspect Image */}
      <a href={productHref} className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4EFE6] block">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={`${product.name} detail`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
          />
        )}

        {product.tag && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <Badge variant="emerald" size="sm">
              {product.tag}
            </Badge>
          </div>
        )}

        {/* Color Swatch Dots on standard card */}
        {product.colors && product.colors.length > 0 && (
          <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 bg-black/40 backdrop-blur-xs px-1.5 py-1 rounded-xs">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                className="w-2 h-2 rounded-full border border-white/50"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}
      </a>

      {/* Content */}
      <div className="p-4 sm:p-4.5 flex flex-col justify-between flex-grow bg-white">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#828E87] font-semibold mb-1">
            <span>{product.categoryLabel}</span>
            <span className="text-[#144A37] font-medium truncate max-w-[120px]">{product.collection}</span>
          </div>

          <a href={productHref} className="block group/link">
            <h3 className="text-sm sm:text-base font-serif-editorial text-[#131B17] font-normal line-clamp-1 group-hover/link:text-[#144A37] transition-colors">
              {product.name}
            </h3>
          </a>

          {product.hindiName && (
            <span className="text-[11px] font-devanagari text-[#828E87] line-clamp-1 mt-0.5 block">
              {product.hindiName}
            </span>
          )}
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#F4EFE6] flex items-center justify-between text-[11px]">
          <span className="text-[#828E87]">
            {product.sizes.length} Sizes
          </span>
          <a
            href={productHref}
            className="w-6 h-6 rounded-full bg-[#FAF8F5] group-hover:bg-[#144A37] text-[#131B17] group-hover:text-white flex items-center justify-center transition-colors border border-[#E6DFD3]"
            aria-label="View product details"
          >
            <ArrowUpRight className="w-3 h-3 group-hover:text-[#DFC794] transition-colors" />
          </a>
        </div>
      </div>
    </div>
  );
}
