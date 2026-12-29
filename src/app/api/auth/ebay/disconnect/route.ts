import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@/lib/supabase/compat-server';
import { cookies } from 'next/headers';
import { requireClerkUserId } from '@/lib/authz';

export async function POST() {
  try {
    const supabase = await createRouteHandlerClient({ cookies });

    const authResult = await requireClerkUserId();
    if ('error' in authResult) {
      return authResult.error;
    }

    // Delete eBay connection
    const { error: deleteError } = await supabase
      .from('user_connections')
      .delete()
      .eq('user_id', authResult.userId)
      .eq('provider', 'ebay');

    if (deleteError) {
      console.error('Error deleting eBay connection:', deleteError);
      return NextResponse.json(
        { error: 'Failed to disconnect eBay account' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error disconnecting eBay account:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 