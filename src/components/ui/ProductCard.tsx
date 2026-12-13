'use client';

import React from 'react';
import Image from 'next/image';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { Product } from '@/types';
import { getWhatsAppProductUrl } from '@/data/business';
import { Badge } from './Badge';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = getWhatsAppProductUrl(product.name, product.categoryLabel);
  const productHref = `/product/${product.id}`;

  return (
    <div className="group flex flex-col bg-white border border-[#E6DFD3] overflow-hidden transition-all duration-500 hover:shadow-lg hover:border-[#C5A059]/50 rounded-xs">
      {/* Image Container (3:4 Ratio) */}
      <a href={productHref} className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFE6] block">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Hover Secondary Image preview if available */}
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={`${product.name} detail view`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
          />
        )}

        {/* Tag Overlay */}
        {product.tag && (
          <div className="absolute top-3 left-3 z-10">
            <Badge variant="emerald" size="sm">
              {product.tag}
            </Badge>
          </div>
        )}

        {/* WhatsApp Quick Action Button */}
        <div
          className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-colors shadow-md"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            title="Ask on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white text-white" />
          </a>
        </div>
      </a>

      {/* Content */}
      <div className="flex flex-col flex-grow p-4 sm:p-5 bg-white justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] uppercase tracking-widest text-[#828E87] font-semibold">
              {product.categoryLabel}
            </span>
            <span className="text-[10px] tracking-wider text-[#144A37] bg-[#ECF5F1] px-2 py-0.5 rounded-xs font-medium">
              {product.collection}
            </span>
          </div>

          <a href={productHref} className="block group/link">
            <h3 className="text-base sm:text-lg font-serif-editorial font-normal text-[#131B17] line-clamp-1 group-hover/link:text-[#144A37] transition-colors">
              {product.name}
            </h3>
          </a>

          {product.hindiName && (
            <span className="text-xs font-devanagari text-[#828E87] line-clamp-1 mt-0.5 block">
              {product.hindiName}
            </span>
          )}

          <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-[#F4EFE6] text-xs text-[#525D57]">
            <span className="text-[#828E87]">Sizes:</span>
            <span className="font-medium text-[#131B17]">
              {product.sizes.slice(0, 3).join(', ')}
              {product.sizes.length > 3 ? ` +${product.sizes.length - 3}` : ''}
            </span>
          </div>
        </div>

        {/* Bottom Minimal Row */}
        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#F4EFE6]">
          <span className="text-[11px] text-[#144A37] font-medium tracking-wide">
            {product.priceNote || 'In-store price'}
          </span>
          <a
            href={productHref}
            className="w-6 h-6 rounded-full bg-[#FAF8F5] group-hover:bg-[#144A37] text-[#131B17] group-hover:text-white flex items-center justify-center transition-colors border border-[#E6DFD3]"
            aria-label={`View ${product.name}`}
          >
            <ArrowUpRight className="w-3 h-3 group-hover:text-[#DFC794] transition-colors" />
          </a>
        </div>
      </div>
    </div>
  );
}
