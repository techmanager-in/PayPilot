import { AppShell } from '@/components/layout/app-shell';
import { requireRole } from '@/lib/auth/guards';

export const dynamic = 'force-dynamic';

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireRole(['employee']);

  return (
    <AppShell
      role="employee"
      email={profile.email}
      portalTitle="Employee Portal"
    >
      {children}
    </AppShell>
  );
}
