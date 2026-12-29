'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useAuth as useClerkAuth, useSession } from '@clerk/nextjs';
import { useToast } from '@/components/ui-migrated/use-toast';
import {
  createClientComponentClient,
  setBrowserSupabaseAccessToken,
} from '@/lib/supabase/compat';
import type { Database } from '@/types/database.types';

type AuthContextType = {
  isLoaded: boolean;
  isSignedIn: boolean;
  userId: string | null;
  supabase: ReturnType<typeof createClientComponentClient<Database>> | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn, userId, getToken } = useClerkAuth();
  const { session } = useSession();
  const { toast } = useToast();
  const [supabase, setSupabase] = useState<ReturnType<typeof createClientComponentClient<Database>> | null>(null);

  useEffect(() => {
    if (!isLoaded || !session) {
      setBrowserSupabaseAccessToken(null);
      setSupabase(null);
      return;
    }

    let cancelled = false;

    const initClient = async () => {
      try {
        const token = await getToken({ template: 'supabase' });
        if (cancelled) {
          return;
        }
        setBrowserSupabaseAccessToken(token);
        const supabaseClient = createClientComponentClient<Database>();
        setSupabase(supabaseClient);
      } catch (error) {
        if (cancelled) {
          return;
        }
        console.error('Error initializing Supabase client with helper:', error);
        setBrowserSupabaseAccessToken(null);
        toast({
          title: 'Connection Error',
          description: `Failed to connect to the database. ${error instanceof Error ? error.message : ''}`,
          variant: 'destructive',
        });
        setSupabase(null);
      }
    };

    void initClient();

    return () => {
      cancelled = true;
      setBrowserSupabaseAccessToken(null);
      setSupabase(null);
    };
  }, [getToken, isLoaded, session, toast]);

  return (
    <AuthContext.Provider
      value={{
        isLoaded,
        isSignedIn: isLoaded && !!isSignedIn,
        userId: userId ?? null,
        supabase,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 