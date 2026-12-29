import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/supabase/types';

let browserAccessToken: string | null = null;

type ClerkBrowserSession = {
  getToken: (options?: { template?: string }) => Promise<string | null>;
};

export type CompatClientOptions = {
  supabaseUrl?: string;
  supabaseKey?: string;
  options?: {
    auth?: {
      persistSession?: boolean;
      autoRefreshToken?: boolean;
      detectSessionInUrl?: boolean;
    };
    global?: {
      fetch?: typeof fetch;
      headers?: Record<string, string>;
    };
  };
};

export function applySupabaseAccessToken(
  headers: HeadersInit | undefined,
  token: string | null
): Headers {
  const nextHeaders = new Headers(headers);
  if (token) {
    nextHeaders.set('Authorization', `Bearer ${token}`);
  }
  return nextHeaders;
}

export function setBrowserSupabaseAccessToken(token: string | null): void {
  browserAccessToken = token;
}

async function getBrowserSupabaseAccessToken(): Promise<string | null> {
  if (typeof window !== 'undefined') {
    const clerk = (
      window as Window & {
        Clerk?: { session?: ClerkBrowserSession | null };
      }
    ).Clerk;
    try {
      const token = await clerk?.session?.getToken({ template: 'supabase' });
      if (token) {
        browserAccessToken = token;
        return token;
      }
    } catch {
      // Fall back to the token cached by AuthProvider.
    }
  }
  return browserAccessToken;
}

function getBrowserConfig(options?: CompatClientOptions): { url: string; key: string } {
  const url = options?.supabaseUrl ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = options?.supabaseKey ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Missing Supabase browser configuration');
  }
  return { url, key };
}

export function createAuthenticatedSupabaseClient<TDatabase>(
  url: string,
  key: string,
  getAccessToken: () => Promise<string | null>,
  options?: CompatClientOptions['options']
): SupabaseClient<TDatabase> {
  const baseFetch = options?.global?.fetch ?? fetch;
  return createClient<TDatabase>(url, key, {
    auth: {
      persistSession: options?.auth?.persistSession ?? false,
      autoRefreshToken: options?.auth?.autoRefreshToken ?? false,
      detectSessionInUrl: options?.auth?.detectSessionInUrl ?? false,
    },
    global: {
      headers: options?.global?.headers,
      fetch: async (input, init) => {
        const token = await getAccessToken();
        return baseFetch(input, {
          ...init,
          headers: applySupabaseAccessToken(init?.headers, token),
        });
      },
    },
  });
}

export function createClientComponentClient<TDatabase = Database>(
  options?: CompatClientOptions
): SupabaseClient<TDatabase> {
  const { url, key } = getBrowserConfig(options);
  return createAuthenticatedSupabaseClient<TDatabase>(
    url,
    key,
    getBrowserSupabaseAccessToken,
    options?.options
  );
}
