import { MotionRoot } from '@/components/public/motion-primitives';
import { SiteFooter } from '@/components/public/site-footer';
import { SiteHeader } from '@/components/public/site-header';
import { isSupabaseConfigured } from '@/env';
import { getCurrentProfile, getDashboardPathForRole } from '@/lib/auth/guards';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = isSupabaseConfigured() ? await getCurrentProfile() : null;
  const dashboardHref = session
    ? getDashboardPathForRole(session.profile.role)
    : null;

  return (
    <MotionRoot>
      <div className="flex min-h-screen flex-col bg-slate-50">
        <SiteHeader dashboardHref={dashboardHref} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </MotionRoot>
  );
}
