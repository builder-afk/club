'use client';

import { useActionState } from 'react';
import { updateProfile } from '@/app/dashboard/actions';
import type { FormState } from '@/app/auth/actions';
import { Field, FormMessage, SubmitButton } from '@/components/auth/fields';
import type { Profile } from '@/lib/auth';

export function ProfileForm({ profile, email }: { profile: Profile; email: string }) {
  const [state, action] = useActionState<FormState, FormData>(updateProfile, {});
  return (
    <form action={action} className="space-y-5">
      <FormMessage error={state.error} message={state.message} />
      <Field label="Email" value={email} disabled readOnly />
      <Field label="Full name" name="fullName" autoComplete="name" required defaultValue={profile.full_name} />
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" defaultValue={profile.phone} />
        <Field label="City" name="city" autoComplete="address-level2" defaultValue={profile.city} />
      </div>
      <div className="sm:w-56"><SubmitButton pendingText="Saving…">Save details</SubmitButton></div>
    </form>
  );
}
