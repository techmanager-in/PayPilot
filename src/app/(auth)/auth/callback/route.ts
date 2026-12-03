import { NextResponse, type NextRequest } from 'next/server';
import { getDashboardPathForRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const next = searchParams.get('next');

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  const supabase = await createClient();
  const { error: exchangeError } =
    await supabase.auth.exchangeCodeForSession(code);

  if (exchangeError) {
    return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}/login`);
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, account_status')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    return NextResponse.redirect(`${origin}/unauthorized`);
  }

  if (profile.account_status === 'suspended') {
    return NextResponse.redirect(`${origin}/unauthorized?reason=suspended`);
  }

  const safeNext =
    next && next.startsWith('/') && !next.startsWith('//')
      ? next
      : getDashboardPathForRole(profile.role);

  return NextResponse.redirect(`${origin}${safeNext}`);
}
