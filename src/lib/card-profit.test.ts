import { describe, expect, it } from 'vitest';
import {
  calculateAllInCost,
  calculateCardProfit,
  summarizeCardAnalytics,
} from './card-profit';

describe('calculateAllInCost', () => {
  it('adds purchase, grading, tax, and shipping', () => {
    expect(
      calculateAllInCost({
        purchasePrice: 50,
        gradingCost: 25,
        taxes: 4,
        shipping: 6,
      })
    ).toBe(85);
  });
});

describe('calculateCardProfit', () => {
  it('uses current value for unsold cards', () => {
    const result = calculateCardProfit({
      purchasePrice: 40,
      currentValue: 90,
      gradingCost: 10,
    });
    expect(result.allInCost).toBe(50);
    expect(result.profit).toBe(40);
    expect(result.roi).toBe(80);
  });

  it('uses sale proceeds minus fees for sold cards', () => {
    const result = calculateCardProfit({
      purchasePrice: 40,
      currentValue: 90,
      salePrice: 120,
      sellingFees: 15,
      isSold: true,
    });
    expect(result.proceeds).toBe(105);
    expect(result.profit).toBe(65);
  });

  it('returns 0 ROI when all-in cost is 0', () => {
    expect(
      calculateCardProfit({ purchasePrice: 0, currentValue: 10 }).roi
    ).toBe(0);
  });
});

describe('summarizeCardAnalytics', () => {
  it('aggregates totals and ranks best performers', () => {
    const summary = summarizeCardAnalytics([
      { purchase_price: 10, current_value: 30 },
      { purchase_price: 50, current_value: 40 },
      { purchase_price: 0, current_value: 5 },
    ]);

    expect(summary.totalCards).toBe(3);
    expect(summary.totalValue).toBe(75);
    expect(summary.totalCost).toBe(60);
    expect(summary.totalProfit).toBe(15);
    expect(summary.bestPerformers[0]?.profit_percentage).toBe(200);
  });
});
