import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/supabase/types';

function getBrowserConfig(): { url: string; key: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Missing Supabase browser configuration');
  }
  return { url, key };
}

export function createClientComponentClient<
  TDatabase = Database,
>(_options?: unknown): SupabaseClient<TDatabase> {
  const { url, key } = getBrowserConfig();
  return createClient<TDatabase>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function createRouteHandlerClient<
  TDatabase = Database,
>(_context?: unknown): SupabaseClient<TDatabase> {
  return createClientComponentClient<TDatabase>();
}

export function createServerComponentClient<
  TDatabase = Database,
>(_context?: unknown): SupabaseClient<TDatabase> {
  return createClientComponentClient<TDatabase>();
}

export function createServerActionClient<
  TDatabase = Database,
>(_context?: unknown): SupabaseClient<TDatabase> {
  return createClientComponentClient<TDatabase>();
}
