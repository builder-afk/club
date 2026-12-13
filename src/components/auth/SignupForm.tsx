'use client';

import { useActionState, useState } from 'react';
import { Store, User } from 'lucide-react';
import { signUp, type FormState } from '@/app/auth/actions';
import { Field, FormMessage, PasswordField, SubmitButton } from './fields';

type AccountType = 'customer' | 'business';

const TYPES: { value: AccountType; label: string; blurb: string; Icon: typeof User }[] = [
  { value: 'customer', label: 'Customer', blurb: 'Shop, save favourites and order', Icon: User },
  { value: 'business', label: 'Business', blurb: 'List your brand’s products', Icon: Store },
];

export function SignupForm({ initialType }: { initialType: AccountType }) {
  const [state, action] = useActionState<FormState, FormData>(signUp, {});
  const [type, setType] = useState<AccountType>((state.fields?.accountType as AccountType) ?? initialType);
  const f = state.fields ?? {};

  if (state.message) return <FormMessage message={state.message} />;

  return (
    <form action={action} className="space-y-5">
      <FormMessage error={state.error} />
      <fieldset>
        <legend className="text-sm font-medium text-neutral-800 mb-2">I’m signing up as</legend>
        <div className="grid grid-cols-2 gap-3">
          {TYPES.map(({ value, label, blurb, Icon }) => (
            <label
              key={value}
              className={`cursor-pointer rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-900 ${
                type === value ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-200 hover:border-neutral-400'
              }`}
            >
              <input
                type="radio"
                name="accountType"
                value={value}
                checked={type === value}
                onChange={() => setType(value)}
                className="sr-only"
              />
              <Icon className="w-5 h-5" aria-hidden />
              <span className="mt-2 block text-sm font-semibold">{label}</span>
              <span className="mt-0.5 block text-xs text-neutral-500">{blurb}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Full name" name="fullName" autoComplete="name" required defaultValue={f.fullName} />
      {type === 'business' && (
        <Field
          label="Shop / brand name"
          name="brandName"
          required
          maxLength={60}
          defaultValue={f.brandName}
          hint="Shown on every product you list."
        />
      )}
      <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={f.email} />
      <Field
        label={type === 'business' ? 'Business phone / WhatsApp' : 'Phone (optional)'}
        name="phone"
        type="tel"
        autoComplete="tel"
        required={type === 'business'}
        defaultValue={f.phone}
        placeholder="+91 98765 43210"
      />
      <PasswordField label="Password" name="password" autoComplete="new-password" required minLength={8} />
      <p className="-mt-3 text-xs text-neutral-500">At least 8 characters.</p>
      <SubmitButton pendingText="Creating account…">Create account</SubmitButton>
    </form>
  );
}
