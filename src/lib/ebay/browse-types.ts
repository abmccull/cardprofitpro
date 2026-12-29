export interface EbayBrowseItem {
  itemId: string;
  title: string;
  price: number | { value: string; currency: string };
  condition?: string;
  itemEndDate?: string;
  itemWebUrl?: string;
  image?: { imageUrl?: string };
  buyingOptions?: string[];
}

export interface EbayOrderLineItem {
  itemId: string;
  title: string;
  total: { value: string; currency: string };
}

export interface EbayOrder {
  lineItems: EbayOrderLineItem[];
  creationDate: string;
  orderFulfillmentStatus: string;
}

export interface EbayFindingItem {
  itemId: string[];
  title: string[];
  sellingStatus: Array<{
    currentPrice: Array<{ _value: string; currencyId: string }>;
  }>;
  condition?: Array<{ conditionDisplayName?: string[] }>;
  listingInfo: Array<{ endTime: string[]; listingType: string[] }>;
  viewItemURL: string[];
  galleryURL?: string[];
}

export function isEbayBrowseItem(value: unknown): value is EbayBrowseItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return typeof item.itemId === 'string' && typeof item.title === 'string';
}
