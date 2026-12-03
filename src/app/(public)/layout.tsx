import Link from 'next/link';
import { BriefcaseBusiness } from 'lucide-react';
import { getCurrentProfile, getDashboardPathForRole } from '@/lib/auth/guards';
import { isSupabaseConfigured } from '@/env';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = isSupabaseConfigured() ? await getCurrentProfile() : null;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              PayPilot
            </span>
          </Link>

          <nav className="flex items-center gap-3">
            {session ? (
              <Link
                href={getDashboardPathForRole(session.profile.role)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} PayPilot. All rights reserved.</p>
          <p>Built with Next.js 15 App Router &amp; Supabase Row Level Security.</p>
        </div>
      </footer>
    </div>
  );
}
