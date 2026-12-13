import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_KEY, SUPABASE_URL, isSupabaseConfigured } from './config';

let publicClient: SupabaseClient | null = null;

/** A signed-out Supabase client for public data, such as approved listings. */
export function getPublicSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  publicClient ??= createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  return publicClient;
}
