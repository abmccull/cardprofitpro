import { describe, expect, it } from 'vitest';
import { calculateMarketInsights, extractSalePrice } from './market-insights';

describe('calculateMarketInsights', () => {
  it('returns null when there are no valid prices', () => {
    expect(calculateMarketInsights([])).toBeNull();
    expect(calculateMarketInsights([Number.NaN])).toBeNull();
  });

  it('computes average, min, max, and count', () => {
    expect(calculateMarketInsights([10, 30, 20])).toEqual({
      averagePrice: 20,
      minPrice: 10,
      maxPrice: 30,
      totalSales: 3,
    });
  });
});

describe('extractSalePrice', () => {
  it('reads numeric and nested eBay price shapes', () => {
    expect(extractSalePrice({ price: 12 })).toBe(12);
    expect(extractSalePrice({ price: { value: 15.5 } })).toBe(15.5);
    expect(extractSalePrice({ price: { value: '9.99' } })).toBe(9.99);
  });

  it('returns null for unknown payloads', () => {
    expect(extractSalePrice(null)).toBeNull();
    expect(extractSalePrice({ price: { currency: 'USD' } })).toBeNull();
  });
});
