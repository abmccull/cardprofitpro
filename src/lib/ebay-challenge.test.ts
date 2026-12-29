import { describe, expect, it } from 'vitest';
import {
  createEbayChallengeResponse,
  isAuthorizedEbayNotification,
} from './ebay-challenge';

describe('createEbayChallengeResponse', () => {
  it('hashes challenge, token, and endpoint in order', () => {
    const first = createEbayChallengeResponse('abc', 'token', 'https://example.com/hook');
    const second = createEbayChallengeResponse('abc', 'token', 'https://example.com/hook');
    const different = createEbayChallengeResponse('xyz', 'token', 'https://example.com/hook');
    expect(first).toBe(second);
    expect(first).toHaveLength(64);
    expect(first).not.toBe(different);
  });
});

describe('isAuthorizedEbayNotification', () => {
  it('accepts an exact token match', () => {
    expect(isAuthorizedEbayNotification('secret', 'secret')).toBe(true);
  });

  it('rejects missing, empty, or mismatched tokens', () => {
    expect(isAuthorizedEbayNotification(null, 'secret')).toBe(false);
    expect(isAuthorizedEbayNotification('secret', '')).toBe(false);
    expect(isAuthorizedEbayNotification('nope', 'secret')).toBe(false);
  });
});
