export interface OpportunityScoreInput {
  rawAvg: number;
  psa9Avg: number | null;
  psa10Avg: number;
  psa9Multiplier: number | null;
  psa10Multiplier: number;
  rawCount: number;
  psa9Count: number;
  psa10Count: number;
}

export type OpportunityCategory =
  | 'Very Poor'
  | 'Poor'
  | 'Decent'
  | 'Strong'
  | 'Exceptional';

const WEIGHTS = {
  psa10Multiplier: 0.4,
  psa9Multiplier: 0.15,
  psa10Profit: 0.25,
  psa9Profit: 0.1,
  salesHistory: 0.05,
  pricePoint: 0.05,
} as const;

function clamp01(value: number): number {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return 0;
  }
  return Math.min(1, Math.max(0, value));
}

function scorePsa10Multiplier(multiplier: number): number {
  if (multiplier < 1.5) {
    return clamp01((multiplier / 1.5) ** 2 * 0.2);
  }
  if (multiplier < 2.5) {
    return 0.2 + ((multiplier - 1.5) / 1.0) * 0.3;
  }
  if (multiplier < 4.0) {
    return 0.5 + ((multiplier - 2.5) / 1.5) * 0.3;
  }
  if (multiplier < 5.0) {
    return 0.8 + ((multiplier - 4.0) / 1.0) * 0.1;
  }
  return clamp01(0.9 + Math.min(multiplier - 5.0, 5.0) / 50);
}

function scoreProfit(profit: number, cap: number): number {
  if (profit <= 0) {
    return 0;
  }
  return clamp01(profit / cap);
}

function scoreSalesHistory(input: OpportunityScoreInput): number {
  const totalSales = input.rawCount + input.psa9Count + input.psa10Count;
  return clamp01(totalSales / 50);
}

function scorePricePoint(rawAvg: number): number {
  if (rawAvg <= 0) {
    return 0;
  }
  if (rawAvg <= 25) {
    return 1;
  }
  if (rawAvg >= 500) {
    return 0.1;
  }
  return clamp01(1 - (rawAvg - 25) / 475);
}

function mapRawScore(rawScore: number): number {
  if (rawScore >= 70) {
    return 85 + ((rawScore - 70) / 30) * 15;
  }
  if (rawScore >= 55) {
    return 70 + ((rawScore - 55) / 15) * 15;
  }
  if (rawScore >= 40) {
    return 50 + ((rawScore - 40) / 15) * 20;
  }
  if (rawScore >= 25) {
    return 25 + ((rawScore - 25) / 15) * 25;
  }
  return rawScore;
}

export function calculateOpportunityScore(input: OpportunityScoreInput): number {
  const psa10Profit = input.psa10Avg - input.rawAvg;
  const psa9Profit =
    input.psa9Avg === null ? 0 : input.psa9Avg - input.rawAvg;
  const psa9Multiplier = input.psa9Multiplier ?? 0;

  const rawScore =
    (scorePsa10Multiplier(input.psa10Multiplier) * WEIGHTS.psa10Multiplier +
      clamp01(psa9Multiplier / 4) * WEIGHTS.psa9Multiplier +
      scoreProfit(psa10Profit, 250) * WEIGHTS.psa10Profit +
      scoreProfit(psa9Profit, 100) * WEIGHTS.psa9Profit +
      scoreSalesHistory(input) * WEIGHTS.salesHistory +
      scorePricePoint(input.rawAvg) * WEIGHTS.pricePoint) *
    100;

  return Math.round(mapRawScore(rawScore) * 10) / 10;
}

export function categorizeOpportunityScore(score: number): OpportunityCategory {
  if (score >= 85) return 'Exceptional';
  if (score >= 70) return 'Strong';
  if (score >= 50) return 'Decent';
  if (score >= 25) return 'Poor';
  return 'Very Poor';
}
