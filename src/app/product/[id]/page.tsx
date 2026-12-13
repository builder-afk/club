import type { Metadata } from 'next';
import { ProductDetail } from '@/components/sections/ProductDetail';
import { CATALOG_PRODUCTS } from '@/data/catalog';
import { getPublicSupabase } from '@/lib/supabase/public';
import { isSellerProductId, sellerRowId } from '@/lib/sellerProducts';

/** Name and description of an approved seller listing, for the page title. */
async function getSellerListing(id: string) {
  const supabase = getPublicSupabase();
  if (!supabase || !/^[0-9a-f-]{36}$/i.test(sellerRowId(id))) return null;
  const { data } = await supabase
    .from('seller_products')
    .select('name, description, shops(brand_name)')
    .eq('id', sellerRowId(id))
    .eq('status', 'approved')
    .maybeSingle();
  return data as { name: string; description: string; shops: { brand_name: string } | null } | null;
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = isSellerProductId(id) ? await getSellerListing(id) : CATALOG_PRODUCTS.find((p) => p.id === id);
  if (!product) return { title: 'Product | Clubhouse', robots: { index: false } };
  return {
    title: `${product.name} | Clubhouse`,
    description: product.description,
    alternates: { canonical: `https://clubhouse.com/product/${id}` },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  return <ProductDetail key={id} id={id} />;
}
