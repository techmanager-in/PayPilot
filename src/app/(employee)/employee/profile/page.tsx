import { ProfileForm } from '@/components/employee/profile-form';
import { getStorageBuckets } from '@/env';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';

export default async function EmployeeProfilePage() {
  const { user } = await requireRole(['employee']);
  const supabase = await createClient();

  const { data: employee, error } = await supabase
    .from('employee_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error || !employee) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        Unable to load your employee profile. Please refresh or contact support.
      </div>
    );
  }

  let signedResumeUrl: string | null = null;
  if (employee.resume_path) {
    const { resumes } = getStorageBuckets();
    const { data: signed } = await supabase.storage
      .from(resumes)
      .createSignedUrl(employee.resume_path, 3600);
    signedResumeUrl = signed?.signedUrl ?? null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          My Talent Profile
        </h2>
        <p className="text-sm text-slate-600">
          Keep your skills, compensation expectations, and private resume up to date.
        </p>
      </div>

      <ProfileForm profile={employee} initialResumeUrl={signedResumeUrl} />
    </div>
  );
}
