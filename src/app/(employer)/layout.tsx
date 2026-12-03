import { AppShell } from '@/components/layout/app-shell';
import { requireRole } from '@/lib/auth/guards';

export const dynamic = 'force-dynamic';

export default async function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireRole(['employer']);

  return (
    <AppShell
      role="employer"
      email={profile.email}
      portalTitle="Employer Portal"
    >
      {children}
    </AppShell>
  );
}
