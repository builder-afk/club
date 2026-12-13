import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { AccountFrame } from '@/components/dashboard/AccountFrame';
import { ProductForm } from '@/components/dashboard/ProductForm';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { requireAccount } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase/server';
import { SELLER_PRODUCT_SELECT, type SellerProductRow } from '@/lib/sellerProducts';

export const metadata: Metadata = { title: 'Edit product | Clubhouse', robots: { index: false } };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const account = await requireAccount(`/dashboard/products/${id}`);
  if (account.profile.role !== 'business') redirect('/dashboard');
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = (await getServerSupabase())!;
  const { data } = await supabase
    .from('seller_products').select(SELLER_PRODUCT_SELECT).eq('id', id).eq('owner_id', account.userId).maybeSingle();
  if (!data) notFound();
  const product = data as SellerProductRow;

  return (
    <AccountFrame account={account} title={`Edit ${product.name}`} subtitle={undefined}>
      <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
        <StatusBadge status={product.status} />
        {product.status === 'rejected' && product.review_note && <span className="text-red-800">Clubhouse: {product.review_note}</span>}
      </div>
      <ProductForm product={product} userId={account.userId} brandName={product.shops?.brand_name ?? ''} />
    </AccountFrame>
  );
}
