'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { signIn, type FormState } from '@/app/auth/actions';
import { Field, FormMessage, PasswordField, SubmitButton } from './fields';

export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const [state, action] = useActionState<FormState, FormData>(signIn, { error: notice });
  return (
    <form action={action} className="space-y-5">
      <FormMessage error={state.error} message={state.message} />
      {next && <input type="hidden" name="next" value={next} />}
      <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={state.fields?.email} />
      <PasswordField label="Password" name="password" autoComplete="current-password" required />
      <div className="text-right -mt-2">
        <Link href="/forgot-password" className="text-xs text-neutral-600 underline underline-offset-4 hover:text-neutral-900">
          Forgot password?
        </Link>
      </div>
      <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
    </form>
  );
}
