import type { Database } from '@/types/database.types';
import { createAuthenticatedSupabaseClient } from '@/lib/supabase/compat';
import { getClerkSupabaseAccessToken } from '@/lib/supabase/compat-server';

export async function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  return createAuthenticatedSupabaseClient<Database>(
    supabaseUrl,
    supabaseKey,
    getClerkSupabaseAccessToken
  );
}
