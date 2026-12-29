import { describe, expect, it } from 'vitest';
import { applySupabaseAccessToken } from './compat';

describe('applySupabaseAccessToken', () => {
  it('sets a bearer token when a Clerk Supabase JWT is available', () => {
    const headers = applySupabaseAccessToken(
      { apikey: 'anon-key', Authorization: 'Bearer anon-key' },
      'clerk-supabase-jwt'
    );

    expect(headers.get('Authorization')).toBe('Bearer clerk-supabase-jwt');
    expect(headers.get('apikey')).toBe('anon-key');
  });

  it('leaves existing headers unchanged when no token is available', () => {
    const headers = applySupabaseAccessToken(
      { Authorization: 'Bearer anon-key' },
      null
    );

    expect(headers.get('Authorization')).toBe('Bearer anon-key');
  });
});
