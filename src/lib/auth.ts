import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { getServerSupabase } from '@/lib/supabase/server';

export type AccountRole = 'customer' | 'business' | 'owner';

export interface Profile {
  id: string;
  role: AccountRole;
  full_name: string;
  phone: string;
  city: string;
  created_at: string;
}

export interface Shop {
  id: string;
  owner_id: string;
  brand_name: string;
  description: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  gst_number: string;
  logo_url: string;
}

export interface Account {
  userId: string;
  email: string;
  profile: Profile;
}

/** The signed-in account, checked with Supabase on every request, or null. */
export const getAccount = cache(async (): Promise<Account | null> => {
  // Always check per request, never at build time, even before Supabase is set up.
  await connection();
  const supabase = await getServerSupabase();
  if (!supabase) return null;
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return null;
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  if (!profile) return null;
  return { userId: user.id, email: user.email ?? '', profile: profile as Profile };
});

/** The signed-in account; sends anyone else to the login page. */
export async function requireAccount(next: string): Promise<Account> {
  const account = await getAccount();
  if (!account) redirect(`/login?next=${encodeURIComponent(next)}`);
  return account;
}

/** Where each kind of account lands after signing in. */
export function homeFor(role: AccountRole): string {
  return role === 'customer' ? '/account' : '/dashboard';
}

/** Only allow redirects to paths on this site. */
export function safeNext(next: unknown, fallback: string): string {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') ? next : fallback;
}
