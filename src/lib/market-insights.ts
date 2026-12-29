export interface MarketInsights {
  averagePrice: number;
  minPrice: number;
  maxPrice: number;
  totalSales: number;
}

export function calculateMarketInsights(prices: number[]): MarketInsights | null {
  const validPrices = prices.filter((price) => Number.isFinite(price));
  if (validPrices.length === 0) {
    return null;
  }

  const total = validPrices.reduce((sum, price) => sum + price, 0);
  return {
    averagePrice: total / validPrices.length,
    minPrice: Math.min(...validPrices),
    maxPrice: Math.max(...validPrices),
    totalSales: validPrices.length,
  };
}

export function extractSalePrice(sale: unknown): number | null {
  if (typeof sale !== 'object' || sale === null) {
    return null;
  }
  const record = sale as { price?: unknown };
  if (typeof record.price === 'number') {
    return record.price;
  }
  if (typeof record.price === 'object' && record.price !== null) {
    const nested = record.price as { value?: unknown };
    if (typeof nested.value === 'number') {
      return nested.value;
    }
    if (typeof nested.value === 'string') {
      const parsed = Number.parseFloat(nested.value);
      return Number.isFinite(parsed) ? parsed : null;
    }
  }
  return null;
}
