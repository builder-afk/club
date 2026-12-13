import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AccountFrame } from '@/components/dashboard/AccountFrame';
import { ProductForm } from '@/components/dashboard/ProductForm';
import { requireAccount } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase/server';
import { DEPARTMENTS, PRODUCT_TYPES, type DepartmentKey, type ProductTypeKey } from '@/lib/sellerProducts';

export const metadata: Metadata = { title: 'Add product | Clubhouse', robots: { index: false } };

export default async function NewProductPage({ searchParams }: { searchParams: Promise<{ dept?: string; type?: string }> }) {
  const { dept, type } = await searchParams;
  const account = await requireAccount('/dashboard/products/new');
  if (account.profile.role !== 'business') redirect('/dashboard');
  const supabase = (await getServerSupabase())!;
  const { data: shop } = await supabase.from('shops').select('brand_name').eq('owner_id', account.userId).maybeSingle();
  if (!shop) redirect('/dashboard?tab=shop');

  return (
    <AccountFrame account={account} title="Add a product" subtitle="Fill in everything customers need to know.">
      <ProductForm
        userId={account.userId}
        brandName={shop.brand_name}
        initialDepartment={DEPARTMENTS.find((d) => d.key === dept)?.key as DepartmentKey | undefined}
        initialType={PRODUCT_TYPES.find((t) => t.key === type)?.key as ProductTypeKey | undefined}
      />
    </AccountFrame>
  );
}
