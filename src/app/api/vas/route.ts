import { createRouteHandlerClient } from '@/lib/supabase/compat-server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { requireClerkUserId } from '@/lib/authz';

export async function GET() {
  try {
    const authResult = await requireClerkUserId();
    if ('error' in authResult) {
      return authResult.error;
    }

    const supabase = await createRouteHandlerClient({ cookies });

    // Get VAs with their task counts
    const { data, error } = await supabase
      .from('vas')
      .select(`
        *,
        tasks!tasks_assigned_to_fkey (
          status
        )
      `);

    if (error) throw error;

    // Transform the data to include task counts
    const transformedData = (data ?? []).map((va) => {
      const tasks = Array.isArray(va.tasks) ? va.tasks : va.tasks ? [va.tasks] : [];
      return {
        id: va.id,
        name: va.name,
        email: va.email,
        role: va.role,
        tasks_completed: tasks.filter((t) => t.status === 'completed').length,
        active_tasks: tasks.filter((t) => t.status !== 'completed').length,
      };
    });

    return NextResponse.json({ data: transformedData });
  } catch (error) {
    console.error('Error in VAs GET route:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
} 