import React from 'react';
import Link from 'next/link';
import { ProductImage } from '@/components/ui/ProductImage';
import { OUTERWEAR_PRODUCTS } from '@/data/outerwear';
import { getProductPriceInfo, PRODUCTS } from '@/data/products';
import { Product } from '@/types';

const MORE_COUNT = 8;
const jacketIds = new Set(OUTERWEAR_PRODUCTS.map((p) => p.id));
const MORE_MENSWEAR = PRODUCTS.filter(
  (p) => p.gender === 'men' && p.category !== 'footwear' && !jacketIds.has(p.id)
).slice(0, MORE_COUNT);

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="relative aspect-square rounded-2xl bg-[#f5f5f5] group-hover:bg-[#efefef] transition-colors overflow-hidden">
        <div className="absolute inset-4 sm:inset-6">
          <ProductImage
            src={product.images?.[0] || '/photo/photo-04-gullyside.jpeg'}
            alt={product.name}
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
        </div>
      </div>
      <h3 className="text-[13px] font-medium truncate mt-2.5">{product.name}</h3>
      <p className="text-xs text-neutral-500 mt-0.5">{product.colors?.[0]?.name}</p>
      <p className="text-[13px] font-semibold mt-0.5">
        ₹{getProductPriceInfo(product).price.toLocaleString('en-IN')}
      </p>
    </Link>
  );
}

function Shelf({ title, products, href }: { title: string; products: Product[]; href: string }) {
  if (!products.length) return null;
  return (
    <section className="mt-14 first:mt-0">
      <div className="flex items-end justify-between gap-4 mb-5">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{title}</h2>
        <Link href={href} className="text-xs font-semibold uppercase tracking-wider underline underline-offset-4 hover:text-neutral-600">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

/** Products below the try-on stage. */
export function MoreProducts() {
  return (
    <div className="bg-white text-neutral-900 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <Shelf title="Shop the jackets" products={OUTERWEAR_PRODUCTS} href="/collections" />
      <Shelf title="More menswear" products={MORE_MENSWEAR} href="/collections" />
    </div>
  );
}
