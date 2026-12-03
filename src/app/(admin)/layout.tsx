import { AppShell } from '@/components/layout/app-shell';
import { requireRole } from '@/lib/auth/guards';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireRole(['admin']);

  return (
    <AppShell
      role="admin"
      email={profile.email}
      portalTitle="Admin Governance"
    >
      {children}
    </AppShell>
  );
}
