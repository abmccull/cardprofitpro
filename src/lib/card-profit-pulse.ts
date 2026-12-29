export interface PulseCard {
  id: number;
  sport: string;
  card_id: string;
  raw_avg: number;
  psa_9_avg: number | null;
  psa_10_avg: number;
  raw_count: number;
  psa_9_count: number;
  psa_10_count: number;
  psa_10_multiplier: number;
  psa_9_multiplier: number | null;
  potential_profit_psa_10: number;
  potential_profit_psa_9: number | null;
  created_at: string;
  updated_at: string;
}

export type PulseSortColumn =
  | 'sport'
  | 'card_id'
  | 'raw_avg'
  | 'psa_9_avg'
  | 'psa_10_avg'
  | 'psa_10_multiplier'
  | 'psa_9_multiplier'
  | 'potential_profit_psa_10'
  | 'potential_profit_psa_9';

export type PulseSortDirection = 'asc' | 'desc';

export interface RangeFilter {
  min: number | null;
  max: number | null;
}

export interface PulseColumnFilters {
  sport: string[];
  card_id: string;
  raw_avg: RangeFilter;
  psa_9_avg: RangeFilter;
  psa_10_avg: RangeFilter;
  psa_9_multiplier: RangeFilter;
  psa_10_multiplier: RangeFilter;
  potential_profit_psa_9: RangeFilter;
  potential_profit_psa_10: RangeFilter;
}

export interface PulseFilterOptions {
  sportFilter: string;
  searchQuery: string;
  columnFilters: PulseColumnFilters;
  sortColumn: PulseSortColumn;
  sortDirection: PulseSortDirection;
}

function inRange(value: number | null, range: RangeFilter): boolean {
  if (value === null) {
    return range.min === null && range.max === null;
  }
  if (range.min !== null && value < range.min) {
    return false;
  }
  if (range.max !== null && value > range.max) {
    return false;
  }
  return true;
}

function compareNullableNumber(
  aValue: number | null,
  bValue: number | null,
  direction: PulseSortDirection
): number {
  if (aValue === null && bValue === null) return 0;
  if (aValue === null) return direction === 'asc' ? -1 : 1;
  if (bValue === null) return direction === 'asc' ? 1 : -1;
  return direction === 'asc' ? aValue - bValue : bValue - aValue;
}

export function withComputedPsa9Profit(card: PulseCard): PulseCard {
  return {
    ...card,
    potential_profit_psa_9:
      card.psa_9_avg !== null ? card.psa_9_avg - card.raw_avg : null,
  };
}

export function filterAndSortPulseCards(
  cards: PulseCard[],
  options: PulseFilterOptions
): PulseCard[] {
  const query = options.searchQuery.trim().toLowerCase();
  const cardIdQuery = options.columnFilters.card_id.trim().toLowerCase();

  const filtered = cards.map(withComputedPsa9Profit).filter((card) => {
    if (options.sportFilter !== 'All' && card.sport !== options.sportFilter) {
      return false;
    }
    if (
      query &&
      !card.card_id.toLowerCase().includes(query) &&
      !card.sport.toLowerCase().includes(query)
    ) {
      return false;
    }
    if (
      options.columnFilters.sport.length > 0 &&
      !options.columnFilters.sport.includes(card.sport)
    ) {
      return false;
    }
    if (cardIdQuery && !card.card_id.toLowerCase().includes(cardIdQuery)) {
      return false;
    }
    if (!inRange(card.raw_avg, options.columnFilters.raw_avg)) return false;
    if (!inRange(card.psa_9_avg, options.columnFilters.psa_9_avg)) return false;
    if (!inRange(card.psa_10_avg, options.columnFilters.psa_10_avg)) return false;
    if (!inRange(card.psa_9_multiplier, options.columnFilters.psa_9_multiplier)) {
      return false;
    }
    if (
      !inRange(card.psa_10_multiplier, options.columnFilters.psa_10_multiplier)
    ) {
      return false;
    }
    if (
      !inRange(
        card.potential_profit_psa_9,
        options.columnFilters.potential_profit_psa_9
      )
    ) {
      return false;
    }
    if (
      !inRange(
        card.potential_profit_psa_10,
        options.columnFilters.potential_profit_psa_10
      )
    ) {
      return false;
    }
    return true;
  });

  return filtered.sort((a, b) => {
    const column = options.sortColumn;
    if (column === 'sport' || column === 'card_id') {
      const comparison = a[column].toLowerCase().localeCompare(b[column].toLowerCase());
      return options.sortDirection === 'asc' ? comparison : -comparison;
    }
    if (
      column === 'psa_9_avg' ||
      column === 'psa_9_multiplier' ||
      column === 'potential_profit_psa_9'
    ) {
      return compareNullableNumber(a[column], b[column], options.sortDirection);
    }
    const aValue = a[column];
    const bValue = b[column];
    return options.sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
  });
}

export function summarizePulseCards(cards: PulseCard[]): {
  averagePsa10Multiplier: number;
  averagePotentialProfit: number;
} {
  if (cards.length === 0) {
    return { averagePsa10Multiplier: 0, averagePotentialProfit: 0 };
  }
  return {
    averagePsa10Multiplier:
      cards.reduce((sum, card) => sum + card.psa_10_multiplier, 0) / cards.length,
    averagePotentialProfit:
      cards.reduce((sum, card) => sum + card.potential_profit_psa_10, 0) /
      cards.length,
  };
}
