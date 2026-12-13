import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AccountFrame } from '@/components/dashboard/AccountFrame';
import { BusinessDashboard } from '@/components/dashboard/BusinessDashboard';
import { OwnerDashboard } from '@/components/dashboard/OwnerDashboard';
import { requireAccount, type Shop } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase/server';
import { SELLER_PRODUCT_SELECT, type SellerProductRow } from '@/lib/sellerProducts';

export const metadata: Metadata = { title: 'Dashboard | Clubhouse', robots: { index: false } };

type DashboardParams = { tab?: string; saved?: string; dept?: string; type?: string; mood?: string; status?: string };

export default async function DashboardPage({ searchParams }: { searchParams: Promise<DashboardParams> }) {
  const { tab = '', saved, dept, type, mood, status } = await searchParams;
  const account = await requireAccount('/dashboard');
  if (account.profile.role === 'customer') redirect('/account');
  const supabase = (await getServerSupabase())!;
  const name = account.profile.full_name || account.email;

  if (account.profile.role === 'owner') {
    const [{ data: products }, { data: shops }] = await Promise.all([
      supabase.from('seller_products').select(SELLER_PRODUCT_SELECT).order('updated_at', { ascending: false }),
      supabase.from('shops').select('*').order('created_at', { ascending: false }),
    ]);
    const rows = (products ?? []) as SellerProductRow[];
    const shopRows = ((shops ?? []) as Shop[]).map((s) => ({ ...s, products: rows.filter((p) => p.shop_id === s.id).length }));
    const active = ['listings', 'shops', 'profile'].includes(tab) ? tab : 'review';
    return (
      <AccountFrame
        account={account}
        title="Store dashboard"
        subtitle={`Signed in as ${name}`}
        active={active}
        tabs={[
          { key: 'review', label: 'Review queue', href: '/dashboard', count: rows.filter((p) => p.status === 'pending').length },
          { key: 'listings', label: 'All listings', href: '/dashboard?tab=listings' },
          { key: 'shops', label: 'Shops', href: '/dashboard?tab=shops', count: shopRows.length },
          { key: 'profile', label: 'Profile', href: '/dashboard?tab=profile' },
        ]}
      >
        <OwnerDashboard account={account} products={rows} shops={shopRows} tab={active} />
      </AccountFrame>
    );
  }

  const [{ data: shop }, { data: products }] = await Promise.all([
    supabase.from('shops').select('*').eq('owner_id', account.userId).maybeSingle(),
    supabase.from('seller_products').select(SELLER_PRODUCT_SELECT).eq('owner_id', account.userId).order('updated_at', { ascending: false }),
  ]);
  const rows = (products ?? []) as SellerProductRow[];
  const active = !shop ? 'shop' : ['shop', 'profile'].includes(tab) ? tab : 'products';
  return (
    <AccountFrame
      account={account}
      title={(shop as Shop | null)?.brand_name ?? 'Set up your shop'}
      subtitle={`Managed by ${name}`}
      active={active}
      tabs={[
        { key: 'products', label: 'Products', href: '/dashboard', count: rows.length },
        { key: 'shop', label: 'Shop details', href: '/dashboard?tab=shop' },
        { key: 'profile', label: 'Profile', href: '/dashboard?tab=profile' },
      ]}
    >
      <BusinessDashboard account={account} shop={shop as Shop | null} products={rows} tab={active} saved={saved} filters={{ dept, type, mood, status }} />
    </AccountFrame>
  );
}
