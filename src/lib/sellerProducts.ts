import type { Product } from '@/types';

/** A row of the `seller_products` table, with its shop's brand name joined in. */
export interface SellerProductRow {
  id: string;
  shop_id: string;
  owner_id: string;
  name: string;
  category: Product['category'];
  category_label: string;
  gender: Product['gender'];
  collection: string;
  description: string;
  details: string[];
  fabric: string;
  fit: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  price: number;
  original_price: number;
  stock: number;
  sku: string;
  product_type: ProductTypeKey;
  moods: MoodKey[];
  plus_size: boolean;
  status: 'pending' | 'approved' | 'rejected';
  review_note: string;
  created_at: string;
  updated_at: string;
  shops?: { brand_name: string } | null;
}

/** Columns to fetch for a listing, with the seller's brand. */
export const SELLER_PRODUCT_SELECT = '*, shops(brand_name)';

/** Seller products get this prefix so their ids never clash with the store's own. */
export const SELLER_ID_PREFIX = 'seller-';

export const isSellerProductId = (id: string) => id.startsWith(SELLER_ID_PREFIX);
export const sellerRowId = (id: string) => id.slice(SELLER_ID_PREFIX.length);

/** Turns an approved seller listing into a store product, so every page can show it. */
export function toStoreProduct(row: SellerProductRow): Product {
  const brand = row.shops?.brand_name ?? 'Clubhouse';
  const original = Math.max(row.original_price, row.price);
  const moods = (row.moods ?? []).map(moodLabel);
  return {
    id: `${SELLER_ID_PREFIX}${row.id}`,
    name: row.name,
    category: row.category,
    categoryLabel: row.category_label || productTypeLabel(row.product_type),
    subCategory: row.product_type,
    moods,
    plusSize: row.plus_size,
    gender: row.gender,
    collection: row.collection || brand,
    description: row.description,
    details: [
      ...row.details,
      ...(moods.length ? [`Mood: ${moods.join(', ')}`] : []),
      ...(row.plus_size ? ['Plus-size fit'] : []),
    ],
    fabric: row.fabric,
    fit: row.fit,
    sizes: row.sizes,
    colors: row.colors,
    images: row.images,
    price: row.price,
    originalPrice: original,
    discountPercent: original > row.price ? Math.round(((original - row.price) / original) * 100) : 0,
    inStockNotice: row.stock > 0 ? `In stock · Sold by ${brand}` : `Out of stock · Sold by ${brand}`,
    brand,
    newArrival: Date.now() - new Date(row.created_at).getTime() < 30 * 24 * 3600 * 1000,
  };
}

// ─── Choices offered on the product form ─────────────────────────────────────

/** The three shop departments a seller lists under. */
export const DEPARTMENTS = [
  { key: 'men', label: 'Menswear' },
  { key: 'women', label: 'Womenswear' },
  { key: 'kids', label: 'Kidswear' },
] as const;
export type DepartmentKey = (typeof DEPARTMENTS)[number]['key'];

/** Product types; keep in step with the check in supabase/schema.sql. */
export const PRODUCT_TYPES = [
  { key: 'shirt', label: 'Shirts' },
  { key: 'tshirt', label: 'T-shirts' },
  { key: 'polo', label: 'Polos' },
  { key: 'trouser', label: 'Trousers' },
  { key: 'jeans', label: 'Jeans' },
  { key: 'cargo', label: 'Cargos' },
  { key: 'outerwear', label: 'Outerwear' },
  { key: 'sneakers', label: 'Sneakers' },
  { key: 'other', label: 'Other' },
] as const;
export type ProductTypeKey = (typeof PRODUCT_TYPES)[number]['key'];

/** Moods: the occasions or styles a piece suits. Keep in step with supabase/schema.sql. */
export const MOODS = [
  { key: 'casual', label: 'Casual' },
  { key: 'streetwear', label: 'Streetwear' },
  { key: 'smart-casual', label: 'Smart casual' },
  { key: 'formal', label: 'Formal' },
  { key: 'festive', label: 'Festive' },
  { key: 'party', label: 'Party' },
  { key: 'athleisure', label: 'Athleisure' },
  { key: 'vacation', label: 'Vacation' },
] as const;
export type MoodKey = (typeof MOODS)[number]['key'];

export const productTypeLabel = (key: string) => PRODUCT_TYPES.find((t) => t.key === key)?.label ?? 'Other';
export const moodLabel = (key: string) => MOODS.find((m) => m.key === key)?.label ?? key;
export const departmentLabel = (key: string) => DEPARTMENTS.find((d) => d.key === key)?.label ?? 'Unisex';

/** The listing's department, from its stored gender. */
export const departmentOf = (row: Pick<SellerProductRow, 'gender'>): DepartmentKey | 'unisex' =>
  row.gender === 'men' || row.gender === 'women' || row.gender === 'kids' ? row.gender : 'unisex';

export const SIZE_PRESETS: Record<'apparel' | 'plus' | 'footwear' | 'kids', string[]> = {
  apparel: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'],
  plus: ['XL', 'XXL', '3XL', '4XL', '5XL', '6XL'],
  footwear: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
  kids: ['0-1Y', '1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-8Y', '8-10Y', '10-12Y', '12-14Y'],
};

export const MAX_IMAGES = 6;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
