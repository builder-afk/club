import { Product } from '@/types';
import { MENS_PRODUCTS, MensProduct } from './mensProducts';
import { PRODUCTS } from './products';

const NOTICE = 'Available in store. WhatsApp for current size availability.';

/** The Menswear page's streetwear items, in the shape product pages use. */
function fromMensProduct(item: MensProduct): Product {
  const images = [item.image];
  if (item.secondaryImage && item.secondaryImage !== item.image) images.push(item.secondaryImage);
  return {
    id: item.id,
    name: item.name,
    brand: item.brand,
    category: 'men',
    categoryLabel: item.category,
    gender: 'men',
    collection: 'Menswear',
    description: item.description ?? '',
    details: [],
    fabric: '',
    fit: '',
    sizes: item.sizes,
    colors: [{ name: item.color, hex: item.colorHex ?? '#d4d4d4' }],
    images,
    price: item.price,
    originalPrice: item.originalPrice ?? item.price,
    discountPercent: item.discountPercent ?? 0,
    inStockNotice: NOTICE,
  };
}

export const MENSWEAR_PRODUCTS: Product[] = MENS_PRODUCTS.map(fromMensProduct);

/** Every product with its own page, before any admin edits. */
export const CATALOG_PRODUCTS: Product[] = [...PRODUCTS, ...MENSWEAR_PRODUCTS];
