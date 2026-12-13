'use client';

import { useMemo } from 'react';
import { DepartmentPage, type DepartmentProduct } from '@/components/sections/DepartmentPage';
import { useStore } from '@/context/StoreContext';
import { MENS_BRANDS, MENS_COLORS, MENS_MORE_COLORS, MENS_PRODUCTS } from '@/data/mensProducts';
import { isSellerProductId } from '@/lib/sellerProducts';

/** The menswear page: the house range plus approved men's listings from seller brands. */
export function MenswearDepartment() {
  const { products } = useStore();

  const sellerMens = useMemo<DepartmentProduct[]>(
    () =>
      products
        .filter((p) => isSellerProductId(p.id) && (p.gender === 'men' || p.category === 'men'))
        .map((p) => ({
          id: p.id,
          name: p.name,
          brand: (p.brand ?? 'Clubhouse').toUpperCase(),
          category: p.category === 'footwear' ? 'Footwear' : 'Clothing',
          price: p.price ?? 0,
          originalPrice: p.originalPrice,
          discountPercent: p.discountPercent,
          color: p.colors[0]?.name ?? '',
          colorHex: p.colors[0]?.hex,
          image: p.images[0] ?? '',
          secondaryImage: p.images[1],
          sizes: p.sizes,
          isNew: p.newArrival,
          description: p.description,
        })),
    [products]
  );

  const brands = useMemo(
    () => [...MENS_BRANDS, ...new Set(sellerMens.map((p) => p.brand).filter((b) => !MENS_BRANDS.includes(b)))],
    [sellerMens]
  );

  return (
    <DepartmentPage
      title="Menswear"
      products={[...sellerMens, ...MENS_PRODUCTS]}
      brands={brands}
      colors={MENS_COLORS}
      moreColors={MENS_MORE_COLORS}
    />
  );
}
