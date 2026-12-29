export interface CardProfitInput {
  purchasePrice: number | null | undefined;
  currentValue?: number | null | undefined;
  salePrice?: number | null;
  sellingFees?: number | null;
  gradingCost?: number | null;
  taxes?: number | null;
  shipping?: number | null;
  isSold?: boolean;
}

export interface CardProfitResult {
  allInCost: number;
  proceeds: number;
  profit: number;
  roi: number;
}

function toAmount(value: number | null | undefined): number {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 0;
  }
  return value;
}

export function calculateAllInCost(input: CardProfitInput): number {
  return (
    toAmount(input.purchasePrice) +
    toAmount(input.gradingCost) +
    toAmount(input.taxes) +
    toAmount(input.shipping)
  );
}

export function calculateCardProfit(input: CardProfitInput): CardProfitResult {
  const allInCost = calculateAllInCost(input);
  const proceeds = input.isSold
    ? toAmount(input.salePrice) - toAmount(input.sellingFees)
    : toAmount(input.currentValue);
  const profit = proceeds - allInCost;
  const roi = allInCost === 0 ? 0 : (profit / allInCost) * 100;

  return { allInCost, proceeds, profit, roi };
}

export interface AnalyticsCard {
  current_value?: number | null;
  purchase_price?: number | null;
}

export interface AnalyticsSummary {
  totalCards: number;
  totalValue: number;
  totalCost: number;
  totalProfit: number;
  bestPerformers: Array<{
    profit_amount: number;
    profit_percentage: number;
  }>;
}

export function summarizeCardAnalytics(cards: AnalyticsCard[]): AnalyticsSummary {
  const totalValue = cards.reduce(
    (sum, card) => sum + toAmount(card.current_value),
    0
  );
  const totalCost = cards.reduce(
    (sum, card) => sum + toAmount(card.purchase_price),
    0
  );
  const totalProfit = cards.reduce(
    (sum, card) =>
      sum + (toAmount(card.current_value) - toAmount(card.purchase_price)),
    0
  );

  const bestPerformers = cards
    .map((card) => {
      const purchasePrice = toAmount(card.purchase_price);
      const profitAmount = toAmount(card.current_value) - purchasePrice;
      return {
        profit_amount: profitAmount,
        profit_percentage:
          purchasePrice === 0 ? 0 : (profitAmount / purchasePrice) * 100,
      };
    })
    .sort((a, b) => b.profit_percentage - a.profit_percentage)
    .slice(0, 5);

  return {
    totalCards: cards.length,
    totalValue,
    totalCost,
    totalProfit,
    bestPerformers,
  };
}
