import { describe, expect, it } from 'vitest';
import {
  calculateOpportunityScore,
  categorizeOpportunityScore,
} from './opportunity-score';

const strongCard = {
  rawAvg: 20,
  psa9Avg: 80,
  psa10Avg: 160,
  psa9Multiplier: 4,
  psa10Multiplier: 8,
  rawCount: 20,
  psa9Count: 15,
  psa10Count: 12,
};

const weakCard = {
  rawAvg: 400,
  psa9Avg: 410,
  psa10Avg: 420,
  psa9Multiplier: 1.02,
  psa10Multiplier: 1.05,
  rawCount: 2,
  psa9Count: 1,
  psa10Count: 0,
};

describe('calculateOpportunityScore', () => {
  it('scores a high-multiplier, high-profit card well above a thin opportunity', () => {
    const strong = calculateOpportunityScore(strongCard);
    const weak = calculateOpportunityScore(weakCard);
    expect(strong).toBeGreaterThan(weak);
    expect(strong).toBeGreaterThan(70);
    expect(weak).toBeLessThan(50);
  });

  it('treats missing PSA 9 data as zero contribution rather than throwing', () => {
    expect(() =>
      calculateOpportunityScore({
        ...strongCard,
        psa9Avg: null,
        psa9Multiplier: null,
      })
    ).not.toThrow();
  });

  it('clamps invalid multipliers instead of returning NaN', () => {
    const score = calculateOpportunityScore({
      ...weakCard,
      psa10Multiplier: Number.NaN,
    });
    expect(Number.isFinite(score)).toBe(true);
  });
});

describe('categorizeOpportunityScore', () => {
  it('maps score bands to documented categories', () => {
    expect(categorizeOpportunityScore(10)).toBe('Very Poor');
    expect(categorizeOpportunityScore(30)).toBe('Poor');
    expect(categorizeOpportunityScore(55)).toBe('Decent');
    expect(categorizeOpportunityScore(72)).toBe('Strong');
    expect(categorizeOpportunityScore(90)).toBe('Exceptional');
  });

  it('uses inclusive lower bounds for each category', () => {
    expect(categorizeOpportunityScore(24.9)).toBe('Very Poor');
    expect(categorizeOpportunityScore(25)).toBe('Poor');
    expect(categorizeOpportunityScore(50)).toBe('Decent');
    expect(categorizeOpportunityScore(70)).toBe('Strong');
    expect(categorizeOpportunityScore(85)).toBe('Exceptional');
  });
});
