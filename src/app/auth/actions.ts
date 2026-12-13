'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getServerSupabase } from '@/lib/supabase/server';
import { homeFor, safeNext, type AccountRole } from '@/lib/auth';

export interface FormState {
  error?: string;
  message?: string;
  fields?: Record<string, string>;
}

const NOT_CONFIGURED = 'Accounts are not switched on yet. Please try again later.';
const MIN_PASSWORD = 8;

const text = (form: FormData, key: string) => String(form.get(key) ?? '').trim();

async function siteOrigin() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

/** Supabase's error text, reworded where shoppers would find it unclear. */
function friendly(message: string) {
  if (/invalid login credentials/i.test(message)) return 'That email and password don’t match an account.';
  if (/email not confirmed/i.test(message)) return 'Please confirm your email first. Check your inbox for our link.';
  if (/already registered|already exists/i.test(message)) return 'An account with this email already exists. Try logging in.';
  if (/rate limit/i.test(message)) return 'Too many attempts. Please wait a minute and try again.';
  return message;
}

export async function signIn(_prev: FormState, form: FormData): Promise<FormState> {
  const supabase = await getServerSupabase();
  if (!supabase) return { error: NOT_CONFIGURED };
  const email = text(form, 'email');
  const password = String(form.get('password') ?? '');
  if (!email || !password) return { error: 'Enter your email and password.', fields: { email } };

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: friendly(error?.message ?? 'Could not log in.'), fields: { email } };

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', data.user.id).single();
  const role = (profile?.role ?? 'customer') as AccountRole;
  redirect(safeNext(form.get('next'), homeFor(role)));
}

export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  const supabase = await getServerSupabase();
  if (!supabase) return { error: NOT_CONFIGURED };

  const accountType = text(form, 'accountType') === 'business' ? 'business' : 'customer';
  const fields = {
    accountType,
    fullName: text(form, 'fullName'),
    email: text(form, 'email'),
    phone: text(form, 'phone'),
    brandName: text(form, 'brandName'),
  };
  const password = String(form.get('password') ?? '');

  if (fields.fullName.length < 2) return { error: 'Please enter your name.', fields };
  if (!/^\S+@\S+\.\S+$/.test(fields.email)) return { error: 'Please enter a valid email.', fields };
  if (password.length < MIN_PASSWORD) return { error: `Use a password of at least ${MIN_PASSWORD} characters.`, fields };
  if (accountType === 'business') {
    if (fields.brandName.length < 2) return { error: 'Please enter your shop or brand name.', fields };
    if (fields.brandName.length > 60) return { error: 'Keep the brand name under 60 characters.', fields };
    if (!/^[+\d][\d\s-]{7,}$/.test(fields.phone)) return { error: 'Please enter a phone number customers can reach.', fields };
  }

  const { data, error } = await supabase.auth.signUp({
    email: fields.email,
    password,
    options: {
      emailRedirectTo: `${await siteOrigin()}/auth/confirm?next=${accountType === 'business' ? '/dashboard' : '/account'}`,
      data: {
        account_type: accountType,
        full_name: fields.fullName,
        phone: fields.phone,
        brand_name: accountType === 'business' ? fields.brandName : '',
      },
    },
  });
  if (error) return { error: friendly(error.message), fields };

  // With email confirmation switched off in Supabase, the account is signed in straight away.
  if (data.session) redirect(accountType === 'business' ? '/dashboard' : '/account');
  return { message: `Almost done! We sent a confirmation link to ${fields.email}. Open it to finish signing up.` };
}

export async function signOut() {
  const supabase = await getServerSupabase();
  await supabase?.auth.signOut();
  redirect('/');
}

export async function requestPasswordReset(_prev: FormState, form: FormData): Promise<FormState> {
  const supabase = await getServerSupabase();
  if (!supabase) return { error: NOT_CONFIGURED };
  const email = text(form, 'email');
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: 'Please enter a valid email.', fields: { email } };
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/confirm?next=/account/password`,
  });
  // Same reply either way, so this form can't be used to find out who has an account.
  return { message: 'If that email has an account, a reset link is on its way.' };
}

export async function updatePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const supabase = await getServerSupabase();
  if (!supabase) return { error: NOT_CONFIGURED };
  const password = String(form.get('password') ?? '');
  if (password.length < MIN_PASSWORD) return { error: `Use a password of at least ${MIN_PASSWORD} characters.` };
  if (password !== String(form.get('confirm') ?? '')) return { error: 'The two passwords don’t match.' };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: friendly(error.message) };
  return { message: 'Your password has been changed.' };
}
