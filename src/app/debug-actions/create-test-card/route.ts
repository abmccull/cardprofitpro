import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Database } from '@/lib/supabase/types';
import { requireClerkUserId } from '@/lib/authz';

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const authResult = await requireClerkUserId();
  if ('error' in authResult) {
    return authResult.error;
  }

  try {
    const supabase = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data, error } = await supabase
      .from('cards')
      .insert({
        name: 'API Test Card',
        player: 'Mike Trout',
        year: 2023,
        manufacturer: 'Topps',
        purchase_price: 25.99,
        status: 'Purchased',
        owner_id: authResult.userId,
        sport: 'Baseball'
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating test card:', error);
      return NextResponse.json(
        { error: `Failed to create test card: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Test card created successfully',
      card: data
    });
  } catch (err) {
    console.error('Exception in create-test-card route:', err);
    return NextResponse.json(
      { error: `Unexpected error: ${err instanceof Error ? err.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}
