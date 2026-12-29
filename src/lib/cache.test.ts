import { afterEach, describe, expect, it, vi } from 'vitest';
import { Cache } from './cache';

describe('Cache', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('stores and returns a value before TTL expiry', async () => {
    const cache = new Cache();
    await cache.set('token', 'abc', 60);
    await expect(cache.get('token')).resolves.toBe('abc');
  });

  it('returns null for missing keys', async () => {
    const cache = new Cache();
    await expect(cache.get('missing')).resolves.toBeNull();
  });

  it('expires values after the TTL', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-29T00:00:00.000Z'));
    const cache = new Cache();
    await cache.set('token', 'abc', 1);
    vi.setSystemTime(new Date('2026-12-29T00:00:02.000Z'));
    await expect(cache.get('token')).resolves.toBeNull();
  });

  it('deletes and clears entries', async () => {
    const cache = new Cache();
    await cache.set('a', '1', 60);
    await cache.set('b', '2', 60);
    await cache.delete('a');
    await expect(cache.get('a')).resolves.toBeNull();
    await cache.clear();
    await expect(cache.get('b')).resolves.toBeNull();
  });
});
