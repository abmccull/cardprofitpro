import { describe, expect, it } from 'vitest';
import {
  filterAndSortPulseCards,
  summarizePulseCards,
  type PulseCard,
  type PulseColumnFilters,
} from './card-profit-pulse';

const emptyFilters: PulseColumnFilters = {
  sport: [],
  card_id: '',
  raw_avg: { min: null, max: null },
  psa_9_avg: { min: null, max: null },
  psa_10_avg: { min: null, max: null },
  psa_9_multiplier: { min: null, max: null },
  psa_10_multiplier: { min: null, max: null },
  potential_profit_psa_9: { min: null, max: null },
  potential_profit_psa_10: { min: null, max: null },
};

const cards: PulseCard[] = [
  {
    id: 1,
    sport: 'Basketball',
    card_id: 'luka-doncic-prizm',
    raw_avg: 40,
    psa_9_avg: 90,
    psa_10_avg: 220,
    raw_count: 10,
    psa_9_count: 4,
    psa_10_count: 3,
    psa_10_multiplier: 5.5,
    psa_9_multiplier: 2.25,
    potential_profit_psa_10: 180,
    potential_profit_psa_9: null,
    created_at: '2026-01-01',
    updated_at: '2026-01-02',
  },
  {
    id: 2,
    sport: 'Baseball',
    card_id: 'mike-trout-chrome',
    raw_avg: 80,
    psa_9_avg: null,
    psa_10_avg: 100,
    raw_count: 6,
    psa_9_count: 0,
    psa_10_count: 2,
    psa_10_multiplier: 1.25,
    psa_9_multiplier: null,
    potential_profit_psa_10: 20,
    potential_profit_psa_9: null,
    created_at: '2026-01-01',
    updated_at: '2026-01-02',
  },
];

describe('filterAndSortPulseCards', () => {
  it('computes PSA 9 profit and filters by sport and search', () => {
    const result = filterAndSortPulseCards(cards, {
      sportFilter: 'Basketball',
      searchQuery: 'luka',
      columnFilters: emptyFilters,
      sortColumn: 'psa_10_multiplier',
      sortDirection: 'desc',
    });

    expect(result).toHaveLength(1);
    expect(result[0]?.potential_profit_psa_9).toBe(50);
  });

  it('applies numeric range filters and sorts ascending', () => {
    const result = filterAndSortPulseCards(cards, {
      sportFilter: 'All',
      searchQuery: '',
      columnFilters: {
        ...emptyFilters,
        raw_avg: { min: 50, max: null },
      },
      sortColumn: 'raw_avg',
      sortDirection: 'asc',
    });

    expect(result.map((card) => card.card_id)).toEqual(['mike-trout-chrome']);
  });

  it('keeps null PSA 9 rows at the edge of nullable sorts', () => {
    const result = filterAndSortPulseCards(cards, {
      sportFilter: 'All',
      searchQuery: '',
      columnFilters: emptyFilters,
      sortColumn: 'psa_9_avg',
      sortDirection: 'desc',
    });

    expect(result[0]?.psa_9_avg).toBe(90);
    expect(result[1]?.psa_9_avg).toBeNull();
  });
});

describe('summarizePulseCards', () => {
  it('returns zeros for an empty list', () => {
    expect(summarizePulseCards([])).toEqual({
      averagePsa10Multiplier: 0,
      averagePotentialProfit: 0,
    });
  });

  it('averages multiplier and PSA 10 profit', () => {
    expect(summarizePulseCards(cards)).toEqual({
      averagePsa10Multiplier: 3.375,
      averagePotentialProfit: 100,
    });
  });
});
