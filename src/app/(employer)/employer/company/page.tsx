import { CompanyForm } from '@/components/employer/company-form';
import { getStorageBuckets } from '@/env';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';

export default async function EmployerCompanyPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const { data: company, error } = await supabase
    .from('employer_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error || !company) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        Unable to load company profile. Please refresh or contact support.
      </div>
    );
  }

  let signedLogoUrl: string | null = null;
  if (company.logo_path) {
    const { avatars } = getStorageBuckets();
    const { data: signed } = await supabase.storage
      .from(avatars)
      .createSignedUrl(company.logo_path, 3600);
    signedLogoUrl = signed?.signedUrl ?? null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Company Settings
        </h2>
        <p className="text-sm text-slate-600">
          Update your organization details and company logo.
        </p>
      </div>

      <CompanyForm company={company} initialLogoUrl={signedLogoUrl} />
    </div>
  );
}
