'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { getWhatsAppOrderUrl } from '@/data/business';
import { MENS_PRODUCTS } from '@/data/mensProducts';
import { getProductPriceInfo } from '@/data/products';
import { BagItem, MAX_QUANTITY, removeFromBag, setBagQuantity, useBag } from '@/lib/shopper';

interface CatalogEntry {
  name: string;
  image: string;
  price: number;
  href?: string;
}

const FALLBACK_IMAGE = '/photo/photo-04-gullyside.jpeg';

const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export function BagContent() {
  const bag = useBag();
  const { products, isHydrated } = useStore();

  const catalog = useMemo(() => {
    const entries = new Map<string, CatalogEntry>();
    MENS_PRODUCTS.forEach(({ id, name, image, price }) =>
      entries.set(id, { name, image, price, href: `/product/${id}` })
    );
    products.forEach((product) =>
      entries.set(product.id, {
        name: product.name,
        image: product.images?.[0] || FALLBACK_IMAGE,
        price: getProductPriceInfo(product).price,
        href: `/product/${product.id}`,
      })
    );
    return entries;
  }, [products]);

  const lines = bag.flatMap((item) => {
    const entry = catalog.get(item.productId);
    if (!entry) return [];
    return [{ ...item, name: entry.name, lineTotal: entry.price * item.quantity }];
  });
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased flex flex-col selection:bg-neutral-900 selection:text-white">
      <AnnouncementBar />
      <Navbar />
      <main className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 sm:mb-8">Your bag</h1>

        {/* The bag lives in the browser, so wait for it before deciding it is empty. */}
        {isHydrated && bag.length === 0 && <EmptyBag />}

        {isHydrated && bag.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-14 items-start">
            <ul className="border-t border-neutral-200">
              {bag.map((item) => (
                <BagRow
                  key={`${item.productId}|${item.size}|${item.color}`}
                  item={item}
                  entry={catalog.get(item.productId)}
                />
              ))}
            </ul>

            <section aria-label="Order summary" className="rounded-2xl bg-[#f5f5f5] p-6 lg:sticky lg:top-24">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium">Total</span>
                <span className="text-2xl font-bold">{formatPrice(total)}</span>
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed mt-3">
                Send your bag to the store on WhatsApp. We&apos;ll confirm availability before you pay anything.
              </p>
              {lines.length > 0 && (
                <a
                  href={getWhatsAppOrderUrl(lines, total)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 h-12 w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-xs uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  Order on WhatsApp
                </a>
              )}
              <Link
                href="/collections"
                className="mt-4 block text-center text-xs text-neutral-600 hover:text-black underline underline-offset-4"
              >
                Continue shopping
              </Link>
            </section>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

function EmptyBag() {
  return (
    <div className="py-20 text-center">
      <ShoppingBag className="w-8 h-8 mx-auto text-neutral-300 mb-4" />
      <p className="text-sm font-semibold mb-6">Your bag is empty.</p>
      <Link
        href="/collections"
        className="inline-flex px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-colors"
      >
        Start shopping
      </Link>
    </div>
  );
}

function BagRow({ item, entry }: { item: BagItem; entry?: CatalogEntry }) {
  const removeButton = (
    <button
      onClick={() => removeFromBag(item)}
      aria-label={`Remove ${entry?.name ?? 'item'}`}
      className="text-xs text-neutral-500 hover:text-black underline underline-offset-4 cursor-pointer"
    >
      Remove
    </button>
  );

  if (!entry) {
    return (
      <li className="flex items-center justify-between gap-4 py-5 border-b border-neutral-200">
        <p className="text-sm text-neutral-500">This product is no longer available.</p>
        {removeButton}
      </li>
    );
  }

  const options = [item.size && `Size ${item.size}`, item.color].filter(Boolean).join(' · ');
  const stepClass =
    'w-9 h-9 flex items-center justify-center cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed';

  return (
    <li className="flex gap-4 sm:gap-6 py-5 border-b border-neutral-200">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl bg-[#f5f5f5] overflow-hidden">
        <div className="absolute inset-2">
          <ProductImage src={entry.image} alt="" sizes="112px" eager />
        </div>
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-sm font-medium leading-snug">
              {entry.href ? (
                <Link href={entry.href} className="hover:underline underline-offset-4">
                  {entry.name}
                </Link>
              ) : (
                entry.name
              )}
            </h2>
            {options && <p className="text-xs text-neutral-500 mt-1">{options}</p>}
          </div>
          <span className="text-sm font-semibold shrink-0">{formatPrice(entry.price * item.quantity)}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-neutral-300 rounded-full">
            <button
              onClick={() => setBagQuantity(item, item.quantity - 1)}
              disabled={item.quantity <= 1}
              aria-label={`Fewer ${entry.name}`}
              className={stepClass}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-sm" aria-live="polite">
              {item.quantity}
            </span>
            <button
              onClick={() => setBagQuantity(item, item.quantity + 1)}
              disabled={item.quantity >= MAX_QUANTITY}
              aria-label={`More ${entry.name}`}
              className={stepClass}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          {removeButton}
        </div>
      </div>
    </li>
  );
}
