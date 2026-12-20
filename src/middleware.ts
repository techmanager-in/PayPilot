import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import type { UserRole } from '@/types/domain.types';

const PORTAL_PREFIXES: { prefix: string; role: UserRole }[] = [
  { prefix: '/employee', role: 'employee' },
  { prefix: '/employer', role: 'employer' },
  { prefix: '/admin', role: 'admin' },
];

const AUTH_ROUTES = ['/login', '/register', '/admin/login'];

function dashboardForRole(role: UserRole): string {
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

function redirectWithCookies(
  target: URL,
  sourceResponse: NextResponse
): NextResponse {
  const redirectResponse = NextResponse.redirect(target);
  sourceResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie.name, cookie.value, cookie);
  });
  return redirectResponse;
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Handle Supabase auth codes that land on `/` (e.g. Site URL fallback)
  if (pathname === '/' && searchParams.has('code')) {
    const callbackUrl = request.nextUrl.clone();
    callbackUrl.pathname = '/auth/callback';
    return NextResponse.redirect(callbackUrl);
  }

  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const matchedPortal = isAuthRoute
    ? undefined
    : PORTAL_PREFIXES.find(
        ({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );

  // Public marketing pages do not require Supabase session checks in Edge Middleware.
  if (!matchedPortal && !isAuthRoute) {
    return NextResponse.next();
  }

  // Skip Supabase Auth roundtrip if no Supabase session cookie is present.
  const hasAuthCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith('sb-') && c.name.includes('-auth-token'));

  if (!hasAuthCookie) {
    if (matchedPortal) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  const { supabase, user, response } = await updateSession(request);

  if (!user) {
    if (matchedPortal) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.searchParams.set('next', pathname);
      return redirectWithCookies(loginUrl, response);
    }
    return response;
  }

  if (!supabase || (!matchedPortal && !isAuthRoute)) {
    return response;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, account_status')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    if (matchedPortal) {
      const unauthUrl = request.nextUrl.clone();
      unauthUrl.pathname = '/unauthorized';
      return redirectWithCookies(unauthUrl, response);
    }
    return response;
  }

  if (profile.account_status === 'suspended') {
    if (matchedPortal) {
      const suspendedUrl = request.nextUrl.clone();
      suspendedUrl.pathname = '/unauthorized';
      suspendedUrl.searchParams.set('reason', 'suspended');
      return redirectWithCookies(suspendedUrl, response);
    }
    return response;
  }

  if (isAuthRoute) {
    const dashUrl = request.nextUrl.clone();
    dashUrl.pathname = dashboardForRole(profile.role);
    dashUrl.search = '';
    return redirectWithCookies(dashUrl, response);
  }

  if (matchedPortal && profile.role !== matchedPortal.role) {
    const unauthUrl = request.nextUrl.clone();
    unauthUrl.pathname = '/unauthorized';
    unauthUrl.search = '';
    return redirectWithCookies(unauthUrl, response);
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
