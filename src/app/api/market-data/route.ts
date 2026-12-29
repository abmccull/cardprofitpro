import { NextResponse } from 'next/server';
import { searchCards, getCardPrices } from '@/lib/ebay/client';
import { createClient } from '@/lib/supabase/server';
import { calculateMarketInsights, extractSalePrice } from '@/lib/market-insights';
import { requireClerkUserId } from '@/lib/authz';

export async function GET(request: Request) {
  try {
    const authResult = await requireClerkUserId();
    if ('error' in authResult) {
      return authResult.error;
    }

    const { searchParams } = new URL(request.url);
    const cardName = searchParams.get('cardName');
    
    if (!cardName) {
      return NextResponse.json(
        { error: 'cardName parameter is required' },
        { status: 400 }
      );
    }

    // Get current listings
    const listings = await searchCards(cardName);
    
    // Get historical sales data
    const salesData = await getCardPrices(cardName);

    // Calculate market insights
    const prices = salesData.sales
      .map((sale: unknown) => extractSalePrice(sale))
      .filter((price: number | null): price is number => price !== null);
    const insights = calculateMarketInsights(prices);
    const marketInsights = {
      averagePrice: insights?.averagePrice ?? 0,
      minPrice: insights?.minPrice ?? 0,
      maxPrice: insights?.maxPrice ?? 0,
      totalSales: insights?.totalSales ?? 0,
      recentListings: listings.itemSummaries?.slice(0, 5) || []
    };

    // Store market data in Supabase for historical tracking
    const supabase = createClient();
    await supabase.from('market_data').insert([{
      card_name: cardName,
      average_price: marketInsights.averagePrice,
      min_price: marketInsights.minPrice,
      max_price: marketInsights.maxPrice,
      total_sales: marketInsights.totalSales,
      data_source: 'ebay'
    }]);

    return NextResponse.json({ data: marketInsights });
  } catch (error) {
    console.error('Error fetching market data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch market data' },
      { status: 500 }
    );
  }
} 