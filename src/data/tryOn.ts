import { getProductPriceInfo, PRODUCTS } from './products';

export interface TryOnProduct {
  /** Catalogue product this jacket adds to the bag. */
  productId: string;
  title: string;
  price: string;
  cartName: string;
  color: string;
  /** File name of the plate showing the model wearing this jacket. */
  plate: string;
  /** Crop inside the 2048×2048 packshot sheet: x, y, width, height. */
  box: readonly [number, number, number, number];
}

export const BASE_PLATE = 'hf_20261115_071307_1d0f42d5-b05f-4e21-bf76-f52fb4b12bb5.png';
export const PACKSHOT_SHEET = 'hf_20261115_071304_55f839b8-7976-43af-8b07-b439c6be0936.png';

function priceOf(id: string): string {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error(`Try-on product ${id} is missing from the catalogue`);
  return `₹${getProductPriceInfo(product).price.toLocaleString('en-IN')}`;
}

export const TRY_ON_PRODUCTS: TryOnProduct[] = [
  {
    productId: 'prod-jacket-01',
    title: 'Alpine Puffer',
    price: priceOf('prod-jacket-01'),
    cartName: 'Alpine Puffer Jacket',
    color: 'Ice Grey',
    plate: 'hf_20261115_071402_80cf9c12-dd74-45cf-a639-1f8580543ff3.png',
    box: [134, 79, 760, 863],
  },
  {
    productId: 'prod-jacket-02',
    title: 'Ridge Fleece',
    price: priceOf('prod-jacket-02'),
    cartName: 'Ridge Fleece Jacket',
    color: 'Sage',
    plate: 'hf_20261115_071402_63307d14-96fd-4b18-bae5-034018df0692.png',
    box: [1138, 79, 790, 863],
  },
  {
    productId: 'prod-jacket-03',
    title: 'Drift Shell',
    price: priceOf('prod-jacket-03'),
    cartName: 'Drift Shell Jacket',
    color: 'Light Grey',
    plate: 'hf_20261115_071402_01ef6ea1-a2e6-4d0d-83ce-cbae31202ccc.png',
    box: [137, 1024, 748, 901],
  },
  {
    productId: 'prod-jacket-04',
    title: 'Harbor Parka',
    price: priceOf('prod-jacket-04'),
    cartName: 'Harbor Parka',
    color: 'Navy',
    plate: 'hf_20261115_071400_47a4d43c-8f7c-4f0a-b860-1dc753202b92.png',
    box: [1146, 1011, 776, 966],
  },
];

const ORIGIN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export function tryOnImage(file: string, width: number): string {
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(ORIGIN + file)}&w=${width}&q=85`;
}
