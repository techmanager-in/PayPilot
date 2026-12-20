import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured } from '@/env';
import { createClient } from '@/lib/supabase/server';
import type { ProfileDTO, UserRole } from '@/types/domain.types';

export interface AuthenticatedSession {
  user: User;
  profile: ProfileDTO;
}

export function getDashboardPathForRole(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'employer':
      return '/employer/dashboard';
    case 'employee':
    default:
      return '/employee/dashboard';
  }
}

export async function getCurrentProfile(): Promise<AuthenticatedSession | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const cookieStore = await cookies();
    const hasAuthCookie = cookieStore
      .getAll()
      .some((c) => c.name.startsWith('sb-') && c.name.includes('-auth-token'));

    if (!hasAuthCookie) {
      return null;
    }

    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, email, role, account_status, created_at, updated_at')
      .eq('id', user.id)
      .maybeSingle();

    if (profileError || !profile) {
      return null;
    }

    return { user, profile };
  } catch {
    return null;
  }
}

export async function requireRole(
  allowedRoles: readonly UserRole[]
): Promise<AuthenticatedSession> {
  const session = await getCurrentProfile();

  if (!session) {
    redirect('/login');
  }

  if (session.profile.account_status === 'suspended') {
    redirect('/unauthorized?reason=suspended');
  }

  if (!allowedRoles.includes(session.profile.role)) {
    redirect('/unauthorized');
  }

  return session;
}

export type ActionAuthResult =
  | {
      authorized: true;
      supabase: Awaited<ReturnType<typeof createClient>>;
      user: User;
      profile: ProfileDTO;
    }
  | {
      authorized: false;
      error: string;
    };

/**
 * Non-redirecting role verification for Server Actions so callers always receive
 * a typed ActionResult<T> error envelope.
 */
export async function assertActionRole(
  allowedRoles: readonly UserRole[]
): Promise<ActionAuthResult> {
  if (!isSupabaseConfigured()) {
    return {
      authorized: false,
      error:
        'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.',
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { authorized: false, error: 'Authentication required. Please sign in.' };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, email, role, account_status, created_at, updated_at')
    .eq('id', user.id)
    .maybeSingle();

  if (profileError || !profile) {
    return { authorized: false, error: 'User profile could not be loaded.' };
  }

  if (profile.account_status === 'suspended') {
    return {
      authorized: false,
      error: 'Your account is currently suspended. Contact an administrator.',
    };
  }

  if (!allowedRoles.includes(profile.role)) {
    return {
      authorized: false,
      error: 'You do not have permission to perform this action.',
    };
  }

  return { authorized: true, supabase, user, profile };
}
