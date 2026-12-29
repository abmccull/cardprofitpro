import { auth } from '@clerk/nextjs/server';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/supabase/types';
import { createAuthenticatedSupabaseClient } from '@/lib/supabase/compat';

function getServerConfig(): { url: string; key: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Missing Supabase browser configuration');
  }
  return { url, key };
}

export async function getClerkSupabaseAccessToken(): Promise<string | null> {
  try {
    const session = await auth();
    if (!session.userId) {
      return null;
    }
    return (await session.getToken({ template: 'supabase' })) ?? null;
  } catch {
    return null;
  }
}

export async function createRouteHandlerClient<TDatabase = Database>(
  _context?: unknown
): Promise<SupabaseClient<TDatabase>> {
  const { url, key } = getServerConfig();
  return createAuthenticatedSupabaseClient<TDatabase>(
    url,
    key,
    getClerkSupabaseAccessToken
  );
}

export async function createServerComponentClient<TDatabase = Database>(
  _context?: unknown
): Promise<SupabaseClient<TDatabase>> {
  return createRouteHandlerClient<TDatabase>(_context);
}

export async function createServerActionClient<TDatabase = Database>(
  _context?: unknown
): Promise<SupabaseClient<TDatabase>> {
  return createRouteHandlerClient<TDatabase>(_context);
}
