import { describe, expect, it } from 'vitest';
import { createErrorResponse, getErrorMessage } from './error-utils';

describe('getErrorMessage', () => {
  it('reads Error instances', () => {
    expect(getErrorMessage(new Error('boom'))).toBe('boom');
  });

  it('stringifies unknown values', () => {
    expect(getErrorMessage('nope')).toBe('nope');
    expect(getErrorMessage(42)).toBe('42');
  });
});

describe('createErrorResponse', () => {
  it('returns a JSON error payload with the given status', async () => {
    const response = createErrorResponse('Failed', 'details', 418);
    expect(response.status).toBe(418);
    await expect(response.json()).resolves.toEqual({
      error: 'Failed',
      details: 'details',
    });
  });
});
