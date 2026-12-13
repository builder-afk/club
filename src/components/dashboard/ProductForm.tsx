'use client';

import Link from 'next/link';
import { useActionState, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ImagePlus, Loader2, Plus, Star, X } from 'lucide-react';
import { discardUploads, saveProduct } from '@/app/dashboard/actions';
import type { FormState } from '@/app/auth/actions';
import { Field, FormMessage, SubmitButton } from '@/components/auth/fields';
import { getBrowserSupabase } from '@/lib/supabase/client';
import { PRODUCT_IMAGES_BUCKET } from '@/lib/supabase/config';
import {
  DEPARTMENTS, MAX_IMAGE_BYTES, MAX_IMAGES, MOODS, PRODUCT_TYPES, SIZE_PRESETS,
  departmentOf, type DepartmentKey, type MoodKey, type ProductTypeKey, type SellerProductRow,
} from '@/lib/sellerProducts';

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_EDGE = 1600;

const selectClass =
  'mt-1.5 block w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900';

/** Shrinks a photo to at most 1600px on its long edge, as WebP, so listings load quickly. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not read that photo.'))), 'image/webp', 0.86)
  );
}

function sizePresetFor(type: string, department: string, plusSize: boolean): string[] {
  if (type === 'sneakers') return SIZE_PRESETS.footwear;
  if (department === 'kids') return SIZE_PRESETS.kids;
  return plusSize ? SIZE_PRESETS.plus : SIZE_PRESETS.apparel;
}

function Textarea({ label, hint, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-neutral-800">{label}</span>
      <textarea {...props} className={`${selectClass} resize-y`} />
      {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
    </label>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
      <h2 className="text-base font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm text-neutral-500">{description}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

const chipClass = (on: boolean) =>
  `cursor-pointer select-none rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900 ${
    on ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 hover:border-neutral-900'}`;

export function ProductForm({ product, userId, brandName, initialDepartment, initialType }: {
  product?: SellerProductRow;
  userId: string;
  brandName: string;
  initialDepartment?: DepartmentKey;
  initialType?: ProductTypeKey;
}) {
  const [state, action] = useActionState<FormState, FormData>(saveProduct, {});
  const f = state.fields ?? {};
  const value = (key: string, fallback: string | number | undefined) => f[key] ?? (fallback === undefined ? '' : String(fallback));

  const savedDept = product ? departmentOf(product) : undefined;
  const [department, setDepartment] = useState<string>(
    f.department ?? (savedDept && savedDept !== 'unisex' ? savedDept : initialDepartment ?? '')
  );
  const [productType, setProductType] = useState<string>(f.productType ?? product?.product_type ?? initialType ?? '');
  const [moods, setMoods] = useState<MoodKey[]>(product?.moods ?? []);
  const [plusSize, setPlusSize] = useState(product?.plus_size ?? false);
  const [sizes, setSizes] = useState<string[]>(product?.sizes ?? []);
  const [customSize, setCustomSize] = useState('');
  const [colors, setColors] = useState(product?.colors?.length ? product.colors : [{ name: '', hex: '#111111' }]);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const uploadedHere = useRef<string[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);

  const preset = useMemo(() => sizePresetFor(productType, department, plusSize), [productType, department, plusSize]);
  const toggleMood = (m: MoodKey) => setMoods((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]));
  const sizeChoices = useMemo(() => [...preset, ...sizes.filter((s) => !preset.includes(s))], [preset, sizes]);

  const toggleSize = (size: string) =>
    setSizes((cur) => (cur.includes(size) ? cur.filter((s) => s !== size) : [...cur, size]));

  const addCustomSize = () => {
    const size = customSize.trim().slice(0, 16);
    if (size && !sizes.includes(size)) setSizes((cur) => [...cur, size]);
    setCustomSize('');
  };

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploadError('');
    const supabase = getBrowserSupabase();
    if (!supabase) return setUploadError('Photo uploads are not switched on yet.');
    const room = MAX_IMAGES - images.length;
    const chosen = [...files].slice(0, room);
    if (files.length > room) setUploadError(`You can add up to ${MAX_IMAGES} photos.`);

    setUploading((n) => n + chosen.length);
    for (const file of chosen) {
      try {
        if (!IMAGE_TYPES.includes(file.type)) throw new Error(`${file.name}: use a JPG, PNG or WebP photo.`);
        if (file.size > MAX_IMAGE_BYTES * 4) throw new Error(`${file.name} is too large (max 20 MB).`);
        const blob = await shrink(file);
        if (blob.size > MAX_IMAGE_BYTES) throw new Error(`${file.name} is still over 5 MB after resizing.`);
        const path = `${userId}/${crypto.randomUUID()}.webp`;
        const { error } = await supabase.storage
          .from(PRODUCT_IMAGES_BUCKET)
          .upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' });
        if (error) throw new Error(`${file.name} could not be uploaded. Please try again.`);
        const url = supabase.storage.from(PRODUCT_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
        uploadedHere.current.push(url);
        setImages((cur) => [...cur, url]);
      } catch (err) {
        setUploadError(err instanceof Error ? err.message : 'A photo could not be uploaded.');
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (fileInput.current) fileInput.current.value = '';
  }

  function removeImage(url: string) {
    setImages((cur) => cur.filter((u) => u !== url));
    // A photo uploaded during this visit isn't saved anywhere yet, so delete it now.
    if (uploadedHere.current.includes(url)) void discardUploads([url]);
  }

  const makeCover = (url: string) => setImages((cur) => [url, ...cur.filter((u) => u !== url)]);

  return (
    <form action={action} className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900">
          <ArrowLeft className="w-4 h-4" aria-hidden /> All products
        </Link>
        <p className="text-xs text-neutral-500">Sold as <strong className="text-neutral-800">{brandName}</strong></p>
      </div>

      <FormMessage error={state.error} />
      {product && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <input type="hidden" name="colors" value={JSON.stringify(colors.filter((c) => c.name.trim()))} />

      <Section title="Photos" description={`Up to ${MAX_IMAGES} photos. The first one is the cover shown in listings.`}>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {images.map((url, i) => (
            <div key={url} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-100 border border-neutral-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
              {i === 0 ? (
                <span className="absolute left-1.5 bottom-1.5 rounded-full bg-neutral-900 text-white text-[10px] font-semibold px-2 py-0.5">Cover</span>
              ) : (
                <button type="button" onClick={() => makeCover(url)} aria-label={`Make photo ${i + 1} the cover`}
                  className="absolute left-1.5 bottom-1.5 grid place-items-center w-7 h-7 rounded-full bg-white/90 text-neutral-800 hover:bg-white">
                  <Star className="w-3.5 h-3.5" aria-hidden />
                </button>
              )}
              <button type="button" onClick={() => removeImage(url)} aria-label={`Remove photo ${i + 1}`}
                className="absolute right-1.5 top-1.5 grid place-items-center w-7 h-7 rounded-full bg-white/90 text-neutral-800 hover:bg-white">
                <X className="w-3.5 h-3.5" aria-hidden />
              </button>
            </div>
          ))}
          {Array.from({ length: uploading }, (_, i) => (
            <div key={`up-${i}`} className="aspect-[3/4] grid place-items-center rounded-xl bg-neutral-100 border border-neutral-200">
              <Loader2 className="w-5 h-5 animate-spin text-neutral-500" aria-label="Uploading" />
            </div>
          ))}
          {images.length + uploading < MAX_IMAGES && (
            <label className="aspect-[3/4] grid place-items-center rounded-xl border-2 border-dashed border-neutral-300 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900 cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900">
              <span className="flex flex-col items-center gap-1 text-xs font-medium">
                <ImagePlus className="w-5 h-5" aria-hidden /> Add photos
              </span>
              <input ref={fileInput} type="file" accept={IMAGE_TYPES.join(',')} multiple className="sr-only"
                onChange={(e) => upload(e.target.files)} />
            </label>
          )}
        </div>
        {uploadError && <p role="alert" className="text-sm text-red-700">{uploadError}</p>}
      </Section>

      <Section title="Basics">
        <Field label="Product name" name="name" required maxLength={120} defaultValue={value('name', product?.name)}
          placeholder="e.g. Chanderi Silk Kurta Set" />
        <fieldset>
          <legend className="text-sm font-medium text-neutral-800">Department</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {DEPARTMENTS.map((d) => (
              <label key={d.key} className={`${chipClass(department === d.key)} rounded-xl text-center py-2.5 font-medium`}>
                <input type="radio" name="department" value={d.key} required checked={department === d.key}
                  onChange={() => setDepartment(d.key)} className="sr-only" />
                {d.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium text-neutral-800">Product type</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRODUCT_TYPES.map((t) => (
              <label key={t.key} className={chipClass(productType === t.key)}>
                <input type="radio" name="productType" value={t.key} required checked={productType === t.key}
                  onChange={() => setProductType(t.key)} className="sr-only" />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-start gap-3 rounded-xl border border-neutral-200 p-4 cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900">
          <input type="checkbox" name="plusSize" checked={plusSize} onChange={(e) => setPlusSize(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-neutral-900" />
          <span>
            <span className="block text-sm font-medium">Plus size</span>
            <span className="block text-xs text-neutral-500">Cut for bigger bodies, from XL up to 6XL. Shows in the Plus size section.</span>
          </span>
        </label>
        <fieldset>
          <legend className="text-sm font-medium text-neutral-800">Mood</legend>
          <p className="text-xs text-neutral-500 mt-0.5">The occasions or styles it suits. Pick one or more.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {MOODS.map((m) => (
              <label key={m.key} className={chipClass(moods.includes(m.key))}>
                <input type="checkbox" name="moods" value={m.key} checked={moods.includes(m.key)}
                  onChange={() => toggleMood(m.key)} className="sr-only" />
                {m.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Style name (optional)" name="categoryLabel" maxLength={60} defaultValue={value('categoryLabel', product?.category_label)}
            placeholder="e.g. Oxford Shirt, Baggy Jeans" hint="Shown on the product card instead of the type." />
          <Field label="Collection (optional)" name="collection" maxLength={60} defaultValue={value('collection', product?.collection)}
            placeholder="e.g. Festive Edit 2026" />
        </div>
        <Textarea label="Description" name="description" required rows={4} minLength={20} maxLength={2000}
          defaultValue={value('description', product?.description)} hint="At least 20 characters. What makes it special?" />
        <Textarea label="Highlights (one per line)" name="details" rows={4}
          defaultValue={value('details', product?.details?.join('\n'))} placeholder={'Hand-embroidered neckline\nMachine washable'} />
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Fabric" name="fabric" maxLength={120} defaultValue={value('fabric', product?.fabric)} placeholder="e.g. 100% Cotton" />
          <Field label="Fit" name="fit" maxLength={120} defaultValue={value('fit', product?.fit)} placeholder="e.g. Regular fit" />
        </div>
      </Section>

      <Section title="Price & stock" description="Prices are in rupees. Put the MRP higher than the price to show a discount.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Field label="Selling price (₹)" name="price" inputMode="numeric" required defaultValue={value('price', product?.price)} placeholder="1999" />
          <Field label="MRP (₹)" name="originalPrice" inputMode="numeric" defaultValue={value('originalPrice', product?.original_price)} placeholder="2499" />
          <Field label="Stock (pieces)" name="stock" type="number" min={0} defaultValue={value('stock', product?.stock ?? 1)} />
          <Field label="SKU (optional)" name="sku" maxLength={40} defaultValue={value('sku', product?.sku)} />
        </div>
      </Section>

      <Section title="Sizes" description="Tap every size you have.">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sizes">
          {sizeChoices.map((size) => {
            const on = sizes.includes(size);
            return (
              <label key={size} className={`cursor-pointer select-none rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900 ${
                on ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 hover:border-neutral-900'}`}>
                <input type="checkbox" name="sizes" value={size} checked={on} onChange={() => toggleSize(size)} className="sr-only" />
                {size}
              </label>
            );
          })}
        </div>
        <div className="flex gap-2 max-w-xs">
          <input value={customSize} onChange={(e) => setCustomSize(e.target.value)} maxLength={16}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCustomSize(); } }}
            placeholder="Other size, e.g. 32W" aria-label="Other size" className={`${selectClass} mt-0`} />
          <button type="button" onClick={addCustomSize} className="shrink-0 rounded-xl border border-neutral-300 px-3 text-sm hover:border-neutral-900">Add</button>
        </div>
      </Section>

      <Section title="Colours">
        <div className="space-y-3">
          {colors.map((c, i) => (
            <div key={i} className="flex items-center gap-3">
              <input type="color" value={c.hex} aria-label={`Colour ${i + 1} swatch`}
                onChange={(e) => setColors((cur) => cur.map((x, j) => (j === i ? { ...x, hex: e.target.value } : x)))}
                className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border border-neutral-300 bg-white p-1" />
              <input value={c.name} maxLength={30} placeholder="Colour name, e.g. Ruby Wine" aria-label={`Colour ${i + 1} name`}
                onChange={(e) => setColors((cur) => cur.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                className={`${selectClass} mt-0`} />
              {colors.length > 1 && (
                <button type="button" onClick={() => setColors((cur) => cur.filter((_, j) => j !== i))}
                  aria-label={`Remove colour ${i + 1}`} className="p-2 text-neutral-500 hover:text-neutral-900">
                  <X className="w-4 h-4" aria-hidden />
                </button>
              )}
            </div>
          ))}
        </div>
        {colors.length < 12 && (
          <button type="button" onClick={() => setColors((cur) => [...cur, { name: '', hex: '#ffffff' }])}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-neutral-900">
            <Plus className="w-4 h-4" aria-hidden /> Add colour
          </button>
        )}
      </Section>

      <div className="sticky bottom-0 -mx-4 sm:mx-0 border-t sm:border sm:rounded-2xl border-neutral-200 bg-white/95 backdrop-blur px-4 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-neutral-500">
          {product?.status === 'approved' ? 'Saving changes sends this product for review again.' : 'Your product goes live once Clubhouse approves it.'}
        </p>
        <div className="w-full sm:w-56">
          {uploading > 0 ? (
            <button type="button" disabled className="w-full rounded-full bg-neutral-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Uploading photos…
            </button>
          ) : (
            <SubmitButton pendingText="Saving…">{product ? 'Save changes' : 'Submit for review'}</SubmitButton>
          )}
        </div>
      </div>
    </form>
  );
}
