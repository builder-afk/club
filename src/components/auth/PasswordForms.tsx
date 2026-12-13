'use client';

import { useActionState } from 'react';
import { requestPasswordReset, updatePassword, type FormState } from '@/app/auth/actions';
import { Field, FormMessage, PasswordField, SubmitButton } from './fields';

export function ForgotPasswordForm() {
  const [state, action] = useActionState<FormState, FormData>(requestPasswordReset, {});
  return (
    <form action={action} className="space-y-5">
      <FormMessage error={state.error} message={state.message} />
      <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={state.fields?.email} />
      <SubmitButton pendingText="Sending…">Send reset link</SubmitButton>
    </form>
  );
}

export function NewPasswordForm() {
  const [state, action] = useActionState<FormState, FormData>(updatePassword, {});
  return (
    <form action={action} className="space-y-5">
      <FormMessage error={state.error} message={state.message} />
      <PasswordField label="New password" name="password" autoComplete="new-password" required minLength={8} />
      <PasswordField label="Confirm new password" name="confirm" autoComplete="new-password" required minLength={8} />
      <SubmitButton pendingText="Saving…">Save password</SubmitButton>
    </form>
  );
}
