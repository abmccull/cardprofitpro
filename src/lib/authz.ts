import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase-admin';

export async function requireClerkUserId(): Promise<
  { userId: string } | { error: NextResponse }
> {
  const session = await auth();
  if (!session.userId) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }
  return { userId: session.userId };
}

export async function requireClerkUserIdForAction(): Promise<string> {
  const session = await auth();
  if (!session.userId) {
    throw new Error('Unauthorized');
  }
  return session.userId;
}

export async function requireClerkOwnerIds(): Promise<
  { userId: string; ownerIds: string[] } | { error: NextResponse }
> {
  const authResult = await requireClerkUserId();
  if ('error' in authResult) {
    return authResult;
  }
  const ownerIds = await resolveOwnerIds(authResult.userId);
  return { userId: authResult.userId, ownerIds };
}

export async function resolveOwnerIds(clerkUserId: string): Promise<string[]> {
  const ownerIds = new Set<string>([clerkUserId]);
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from('users')
      .select('id')
      .eq('clerk_id', clerkUserId)
      .maybeSingle();
    if (data?.id) {
      ownerIds.add(data.id);
    }
  } catch {
    // Mapping is best-effort; Clerk id remains a valid owner key.
  }
  return [...ownerIds];
}
