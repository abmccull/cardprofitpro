import { auth } from '@clerk/nextjs/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from './supabase/server';
import type { Database } from './supabase/types';

export type User = Database['public']['Tables']['users']['Row'];

export async function getUser() {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }

  try {
    const supabase = createClient();
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('clerk_id', userId)
      .single();

    if (userError || !user) {
      return null;
    }

    return user;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
}

export async function requireUser() {
  const user = await getUser();

  if (!user) {
    redirect('/');
  }

  return user;
}

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete('supabase-auth-token');
  redirect('/');
}
