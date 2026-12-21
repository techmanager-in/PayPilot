import { AgreementRequiredModal } from '@/components/employee/agreement-required-modal';
import { AppShell } from '@/components/layout/app-shell';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile } = await requireRole(['employee']);
  const supabase = await createClient();
  const { data: agreement } = await supabase
    .from('employment_agreements')
    .select('id')
    .eq('employee_id', user.id)
    .maybeSingle();

  return (
    <AppShell
      role="employee"
      email={profile.email}
      portalTitle="Employee Portal"
    >
      <AgreementRequiredModal
        hasSignedAgreement={Boolean(agreement)}
        userEmail={profile.email}
      />
      {children}
    </AppShell>
  );
}
