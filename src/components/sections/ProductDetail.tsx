'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { getBrandName } from '@/data/brands';
import { MENSWEAR_PRODUCTS } from '@/data/catalog';
import { getWhatsAppProductUrl } from '@/data/business';
import { getProductPriceInfo } from '@/data/products';
import { addToBag, toggleWishlist, useWishlist } from '@/lib/shopper';
import { Product } from '@/types';

const FALLBACK_IMAGE = '/photo/photo-04-gullyside.jpeg';
const RELATED_COUNT = 4;

const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

function getRelated(product: Product, products: Product[]): Product[] {
  const isFootwear = product.category === 'footwear';
  const others = products.filter(
    (p) => p.id !== product.id && (p.category === 'footwear') === isFootwear
  );
  const sameGender = others.filter((p) => p.gender === product.gender);
  return [...sameGender, ...others.filter((p) => p.gender !== product.gender)].slice(0, RELATED_COUNT);
}

export function ProductDetail({ id }: { id: string }) {
  // Read from the store so products added or edited in the admin work here too.
  const { products, isHydrated, sellersLoaded } = useStore();
  // Menswear streetwear items are not managed in the admin, so they come straight from the data.
  const product =
    products.find((p) => p.id === id) ?? MENSWEAR_PRODUCTS.find((p) => p.id === id);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased flex flex-col selection:bg-neutral-900 selection:text-white">
      <AnnouncementBar />
      <Navbar />
      <main className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1">
        {product ? (
          <ProductView product={product} related={getRelated(product, products)} />
        ) : (
          // Admin-added and seller products load in the browser, so wait for them before giving up.
          isHydrated && sellersLoaded && <ProductMissing />
        )}
      </main>
      <Footer />
    </div>
  );
}

function ProductMissing() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-lg font-semibold mb-2">We couldn&apos;t find that product.</h1>
      <p className="text-sm text-neutral-500 mb-6">It may have been removed from the collection.</p>
      <Link
        href="/collections"
        className="inline-flex px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-colors"
      >
        Browse all products
      </Link>
    </div>
  );
}

function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const images = product.images?.length ? product.images : [FALLBACK_IMAGE];
  const sizes = product.sizes || [];
  const colors = product.colors || [];
  const { price, originalPrice, discountPercent } = getProductPriceInfo(product);

  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState(sizes[0] || '');
  const [color, setColor] = useState(colors[0]?.name || '');
  const [toast, setToast] = useState<string | null>(null);
  const isFavorited = useWishlist().includes(product.id);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleAddToCart = () => {
    addToBag({ productId: product.id, size, color });
    setToast(`Added ${product.name}${size ? ` (${size})` : ''} to bag`);
  };

  const handleWishlist = () => {
    setToast(toggleWishlist(product.id) ? 'Added to Wishlist' : 'Removed from Wishlist');
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
        {/* Photos */}
        <div className="md:sticky md:top-24 self-start">
          <div className="relative aspect-square w-full rounded-2xl bg-[#f5f5f5] overflow-hidden">
            <div className="absolute inset-5 sm:inset-8">
              <ProductImage
                src={images[imageIndex] || images[0]}
                alt={product.name}
                sizes="(max-width: 768px) 100vw, 50vw"
                eager
              />
            </div>
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 mt-3">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  onClick={() => setImageIndex(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-pressed={imageIndex === index}
                  className={`relative w-20 h-20 rounded-xl bg-[#f5f5f5] overflow-hidden border transition-colors cursor-pointer ${
                    imageIndex === index ? 'border-black' : 'border-transparent hover:border-neutral-300'
                  }`}
                >
                  <ProductImage src={image} alt="" sizes="80px" eager />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="text-[11px] font-semibold text-neutral-400 tracking-wider uppercase">
            {getBrandName(product.brand)}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight mt-1">
            {product.name}
          </h1>
          {product.hindiName && (
            <p className="font-devanagari text-sm text-neutral-500 mt-1">{product.hindiName}</p>
          )}

          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl font-bold">{formatPrice(price)}</span>
            {originalPrice > price && (
              <span className="text-sm text-neutral-400 line-through">{formatPrice(originalPrice)}</span>
            )}
            {discountPercent > 0 && (
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {product.description && (
            <p className="text-sm text-neutral-600 leading-relaxed mt-5">{product.description}</p>
          )}

          {colors.length > 0 && (
            <fieldset className="mt-6">
              <legend className="text-xs font-semibold uppercase tracking-wide mb-2.5">
                Color: <span className="font-normal normal-case text-neutral-600">{color}</span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {colors.map((option) => (
                  <button
                    key={option.name}
                    onClick={() => setColor(option.name)}
                    title={option.name}
                    aria-label={option.name}
                    aria-pressed={color === option.name}
                    className={`w-9 h-9 rounded-full p-[3px] border transition-colors cursor-pointer ${
                      color === option.name ? 'border-black' : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-black/10"
                      style={{ backgroundColor: option.hex }}
                    />
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {sizes.length > 0 && (
            <fieldset className="mt-6">
              <legend className="text-xs font-semibold uppercase tracking-wide mb-2.5">Select size</legend>
              <div className="flex flex-wrap gap-2">
                {sizes.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSize(option)}
                    aria-pressed={size === option}
                    className={`min-w-10 h-10 px-4 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      size === option
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="flex items-center gap-3 mt-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 h-12 bg-black text-white font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to bag
            </button>
            <button
              onClick={handleWishlist}
              aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
              className="w-12 h-12 shrink-0 rounded-full border border-neutral-300 flex items-center justify-center hover:border-black transition-colors cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-600 text-red-600' : 'text-neutral-800'}`} />
            </button>
          </div>
          <a
            href={getWhatsAppProductUrl(product.name, product.categoryLabel, size, color)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 h-12 w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-xs uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            Ask on WhatsApp
          </a>

          <div className="mt-4 flex items-start gap-2 text-xs text-neutral-500">
            <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <p>{product.inStockNotice}</p>
          </div>

          <dl className="mt-8 border-t border-neutral-200 text-sm">
            {[
              ['Fabric', product.fabric],
              ['Fit', product.fit],
            ]
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="flex gap-6 py-3 border-b border-neutral-200">
                  <dt className="w-16 shrink-0 text-neutral-500">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
          </dl>

          {product.details?.length > 0 && (
            <ul className="mt-5 space-y-2 text-sm text-neutral-600 list-disc pl-4">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 sm:mt-24">
          <h2 className="text-xl font-bold tracking-tight mb-5">You may also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {related.map((item) => (
              <Link key={item.id} href={`/product/${item.id}`} className="group">
                <div className="relative aspect-square rounded-2xl bg-[#f5f5f5] group-hover:bg-[#efefef] transition-colors overflow-hidden">
                  <div className="absolute inset-3 sm:inset-5">
                    <ProductImage
                      src={item.images?.[0] || FALLBACK_IMAGE}
                      alt={item.name}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                </div>
                <h3 className="text-[13px] font-medium truncate mt-2.5">{item.name}</h3>
                <p className="text-[13px] font-semibold mt-0.5">
                  {formatPrice(getProductPriceInfo(item).price)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] bg-neutral-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-xl"
        >
          {toast}
        </div>
      )}
    </>
  );
}
