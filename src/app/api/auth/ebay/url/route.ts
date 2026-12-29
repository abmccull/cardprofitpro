import { NextResponse } from 'next/server';
import { getEbayAuthUrl } from '@/lib/ebay/auth';
import { requireClerkUserId } from '@/lib/authz';

export async function GET() {
  try {
    const authResult = await requireClerkUserId();
    if ('error' in authResult) {
      return authResult.error;
    }

    // Get eBay authorization URL
    const url = await getEbayAuthUrl();

    return NextResponse.json({ url });
  } catch (error) {
    console.error('Error getting eBay auth URL:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 