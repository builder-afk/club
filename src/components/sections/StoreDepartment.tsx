'use client';

import React, { useMemo } from 'react';
import { DepartmentPage, type DepartmentProduct } from '@/components/sections/DepartmentPage';
import { useStore } from '@/context/StoreContext';
import { getBrandName } from '@/data/brands';
import { getProductPriceInfo } from '@/data/products';
import { Product } from '@/types';

const VISIBLE_COLORS = 12;
const FALLBACK_IMAGE = '/photo/photo-04-gullyside.jpeg';

function toDepartmentProduct(product: Product): DepartmentProduct {
  const { price, originalPrice, discountPercent } = getProductPriceInfo(product);
  const image = product.images?.[0] || FALLBACK_IMAGE;
  return {
    id: product.id,
    name: product.name,
    brand: getBrandName(product.brand),
    category: product.categoryLabel,
    price,
    originalPrice: originalPrice > price ? originalPrice : undefined,
    discountPercent: discountPercent > 0 ? discountPercent : undefined,
    color: (product.colors || []).map((c) => c.name).join(' / '),
    image,
    secondaryImage: product.images?.[1] || image,
    sizes: product.sizes?.length ? product.sizes : ['S', 'M', 'L', 'XL'],
    isNew: product.newArrival,
    description: product.description,
  };
}

interface StoreDepartmentProps {
  title: string;
  gender: Product['gender'];
}

/** Department listing built from the store catalogue. */
export function StoreDepartment({ title, gender }: StoreDepartmentProps) {
  // Read from the store so products added or edited in the admin show up here.
  const { products } = useStore();

  const { items, brands, colors } = useMemo(() => {
    const matching = products.filter((p) => p.gender === gender && p.category !== 'footwear');
    const departmentItems = matching.map(toDepartmentProduct);
    const uniqueColors = new Map(matching.flatMap((p) => p.colors || []).map((c) => [c.name, c]));
    return {
      items: departmentItems,
      brands: [...new Set(departmentItems.map((p) => p.brand))].sort((a, b) => a.localeCompare(b)),
      colors: [...uniqueColors.values()].sort((a, b) => a.name.localeCompare(b.name)),
    };
  }, [products, gender]);

  return (
    <DepartmentPage
      title={title}
      products={items}
      brands={brands}
      colors={colors.slice(0, VISIBLE_COLORS)}
      moreColors={colors.slice(VISIBLE_COLORS)}
    />
  );
}
