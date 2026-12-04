import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/ui/brand-logo';
import { getCurrentProfile, getDashboardPathForRole } from '@/lib/auth/guards';
import { isSupabaseConfigured } from '@/env';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = isSupabaseConfigured() ? await getCurrentProfile() : null;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <BrandLogo />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            <Link
              href="/register?role=employee"
              className="transition-colors hover:text-[#0F2B5B]"
            >
              For Employees
            </Link>
            <Link
              href="/register?role=employer"
              className="transition-colors hover:text-[#0F2B5B]"
            >
              For Employers
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            {session ? (
              <Link
                href={getDashboardPathForRole(session.profile.role)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2B5B] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#173b7a]"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2B5B] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#173b7a]"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} People Pilot Agency. All rights reserved.</p>
          <p>Connecting talented people with great employers.</p>
        </div>
      </footer>
    </div>
  );
}
