'use client';

import { useActionState } from 'react';
import { updateShop } from '@/app/dashboard/actions';
import type { FormState } from '@/app/auth/actions';
import { Field, FormMessage, SubmitButton } from '@/components/auth/fields';
import type { Shop } from '@/lib/auth';

export function ShopForm({ shop }: { shop: Shop | null }) {
  const [state, action] = useActionState<FormState, FormData>(updateShop, {});
  return (
    <form action={action} className="space-y-5">
      <FormMessage error={state.error} message={state.message} />
      <Field label="Shop / brand name" name="brandName" required maxLength={60} defaultValue={shop?.brand_name}
        hint="Customers see this on every product you list." />
      <label className="block">
        <span className="text-sm font-medium text-neutral-800">About your brand</span>
        <textarea name="description" rows={4} maxLength={600} defaultValue={shop?.description}
          className="mt-1.5 block w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900" />
      </label>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Phone" name="phone" type="tel" defaultValue={shop?.phone} />
        <Field label="WhatsApp" name="whatsapp" type="tel" defaultValue={shop?.whatsapp} />
        <Field label="City" name="city" defaultValue={shop?.city} />
        <Field label="GST number (optional)" name="gstNumber" maxLength={15} defaultValue={shop?.gst_number} />
      </div>
      <Field label="Shop address" name="address" defaultValue={shop?.address} />
      <div className="sm:w-56"><SubmitButton pendingText="Saving…">Save shop</SubmitButton></div>
    </form>
  );
}
