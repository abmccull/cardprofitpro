import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createAdminClient } from '@/lib/supabase-admin';
import { refreshEbayToken } from '@/lib/ebay/auth';

export async function POST() {
  const session = await auth();
  if (!session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = createAdminClient();
    const { data: tokenData, error: fetchError } = await supabase
      .from('user_tokens')
      .select('refresh_token')
      .eq('user_id', session.userId)
      .eq('provider', 'ebay')
      .single();

    if (fetchError || !tokenData?.refresh_token) {
      return NextResponse.json({ error: 'eBay tokens not found' }, { status: 404 });
    }

    const refreshed = await refreshEbayToken(tokenData.refresh_token);
    const expiresAt = new Date(Date.now() + refreshed.expires_in * 1000).toISOString();

    const { error: updateError } = await supabase
      .from('user_tokens')
      .update({
        access_token: refreshed.access_token,
        refresh_token: refreshed.refresh_token,
        expires_at: expiresAt,
      })
      .eq('user_id', session.userId)
      .eq('provider', 'ebay');

    if (updateError) {
      return NextResponse.json({ error: 'Failed to store refreshed token' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to refresh eBay token:', error);
    return NextResponse.json({ error: 'Failed to refresh eBay token' }, { status: 500 });
  }
}
