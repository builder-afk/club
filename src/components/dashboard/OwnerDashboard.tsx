import Link from 'next/link';
import { Check, ExternalLink, RotateCcw, X } from 'lucide-react';
import { reviewProduct } from '@/app/dashboard/actions';
import type { Account, Shop } from '@/lib/auth';
import { departmentLabel, departmentOf, moodLabel, productTypeLabel, type SellerProductRow } from '@/lib/sellerProducts';
import { Panel } from './AccountFrame';
import { ProfileForm } from './ProfileForm';
import { StatusBadge } from './StatusBadge';

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const btn = 'inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em]';

function ReviewCard({ p }: { p: SellerProductRow }) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white overflow-hidden">
      <div className="flex gap-2 overflow-x-auto p-3 bg-neutral-50">
        {p.images.map((src, i) => (
          <a key={src} href={src} target="_blank" rel="noreferrer" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${p.name}, photo ${i + 1}`} className="h-40 w-32 object-cover rounded-lg" loading="lazy" />
          </a>
        ))}
      </div>
      <div className="p-5 space-y-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">{p.shops?.brand_name ?? 'Unknown shop'}</p>
          <h3 className="mt-1 font-semibold">{p.name}</h3>
          <p className="mt-1 text-sm">
            {rupees(p.price)}
            {p.original_price > p.price && <span className="ml-2 text-xs text-neutral-400 line-through">{rupees(p.original_price)}</span>}
            <span className="ml-2 text-xs text-neutral-500">· {p.stock} in stock{p.sku && ` · SKU ${p.sku}`}</span>
          </p>
        </div>
        <dl className="grid grid-cols-[90px_1fr] gap-x-3 gap-y-1 text-xs">
          <dt className="text-neutral-500">Department</dt><dd>{departmentLabel(departmentOf(p))}</dd>
          <dt className="text-neutral-500">Type</dt><dd>{productTypeLabel(p.product_type)}{p.plus_size && ' · Plus size'}{p.category_label && ` · “${p.category_label}”`}</dd>
          {(p.moods ?? []).length > 0 && (<><dt className="text-neutral-500">Mood</dt><dd>{p.moods.map(moodLabel).join(', ')}</dd></>)}
          <dt className="text-neutral-500">Sizes</dt><dd>{p.sizes.join(', ')}</dd>
          {p.colors.length > 0 && (<><dt className="text-neutral-500">Colours</dt><dd className="flex flex-wrap gap-2">{p.colors.map((c) => (
            <span key={c.name} className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-full border border-neutral-300" style={{ background: c.hex }} />{c.name}</span>
          ))}</dd></>)}
          {p.fabric && (<><dt className="text-neutral-500">Fabric</dt><dd>{p.fabric}</dd></>)}
          {p.fit && (<><dt className="text-neutral-500">Fit</dt><dd>{p.fit}</dd></>)}
        </dl>
        <p className="text-sm text-neutral-700 whitespace-pre-line">{p.description}</p>
        {p.details.length > 0 && <ul className="list-disc pl-5 text-xs text-neutral-600 space-y-0.5">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>}
      </div>
      <div className="border-t border-neutral-100 p-4 flex flex-col sm:flex-row gap-3">
        <form action={reviewProduct}>
          <input type="hidden" name="id" value={p.id} />
          <button type="submit" name="decision" value="approved" className={`${btn} bg-neutral-900 text-white hover:bg-neutral-700 w-full sm:w-auto`}>
            <Check className="w-3.5 h-3.5" aria-hidden /> Approve
          </button>
        </form>
        <form action={reviewProduct} className="flex flex-1 gap-2">
          <input type="hidden" name="id" value={p.id} />
          <input name="note" maxLength={300} required placeholder="What should the seller change?" aria-label={`Reason for sending back ${p.name}`}
            className="min-w-0 flex-1 rounded-full border border-neutral-300 px-4 py-2 text-sm focus:border-neutral-900 focus:outline-none" />
          <button type="submit" name="decision" value="rejected" className={`${btn} border border-neutral-300 hover:border-red-700 hover:text-red-700 shrink-0`}>
            <X className="w-3.5 h-3.5" aria-hidden /> Send back
          </button>
        </form>
      </div>
    </article>
  );
}

export function OwnerDashboard({ account, products, shops, tab }: {
  account: Account;
  products: SellerProductRow[];
  shops: (Shop & { products: number })[];
  tab: string;
}) {
  if (tab === 'profile') {
    return (
      <Panel title="Your details" action={<Link href="/account/password" className="text-sm underline underline-offset-4">Change password</Link>}>
        <ProfileForm profile={account.profile} email={account.email} />
      </Panel>
    );
  }

  if (tab === 'shops') {
    return (
      <Panel title="Seller shops" description={`${shops.length} businesses have signed up.`}>
        {shops.length === 0 ? <p className="text-sm text-neutral-500">No business accounts yet.</p> : (
          <div className="overflow-x-auto -mx-5 sm:mx-0">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-neutral-500 border-b border-neutral-200">
                <th className="py-2 px-5 sm:px-0 font-medium">Brand</th><th className="py-2 px-3 font-medium">City</th>
                <th className="py-2 px-3 font-medium">Contact</th><th className="py-2 px-3 font-medium">GST</th><th className="py-2 px-3 font-medium text-right">Products</th>
              </tr></thead>
              <tbody>{shops.map((s) => (
                <tr key={s.id} className="border-b border-neutral-100">
                  <td className="py-3 px-5 sm:px-0 font-medium">{s.brand_name}</td><td className="py-3 px-3">{s.city || '—'}</td>
                  <td className="py-3 px-3">{s.whatsapp || s.phone || '—'}</td><td className="py-3 px-3">{s.gst_number || '—'}</td>
                  <td className="py-3 px-3 text-right">{s.products}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Panel>
    );
  }

  if (tab === 'listings') {
    const listed = products.filter((p) => p.status !== 'pending');
    return (
      <Panel title="All listings" description="Approved products are live in the shop. Taking one down sends it back to review.">
        {listed.length === 0 ? <p className="text-sm text-neutral-500">Nothing reviewed yet.</p> : (
          <ul className="divide-y divide-neutral-100 -my-2">
            {listed.map((p) => (
              <li key={p.id} className="flex items-center gap-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images[0]} alt="" className="w-12 h-16 object-cover rounded-md bg-neutral-100 shrink-0" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <p className="text-xs text-neutral-500">{p.shops?.brand_name} · {departmentLabel(departmentOf(p))} · {productTypeLabel(p.product_type)} · {rupees(p.price)}</p>
                </div>
                <StatusBadge status={p.status} />
                {p.status === 'approved' && (
                  <Link href={`/product/seller-${p.id}`} aria-label={`View ${p.name}`} className="p-2 text-neutral-500 hover:text-neutral-900">
                    <ExternalLink className="w-4 h-4" aria-hidden />
                  </Link>
                )}
                <form action={reviewProduct}>
                  <input type="hidden" name="id" value={p.id} />
                  <button type="submit" name="decision" value="pending" aria-label={`Send ${p.name} back to review`} title="Back to review"
                    className="p-2 text-neutral-500 hover:text-neutral-900">
                    <RotateCcw className="w-4 h-4" aria-hidden />
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    );
  }

  const pending = products.filter((p) => p.status === 'pending');
  return pending.length === 0 ? (
    <Panel title="Review queue"><p className="text-sm text-neutral-500 py-8 text-center">All caught up. New and edited seller products will appear here.</p></Panel>
  ) : (
    <div className="grid lg:grid-cols-2 gap-5 items-start">
      {pending.map((p) => <ReviewCard key={p.id} p={p} />)}
    </div>
  );
}
