import { describe, expect, it } from 'vitest';
import {
  calculateProfit,
  calculateROI,
  cn,
  formatCurrency,
  formatDate,
  formatPrice,
} from './utils';

describe('cn', () => {
  it('merges class names and prefers later tailwind utilities', () => {
    expect(cn('px-2', 'px-4', false && 'hidden', 'text-sm')).toBe('px-4 text-sm');
  });
});

describe('formatPrice', () => {
  it('formats USD by default', () => {
    expect(formatPrice(12.5)).toBe('$12.50');
  });
});

describe('formatCurrency', () => {
  it('returns a dash for missing amounts', () => {
    expect(formatCurrency(null)).toBe('-');
    expect(formatCurrency(undefined)).toBe('-');
  });

  it('formats numeric amounts as USD', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });
});

describe('formatDate', () => {
  it('returns a dash for missing dates', () => {
    expect(formatDate(null)).toBe('-');
    expect(formatDate(undefined)).toBe('-');
  });

  it('formats ISO dates in US short form', () => {
    expect(formatDate('2026-04-09T00:00:00.000Z')).toMatch(/Apr/);
  });
});

describe('calculateProfit', () => {
  it('subtracts purchase price, fees, and grading cost', () => {
    expect(calculateProfit(200, 80, 20, 25)).toBe(75);
  });
});

describe('calculateROI', () => {
  it('returns 0 when investment is 0', () => {
    expect(calculateROI(50, 0)).toBe(0);
  });

  it('returns profit as a percentage of investment', () => {
    expect(calculateROI(25, 100)).toBe(25);
  });
});
