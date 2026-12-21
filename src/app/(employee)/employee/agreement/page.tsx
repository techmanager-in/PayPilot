import { EmploymentAgreementView } from '@/components/employee/employment-agreement-view';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';

export default async function EmployeeAgreementPage() {
  const { user, profile } = await requireRole(['employee']);
  const supabase = await createClient();

  const [{ data: employee }, { data: agreement }] = await Promise.all([
    supabase
      .from('employee_profiles')
      .select('full_name, location')
      .eq('id', user.id)
      .maybeSingle(),
    supabase
      .from('employment_agreements')
      .select('*')
      .eq('employee_id', user.id)
      .maybeSingle(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Employment Agreement &amp; E-Signature
        </h2>
        <p className="text-sm text-slate-600">
          Review the full PeoplePilot employment terms below and affix your
          e-signature at the bottom.
        </p>
      </div>

      <EmploymentAgreementView
        isAuthenticated
        initialEmail={profile.email}
        initialName={employee?.full_name ?? ''}
        initialPlace={employee?.location ?? ''}
        existingAgreement={agreement ?? null}
      />
    </div>
  );
}
