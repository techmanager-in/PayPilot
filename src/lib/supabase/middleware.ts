import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { User } from '@supabase/supabase-js';
import { getPublicEnv, isSupabaseConfigured } from '@/env';
import type { Database } from '@/types/database.types';

export interface SessionUpdateResult {
  supabase: ReturnType<typeof createServerClient<Database>> | null;
  user: User | null;
  response: NextResponse;
}

export async function updateSession(
  request: NextRequest
): Promise<SessionUpdateResult> {
  let supabaseResponse = NextResponse.next({
    request,
  });

  if (!isSupabaseConfigured()) {
    return {
      supabase: null,
      user: null,
      response: supabaseResponse,
    };
  }

  const { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY } =
    getPublicEnv();

  const supabase = createServerClient<Database>(
    NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Always call getUser() immediately after createServerClient to refresh tokens safely.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return {
    supabase,
    user,
    response: supabaseResponse,
  };
}
