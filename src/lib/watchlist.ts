'use server';

import { createServerComponentClient } from '@/lib/supabase/compat-server';
import { cookies } from 'next/headers';
import { requireClerkUserIdForAction } from '@/lib/authz';

interface WatchlistItem {
  itemId: string;
  title: string;
  price: {
    value: number;
    currency: string;
  };
  condition: string;
  endTime: string;
  listingUrl: string;
  imageUrl: string;
  isAuction: boolean;
}

export async function addToWatchlist(item: WatchlistItem) {
  const userId = await requireClerkUserIdForAction();
  const supabase = await createServerComponentClient({ cookies });

  const { error } = await supabase.from('watchlist').insert({
    user_id: userId,
    item_id: item.itemId,
    ebay_item_id: item.itemId,
    title: item.title,
    price: item.price.value,
    price_value: item.price.value,
    price_currency: item.price.currency,
    condition: item.condition,
    end_time: item.endTime,
    listing_url: item.listingUrl,
    image_url: item.imageUrl,
    is_auction: item.isAuction,
  });

  if (error) {
    throw new Error('Failed to add item to watchlist');
  }
}

export async function removeFromWatchlist(itemId: string) {
  const userId = await requireClerkUserIdForAction();
  const supabase = await createServerComponentClient({ cookies });

  const { error } = await supabase
    .from('watchlist')
    .delete()
    .eq('user_id', userId)
    .eq('item_id', itemId);

  if (error) {
    throw new Error('Failed to remove item from watchlist');
  }
}

export async function getWatchlist() {
  const userId = await requireClerkUserIdForAction();
  const supabase = await createServerComponentClient({ cookies });

  const { data, error } = await supabase
    .from('watchlist')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error('Failed to fetch watchlist');
  }

  return (data ?? []).map((item) => ({
    itemId: item.item_id ?? item.ebay_item_id,
    title: item.title,
    price: {
      value: item.price_value ?? item.price,
      currency: item.price_currency ?? 'USD',
    },
    condition: item.condition ?? 'Not Specified',
    endTime: item.end_time,
    listingUrl: item.listing_url,
    imageUrl: item.image_url ?? '',
    isAuction: item.is_auction ?? false,
  }));
}
