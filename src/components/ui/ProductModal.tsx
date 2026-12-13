'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, MessageCircle, MapPin, Check, Sparkles, Shirt, ShieldCheck } from 'lucide-react';
import { Product } from '@/types';
import { getWhatsAppProductUrl } from '@/data/business';
import { Button } from './Button';
import { Badge } from './Badge';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0]?.name || '');
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const whatsappUrl = getWhatsAppProductUrl(
    product.name,
    product.categoryLabel,
    selectedSize,
    selectedColor
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-black/70 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF8F5] border border-[#E6DFD3] shadow-2xl rounded-xs my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-[#131B17] hover:bg-[#144A37] hover:text-white transition-colors duration-200 shadow-md cursor-pointer"
          aria-label="Close product details modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Image Gallery Column */}
          <div className="md:col-span-6 bg-[#F4EFE6] p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E6DFD3]">
            {/* Main Image */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-white shadow-xs">
              <Image
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-all duration-500"
                preload
              />
              {product.tag && (
                <div className="absolute top-3 left-3 z-10">
                  <Badge variant="emerald" size="sm">
                    {product.tag}
                  </Badge>
                </div>
              )}
            </div>

            {/* Thumbnails if multiple images exist */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-16 h-20 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-[#144A37] opacity-100 scale-105'
                        : 'border-[#E6DFD3] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Column */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Category & Collection */}
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="gold" size="sm">
                  {product.categoryLabel}
                </Badge>
                <span className="text-xs text-[#828E87] tracking-wider uppercase">
                  {product.collection}
                </span>
              </div>

              {/* Title & Hindi Name */}
              <h2
                id="modal-product-title"
                className="text-2xl sm:text-3xl font-serif-editorial text-[#131B17] font-normal leading-tight"
              >
                {product.name}
              </h2>
              {product.hindiName && (
                <p className="text-sm font-devanagari text-[#828E87] mt-1">
                  {product.hindiName}
                </p>
              )}

              {/* Price Note & In-Store Notice */}
              <div className="flex items-center gap-2 mt-3 p-2.5 bg-[#F4EFE6] border border-[#E6DFD3] rounded-xs">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="text-xs text-[#131B17] font-medium">
                  {product.priceNote} · Direct enquiry available
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#525D57] leading-relaxed mt-4">
                {product.description}
              </p>

              {/* Fabric & Fit Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#E6DFD3]">
                <div className="flex items-start gap-2">
                  <Shirt className="w-4 h-4 text-[#144A37] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#828E87] block font-medium">
                      Fabric
                    </span>
                    <span className="text-xs text-[#131B17] font-medium">
                      {product.fabric}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#828E87] block font-medium">
                      Fit & Silhouette
                    </span>
                    <span className="text-xs text-[#131B17] font-medium">
                      {product.fit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs uppercase tracking-wider text-[#131B17] font-semibold">
                    Select Size
                  </label>
                  <span className="text-[11px] text-[#828E87]">
                    Try in store
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs font-medium border rounded-xs transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#144A37] text-white border-[#144A37]'
                          : 'bg-white text-[#131B17] border-[#E6DFD3] hover:border-[#144A37]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Swatches */}
              {product.colors.length > 0 && (
                <div className="mt-5">
                  <label className="text-xs uppercase tracking-wider text-[#131B17] font-semibold block mb-2">
                    Available Shades: <span className="font-normal text-[#525D57]">{selectedColor}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`group relative w-8 h-8 rounded-full border-2 transition-transform cursor-pointer flex items-center justify-center ${
                          selectedColor === color.name
                            ? 'border-[#144A37] scale-110 shadow-xs'
                            : 'border-transparent hover:scale-105'
                        }`}
                        title={color.name}
                      >
                        <span
                          className="w-6 h-6 rounded-full border border-black/10 shadow-inner"
                          style={{ backgroundColor: color.hex }}
                        />
                        {selectedColor === color.name && (
                          <Check className="w-3.5 h-3.5 text-white absolute drop-shadow-md" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Craftsmanship Bullet Points */}
              <div className="mt-5 p-3 bg-white border border-[#E6DFD3] rounded-xs">
                <span className="text-[11px] uppercase tracking-wider text-[#144A37] font-bold block mb-1.5">
                  Key Highlights
                </span>
                <ul className="text-xs text-[#525D57] space-y-1">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#C5A059] mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 pt-4 border-t border-[#E6DFD3] space-y-2.5">
              {/* Primary WhatsApp Action */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase py-3.5 px-4 rounded-xs transition-colors shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white text-white" />
                Ask About This Look on WhatsApp
              </a>

              {/* Store Visit CTA */}
              <div className="flex items-center justify-between text-xs text-[#828E87] pt-1 px-1">
                <span className="inline-flex items-center gap-1 text-[#131B17] font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#144A37]" />
                  Visit the store to try
                </span>
                <span>Daily 10:30 AM onwards</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
