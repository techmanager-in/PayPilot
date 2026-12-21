import type { Metadata } from 'next';
import { EmploymentAgreementView } from '@/components/employee/employment-agreement-view';
import { isSupabaseConfigured } from '@/env';
import { getCurrentProfile } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Employment Agreement & E-Signature | People Pilot',
  description:
    'Review PeoplePilot employment terms and conditions and complete your e-signature.',
};

export default async function PublicEmploymentAgreementPage({
  searchParams,
}: {
  searchParams: Promise<{
    name?: string;
    place?: string;
    email?: string;
  }>;
}) {
  const params = await searchParams;
  const session = isSupabaseConfigured() ? await getCurrentProfile() : null;

  let existingAgreement = null;
  let profileName = params.name ?? '';
  let profilePlace = params.place ?? '';
  const profileEmail = session?.profile.email ?? params.email ?? '';

  if (session && session.profile.role === 'employee') {
    const supabase = await createClient();
    const [{ data: emp }, { data: agreement }] = await Promise.all([
      supabase
        .from('employee_profiles')
        .select('full_name, location')
        .eq('id', session.user.id)
        .maybeSingle(),
      supabase
        .from('employment_agreements')
        .select('*')
        .eq('employee_id', session.user.id)
        .maybeSingle(),
    ]);
    profileName = emp?.full_name || profileName;
    profilePlace = emp?.location || profilePlace;
    existingAgreement = agreement ?? null;
  }

  return (
    <div className="bg-[#F8FBFF] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EmploymentAgreementView
          isAuthenticated={Boolean(
            session && session.profile.role === 'employee'
          )}
          initialEmail={profileEmail}
          initialName={profileName}
          initialPlace={profilePlace}
          existingAgreement={existingAgreement}
        />
      </div>
    </div>
  );
}
