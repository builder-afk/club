import Link from 'next/link';
import { ExternalLink, Pencil, Plus, Trash2, X } from 'lucide-react';
import { deleteProduct } from '@/app/dashboard/actions';
import type { Account, Shop } from '@/lib/auth';
import {
  DEPARTMENTS, MOODS, PRODUCT_TYPES, departmentLabel, departmentOf, moodLabel, productTypeLabel,
  type SellerProductRow,
} from '@/lib/sellerProducts';
import { Panel } from './AccountFrame';
import { ConfirmButton } from './ConfirmButton';
import { ProfileForm } from './ProfileForm';
import { ShopForm } from './ShopForm';
import { StatusBadge } from './StatusBadge';

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** Which slice of the catalogue the seller is looking at; each comes from the address bar. */
export interface ListingFilters {
  dept?: string;
  type?: string; // a product type key, or 'plus' for plus size
  mood?: string;
  status?: string;
}

const STATUS_TABS = [
  { key: '', label: 'All' },
  { key: 'approved', label: 'Live' },
  { key: 'pending', label: 'In review' },
  { key: 'rejected', label: 'Needs changes' },
] as const;

/** A dashboard link that changes one filter and keeps the rest. */
function filterHref(current: ListingFilters, change: Partial<ListingFilters>) {
  const next = { ...current, ...change };
  const params = new URLSearchParams();
  (['dept', 'type', 'mood', 'status'] as const).forEach((k) => next[k] && params.set(k, next[k]!));
  const qs = params.toString();
  return qs ? `/dashboard?${qs}` : '/dashboard';
}

const matchesDept = (p: SellerProductRow, dept?: string) => !dept || departmentOf(p) === dept;
const matchesType = (p: SellerProductRow, type?: string) =>
  !type || (type === 'plus' ? p.plus_size : p.product_type === type);
const matchesMood = (p: SellerProductRow, mood?: string) => !mood || (p.moods ?? []).includes(mood as never);
const matchesStatus = (p: SellerProductRow, status?: string) => !status || p.status === status;

/** Live / total, shown under each count. */
function LiveLine({ items }: { items: SellerProductRow[] }) {
  const live = items.filter((p) => p.status === 'approved').length;
  return <span className="text-xs text-neutral-500">{items.length ? `${live} live` : 'None yet'}</span>;
}

export function BusinessDashboard({ account, shop, products, tab, saved, filters }: {
  account: Account;
  shop: Shop | null;
  products: SellerProductRow[];
  tab: string;
  saved?: string;
  filters: ListingFilters;
}) {
  if (tab === 'shop' || !shop) {
    return (
      <Panel title="Shop details" description={shop ? 'How your brand appears to customers.' : 'Add your shop details before listing products.'}>
        <ShopForm shop={shop} />
      </Panel>
    );
  }
  if (tab === 'profile') {
    return (
      <Panel title="Your details" description="The person who manages this shop."
        action={<Link href="/account/password" className="text-sm underline underline-offset-4">Change password</Link>}>
        <ProfileForm profile={account.profile} email={account.email} />
      </Panel>
    );
  }

  const { dept, type, mood, status } = filters;
  // Each breakdown is counted within the filters above it, so the numbers always add up.
  const inDept = products.filter((p) => matchesDept(p, dept));
  const inType = inDept.filter((p) => matchesType(p, type));
  const inMood = inType.filter((p) => matchesMood(p, mood));
  const shown = inMood.filter((p) => matchesStatus(p, status));

  const count = (s: SellerProductRow['status']) => products.filter((p) => p.status === s).length;
  const stats = [
    { label: 'Live in the shop', value: count('approved') },
    { label: 'In review', value: count('pending') },
    { label: 'Needs changes', value: count('rejected') },
    { label: 'Pieces in stock', value: products.reduce((n, p) => n + (p.stock ?? 0), 0) },
  ];

  const typeTiles = [
    ...PRODUCT_TYPES.filter((t) => t.key !== 'other' || inDept.some((p) => p.product_type === 'other'))
      .map((t) => ({ key: t.key as string, label: t.label, items: inDept.filter((p) => p.product_type === t.key) })),
    { key: 'plus', label: 'Plus size', items: inDept.filter((p) => p.plus_size) },
  ];
  const addHref = (extra: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    Object.entries(extra).forEach(([k, v]) => v && v !== 'plus' && params.set(k, v));
    const qs = params.toString();
    return `/dashboard/products/new${qs ? `?${qs}` : ''}`;
  };
  const activeFilters = [
    dept && { label: departmentLabel(dept), clear: { dept: undefined } },
    type && { label: type === 'plus' ? 'Plus size' : productTypeLabel(type), clear: { type: undefined } },
    mood && { label: moodLabel(mood), clear: { mood: undefined } },
  ].filter(Boolean) as { label: string; clear: Partial<ListingFilters> }[];

  return (
    <div className="space-y-6">
      {saved && (
        <p role="status" className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">
          Product {saved === 'updated' ? 'updated' : 'added'}. It goes live once Clubhouse approves it, usually within a day.
        </p>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
            <p className="text-2xl sm:text-3xl font-semibold tabular-nums">{s.value.toLocaleString('en-IN')}</p>
            <p className="mt-1 text-xs sm:text-sm text-neutral-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Department */}
      <section aria-labelledby="dept-heading">
        <div className="flex items-baseline justify-between mb-3">
          <h2 id="dept-heading" className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-600">Department</h2>
          {dept && <Link href={filterHref(filters, { dept: undefined, type: undefined, mood: undefined })} className="text-xs underline underline-offset-4">All departments</Link>}
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {DEPARTMENTS.map((d) => {
            const items = products.filter((p) => departmentOf(p) === d.key);
            const on = dept === d.key;
            return (
              <div key={d.key} className={`relative rounded-2xl border bg-white p-3 sm:p-5 transition-colors ${on ? 'border-neutral-900 ring-1 ring-neutral-900' : 'border-neutral-200 hover:border-neutral-400'}`}>
                <Link href={filterHref(filters, { dept: on ? undefined : d.key, type: undefined, mood: undefined })}
                  aria-current={on ? 'true' : undefined} className="block after:absolute after:inset-0">
                  <span className="block text-xs sm:text-base font-semibold pr-7 sm:pr-0 truncate">{d.label}</span>
                  <span className="mt-2 block text-2xl sm:text-3xl font-semibold tabular-nums">{items.length}</span>
                </Link>
                <LiveLine items={items} />
                <Link href={addHref({ dept: d.key })} aria-label={`Add a ${d.label} product`}
                  className="absolute right-2 top-2 sm:right-4 sm:top-4 z-10 grid place-items-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-neutral-300 bg-white hover:border-neutral-900">
                  <Plus className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product type */}
      <section aria-labelledby="type-heading">
        <h2 id="type-heading" className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-neutral-600">
          Product type{dept && <span className="normal-case tracking-normal font-normal text-neutral-500"> · {departmentLabel(dept)}</span>}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {typeTiles.map((t) => {
            const on = type === t.key;
            return (
              <div key={t.key} className={`relative rounded-2xl border bg-white p-4 transition-colors ${on ? 'border-neutral-900 ring-1 ring-neutral-900' : 'border-neutral-200 hover:border-neutral-400'} ${t.items.length ? '' : 'bg-neutral-50/60'}`}>
                {t.items.length ? (
                  <Link href={filterHref(filters, { type: on ? undefined : t.key, mood: undefined })}
                    aria-current={on ? 'true' : undefined} className="block after:absolute after:inset-0">
                    <span className="block text-sm font-medium">{t.label}</span>
                    <span className="mt-1 block text-2xl font-semibold tabular-nums">{t.items.length}</span>
                  </Link>
                ) : (
                  <>
                    <span className="block text-sm font-medium text-neutral-500">{t.label}</span>
                    <span className="mt-1 block text-2xl font-semibold tabular-nums text-neutral-300">0</span>
                  </>
                )}
                {t.items.length ? <LiveLine items={t.items} /> : (
                  <Link href={addHref({ dept, type: t.key })} className="relative z-10 text-xs font-medium underline underline-offset-4 text-neutral-700 hover:text-neutral-900">
                    + Add {t.key === 'plus' ? 'plus size' : t.label.toLowerCase()}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Mood */}
      <section aria-labelledby="mood-heading">
        <h2 id="mood-heading" className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-neutral-600">Mood</h2>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => {
            const n = inType.filter((p) => (p.moods ?? []).includes(m.key)).length;
            const on = mood === m.key;
            const cls = `inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              on ? 'border-neutral-900 bg-neutral-900 text-white' : n ? 'border-neutral-300 bg-white hover:border-neutral-900' : 'border-neutral-200 bg-white text-neutral-400'}`;
            const badge = <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${on ? 'bg-white/20' : 'bg-neutral-100'}`}>{n}</span>;
            return n || on ? (
              <Link key={m.key} href={filterHref(filters, { mood: on ? undefined : m.key })} aria-current={on ? 'true' : undefined} className={cls}>
                {m.label}{badge}
              </Link>
            ) : (
              <span key={m.key} className={cls}>{m.label}{badge}</span>
            );
          })}
        </div>
      </section>

      <Panel
        title="Your products"
        description="Every new or edited product is reviewed by Clubhouse before it appears in the shop."
        action={
          <Link href={addHref({ dept, type })} className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-neutral-700">
            <Plus className="w-3.5 h-3.5" aria-hidden /> Add product
          </Link>
        }
      >
        <div className="-mt-2 mb-4 flex flex-wrap items-center gap-2">
          <nav aria-label="Status" className="flex flex-wrap gap-1 rounded-full bg-neutral-100 p-1">
            {STATUS_TABS.map((s) => {
              const on = (status ?? '') === s.key;
              const n = s.key ? inMood.filter((p) => p.status === s.key).length : inMood.length;
              return (
                <Link key={s.label} href={filterHref(filters, { status: s.key || undefined })} aria-current={on ? 'true' : undefined}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${on ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-600 hover:text-neutral-900'}`}>
                  {s.label} <span className="tabular-nums text-neutral-400">{n}</span>
                </Link>
              );
            })}
          </nav>
          {activeFilters.map((f) => (
            <Link key={f.label} href={filterHref(filters, f.clear)} aria-label={`Remove filter ${f.label}`}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs hover:border-neutral-900">
              {f.label} <X className="w-3 h-3" aria-hidden />
            </Link>
          ))}
          {activeFilters.length > 1 && <Link href={filterHref({}, { status })} className="text-xs underline underline-offset-4">Clear all</Link>}
        </div>

        {products.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium">No products yet</p>
            <p className="mt-1 text-sm text-neutral-500">Add your first product with photos, sizes and price.</p>
          </div>
        ) : shown.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium">Nothing matches these filters</p>
            <Link href={addHref({ dept, type })} className="mt-2 inline-block text-sm underline underline-offset-4">Add one now</Link>
          </div>
        ) : (
          <ul className="divide-y divide-neutral-100 -my-2">
            {shown.map((p) => (
              <li key={p.id} className="flex gap-4 py-4">
                <div className="w-16 h-20 sm:w-20 sm:h-24 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                  {p.images[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0]} alt="" className="h-full w-full object-cover" loading="lazy" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-sm truncate max-w-full">{p.name}</p>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-1 text-sm">
                    {rupees(p.price)}
                    {p.original_price > p.price && <span className="ml-2 text-xs text-neutral-400 line-through">{rupees(p.original_price)}</span>}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {departmentLabel(departmentOf(p))} · {productTypeLabel(p.product_type)}{p.plus_size && ' · Plus size'} · {p.sizes.length} sizes · {p.stock} in stock
                  </p>
                  {(p.moods ?? []).length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {p.moods.map((m) => (
                        <span key={m} className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] text-neutral-700">{moodLabel(m)}</span>
                      ))}
                    </div>
                  )}
                  {p.status === 'rejected' && p.review_note && (
                    <p className="mt-2 text-xs text-red-800 bg-red-50 rounded-lg px-2.5 py-1.5">Clubhouse: {p.review_note}</p>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row items-end sm:items-start gap-1 shrink-0">
                  {p.status === 'approved' && (
                    <Link href={`/product/seller-${p.id}`} aria-label={`View ${p.name} in the shop`} className="p-2 text-neutral-500 hover:text-neutral-900">
                      <ExternalLink className="w-4 h-4" aria-hidden />
                    </Link>
                  )}
                  <Link href={`/dashboard/products/${p.id}`} aria-label={`Edit ${p.name}`} className="p-2 text-neutral-500 hover:text-neutral-900">
                    <Pencil className="w-4 h-4" aria-hidden />
                  </Link>
                  <form action={deleteProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <ConfirmButton message={`Delete “${p.name}”? This can't be undone.`} label={`Delete ${p.name}`} className="p-2 text-neutral-500 hover:text-red-700">
                      <Trash2 className="w-4 h-4" aria-hidden />
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
