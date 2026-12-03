import { Users } from 'lucide-react';
import { TalentCard } from '@/components/employer/talent-card';
import { TalentFilterBar } from '@/components/employer/talent-filter-bar';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import type { AvailabilityStatus } from '@/types/domain.types';

export default async function EmployerTalentPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    skill?: string;
    availability?: string;
    minExp?: string;
  }>;
}) {
  await requireRole(['employer']);
  const params = await searchParams;

  const queryText = params.q?.trim() ?? '';
  const skillText = params.skill?.trim() ?? '';
  const availability = params.availability ?? 'all';
  const minExperience = Math.max(0, Number(params.minExp ?? 0) || 0);

  const supabase = await createClient();
  let dbQuery = supabase
    .from('employee_profiles')
    .select('*')
    .neq('availability_status', 'unavailable')
    .gte('experience_years', minExperience)
    .order('is_verified', { ascending: false })
    .order('updated_at', { ascending: false });

  if (
    availability === 'available' ||
    availability === 'open_to_offers' ||
    availability === 'hired'
  ) {
    dbQuery = dbQuery.eq('availability_status', availability as AvailabilityStatus);
  }

  if (queryText) {
    const safePattern = queryText.replace(/[%_]/g, '');
    dbQuery = dbQuery.or(
      `full_name.ilike.%${safePattern}%,headline.ilike.%${safePattern}%,location.ilike.%${safePattern}%`
    );
  }

  const { data: candidates } = await dbQuery;

  const filtered = (candidates ?? []).filter((emp) => {
    if (!skillText) return true;
    const target = skillText.toLowerCase();
    return emp.skills.some((s) => s.toLowerCase().includes(target));
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Discover Talent
        </h2>
        <p className="text-sm text-slate-600">
          Search verified professionals by skill, availability, and experience.
        </p>
      </div>

      <TalentFilterBar
        initialQuery={queryText}
        initialSkill={skillText}
        initialAvailability={availability}
        initialMinExperience={minExperience}
      />

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <Users className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            No matching professionals found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing filters or broadening your skill query.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((employee) => (
            <TalentCard key={employee.id} employee={employee} />
          ))}
        </div>
      )}
    </div>
  );
}
