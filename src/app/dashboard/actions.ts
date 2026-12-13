'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAccount } from '@/lib/auth';
import { getServerSupabase } from '@/lib/supabase/server';
import { PRODUCT_IMAGES_BUCKET, SUPABASE_URL } from '@/lib/supabase/config';
import { DEPARTMENTS, MAX_IMAGES, MOODS, PRODUCT_TYPES, productTypeLabel } from '@/lib/sellerProducts';
import type { FormState } from '@/app/auth/actions';

const text = (form: FormData, key: string, max = 500) => String(form.get(key) ?? '').trim().slice(0, max);
const SIGNED_OUT = 'Your session has ended. Please log in again.';

async function session() {
  const [account, supabase] = await Promise.all([getAccount(), getServerSupabase()]);
  return account && supabase ? { account, supabase } : null;
}

// ─── Profile (every account) ─────────────────────────────────────────────────

export async function updateProfile(_prev: FormState, form: FormData): Promise<FormState> {
  const s = await session();
  if (!s) return { error: SIGNED_OUT };
  const fullName = text(form, 'fullName', 80);
  if (fullName.length < 2) return { error: 'Please enter your name.' };
  const { error } = await s.supabase
    .from('profiles')
    .update({ full_name: fullName, phone: text(form, 'phone', 20), city: text(form, 'city', 60) })
    .eq('id', s.account.userId);
  if (error) return { error: 'Could not save your details. Please try again.' };
  revalidatePath('/account');
  revalidatePath('/dashboard');
  return { message: 'Your details are saved.' };
}

// ─── Shop (business accounts) ────────────────────────────────────────────────

export async function updateShop(_prev: FormState, form: FormData): Promise<FormState> {
  const s = await session();
  if (!s) return { error: SIGNED_OUT };
  if (s.account.profile.role !== 'business') return { error: 'Only business accounts have a shop.' };

  const shop = {
    brand_name: text(form, 'brandName', 60),
    description: text(form, 'description', 600),
    city: text(form, 'city', 60),
    address: text(form, 'address', 200),
    phone: text(form, 'phone', 20),
    whatsapp: text(form, 'whatsapp', 20),
    gst_number: text(form, 'gstNumber', 20).toUpperCase(),
  };
  if (shop.brand_name.length < 2) return { error: 'Please enter your shop or brand name.' };

  const { data: existing } = await s.supabase.from('shops').select('id').eq('owner_id', s.account.userId).maybeSingle();
  const { error } = existing
    ? await s.supabase.from('shops').update(shop).eq('id', existing.id)
    : await s.supabase.from('shops').insert({ ...shop, owner_id: s.account.userId });
  if (error) return { error: 'Could not save your shop. Please try again.' };
  revalidatePath('/dashboard');
  return { message: 'Shop details saved.' };
}

// ─── Products (business accounts) ────────────────────────────────────────────

const ownImageUrl = (url: string, userId: string) =>
  url.startsWith(`${SUPABASE_URL}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/${userId}/`);

const toRupees = (value: string) => {
  const n = Math.round(Number(value.replace(/[,₹\s]/g, '')));
  return Number.isFinite(n) ? n : NaN;
};

export async function saveProduct(_prev: FormState, form: FormData): Promise<FormState> {
  const s = await session();
  if (!s) return { error: SIGNED_OUT };
  if (s.account.profile.role !== 'business') return { error: 'Only business accounts can list products.' };
  const userId = s.account.userId;

  const { data: shop } = await s.supabase.from('shops').select('id').eq('owner_id', userId).maybeSingle();
  if (!shop) return { error: 'Add your shop details first.' };

  const lines = (key: string) =>
    text(form, key, 3000).split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 20);
  const parseJson = <T,>(key: string, fallback: T): T => {
    try { return JSON.parse(String(form.get(key) ?? '')) as T; } catch { return fallback; }
  };

  const department = text(form, 'department');
  const productType = text(form, 'productType');
  const moods = form.getAll('moods').map(String).filter((m) => MOODS.some((x) => x.key === m));
  const plusSize = form.get('plusSize') === 'on';
  const price = toRupees(text(form, 'price'));
  const mrp = toRupees(text(form, 'originalPrice')) || price;
  const stock = Math.max(0, Math.floor(Number(text(form, 'stock')) || 0));
  const sizes = form.getAll('sizes').map(String).map((v) => v.trim()).filter(Boolean).slice(0, 30);
  const colors = parseJson<{ name: string; hex: string }[]>('colors', [])
    .filter((c) => c && typeof c.name === 'string' && /^#[0-9a-f]{6}$/i.test(c.hex) && c.name.trim())
    .map((c) => ({ name: c.name.trim().slice(0, 30), hex: c.hex }))
    .slice(0, 12);
  const images = parseJson<string[]>('images', []).filter((u) => typeof u === 'string' && ownImageUrl(u, userId));

  const product = {
    name: text(form, 'name', 120),
    // Sneakers are listed with footwear; everything else under its department.
    category: productType === 'sneakers' ? 'footwear' : department,
    category_label: text(form, 'categoryLabel', 60) || productTypeLabel(productType),
    gender: department,
    product_type: productType,
    moods,
    plus_size: plusSize,
    collection: text(form, 'collection', 60),
    description: text(form, 'description', 2000),
    details: lines('details'),
    fabric: text(form, 'fabric', 120),
    fit: text(form, 'fit', 120),
    sizes,
    colors,
    images,
    price,
    original_price: mrp,
    stock,
    sku: text(form, 'sku', 40),
  };

  // Keep what the seller typed, so a mistake doesn't wipe the form.
  const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string')) as Record<string, string>;
  const fail = (error: string) => ({ error, fields });

  if (product.name.length < 2) return fail('Please enter the product name.');
  if (!DEPARTMENTS.some((d) => d.key === department)) return fail('Please choose Menswear, Womenswear or Kidswear.');
  if (!PRODUCT_TYPES.some((t) => t.key === productType)) return fail('Please choose the product type.');
  if (moods.length === 0) return fail('Please pick at least one mood.');
  if (product.description.length < 20) return fail('Please describe the product in at least 20 characters.');
  if (!Number.isFinite(price) || price < 1) return fail('Please enter the selling price in rupees.');
  if (!Number.isFinite(mrp) || mrp < price) return fail('The MRP can’t be lower than the selling price.');
  if (sizes.length === 0) return fail('Please choose at least one size.');
  if (images.length === 0) return fail('Please add at least one product photo.');
  if (images.length > MAX_IMAGES) return fail(`Add up to ${MAX_IMAGES} photos.`);

  const id = text(form, 'id', 40);
  let previousImages: string[] = [];
  if (id) {
    const { data: before } = await s.supabase
      .from('seller_products').select('images').eq('id', id).eq('owner_id', userId).maybeSingle();
    if (!before) return fail('That product no longer exists.');
    previousImages = before.images ?? [];
  }
  const { error } = id
    ? await s.supabase.from('seller_products').update(product).eq('id', id).eq('owner_id', userId)
    : await s.supabase.from('seller_products').insert({ ...product, shop_id: shop.id, owner_id: userId });
  if (error) return fail('Could not save the product. Please try again.');
  // Photos taken off the listing are deleted from storage.
  await removeImages(s.supabase, userId, previousImages.filter((u) => !images.includes(u)));

  revalidatePath('/dashboard');
  redirect(`/dashboard?saved=${id ? 'updated' : 'added'}`);
}

/** Removes photos from storage that belong to this seller and are no longer used. */
async function removeImages(supabase: NonNullable<Awaited<ReturnType<typeof getServerSupabase>>>, userId: string, urls: string[]) {
  const prefix = `${SUPABASE_URL}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}/`;
  const paths = urls.filter((u) => ownImageUrl(u, userId)).map((u) => u.slice(prefix.length));
  if (paths.length) await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove(paths);
}

export async function deleteProduct(form: FormData) {
  const s = await session();
  if (!s) return;
  const id = text(form, 'id', 40);
  const { data } = await s.supabase
    .from('seller_products')
    .delete()
    .eq('id', id)
    .eq('owner_id', s.account.userId)
    .select('images')
    .maybeSingle();
  if (data?.images) await removeImages(s.supabase, s.account.userId, data.images);
  revalidatePath('/dashboard');
}

export async function discardUploads(urls: string[]) {
  const s = await session();
  if (!s || !Array.isArray(urls)) return;
  await removeImages(s.supabase, s.account.userId, urls.slice(0, MAX_IMAGES * 2));
}

// ─── Review (store owner) ────────────────────────────────────────────────────

export async function reviewProduct(form: FormData) {
  const s = await session();
  if (!s || s.account.profile.role !== 'owner') return;
  const decision = text(form, 'decision');
  if (decision !== 'approved' && decision !== 'rejected' && decision !== 'pending') return;
  await s.supabase
    .from('seller_products')
    .update({ status: decision, review_note: decision === 'rejected' ? text(form, 'note', 300) : '' })
    .eq('id', text(form, 'id', 40));
  revalidatePath('/dashboard');
}
