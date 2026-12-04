'use server';

import { revalidatePath } from 'next/cache';
import { isAdminSupabaseConfigured } from '@/env';
import { assertActionRole } from '@/lib/auth/guards';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  fail,
  fromZodError,
  ok,
  type ActionResult,
} from '@/lib/utils/action-response';
import {
  createRequirementSchema,
  updateRequirementStatusSchema,
  type CreateRequirementInput,
  type UpdateRequirementStatusInput,
} from '@/validations/requirement.schema';

function normalizeOptionalNumber(
  value: number | string | null | undefined
): number | null {
  if (value === '' || value === null || value === undefined) return null;
  const num = Number(value);
  return Number.isNaN(num) ? null : num;
}

export async function createJobRequirementAction(
  input: CreateRequirementInput
): Promise<ActionResult<{ requirementId: string; matchedCount: number }>> {
  const auth = await assertActionRole(['employer']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = createRequirementSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const normalizedSkills = Array.from(
    new Set(
      parsed.data.skills_required
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    )
  );

  const experienceMax = normalizeOptionalNumber(parsed.data.experience_max);
  const ageMin = normalizeOptionalNumber(parsed.data.age_min);
  const ageMax = normalizeOptionalNumber(parsed.data.age_max);
  const salaryMin = normalizeOptionalNumber(parsed.data.salary_min);
  const salaryMax = normalizeOptionalNumber(parsed.data.salary_max);

  if (experienceMax !== null && experienceMax < parsed.data.experience_min) {
    return fail('Maximum experience cannot be less than minimum experience.');
  }
  if (ageMin !== null && ageMax !== null && ageMax < ageMin) {
    return fail('Maximum age cannot be less than minimum age.');
  }
  if (salaryMin !== null && salaryMax !== null && salaryMax < salaryMin) {
    return fail('Maximum salary cannot be less than minimum salary.');
  }

  // Count matching discoverable employees
  let matchCount = 0;
  const { data: candidatePool } = await auth.supabase
    .from('employee_profiles')
    .select(
      'id, industry, experience_years, age, expected_salary, skills, availability_status'
    )
    .in('availability_status', ['available', 'open_to_offers'])
    .gte('experience_years', parsed.data.experience_min);

  if (candidatePool) {
    const reqIndustry = parsed.data.industry?.trim().toLowerCase() || '';
    const reqSkills = normalizedSkills.map((s) => s.toLowerCase());

    matchCount = candidatePool.filter((emp) => {
      if (experienceMax !== null && emp.experience_years > experienceMax) {
        return false;
      }
      if (ageMin !== null && (emp.age === null || emp.age < ageMin)) {
        return false;
      }
      if (ageMax !== null && (emp.age === null || emp.age > ageMax)) {
        return false;
      }
      if (
        salaryMax !== null &&
        emp.expected_salary !== null &&
        emp.expected_salary > salaryMax
      ) {
        return false;
      }
      if (
        reqIndustry &&
        emp.industry &&
        !emp.industry.toLowerCase().includes(reqIndustry) &&
        !reqIndustry.includes(emp.industry.toLowerCase())
      ) {
        return false;
      }
      if (reqSkills.length > 0 && emp.skills.length > 0) {
        const empSkills = emp.skills.map((s) => s.toLowerCase());
        const hasOverlap = reqSkills.some((rs) =>
          empSkills.some((es) => es.includes(rs) || rs.includes(es))
        );
        if (!hasOverlap) return false;
      }
      return true;
    }).length;
  }

  const initialStatus = matchCount > 0 ? 'matched' : 'open';

  const { data: created, error: insertError } = await auth.supabase
    .from('job_requirements')
    .insert({
      employer_id: auth.user.id,
      job_title: parsed.data.job_title,
      industry: parsed.data.industry ? parsed.data.industry : null,
      experience_min: parsed.data.experience_min,
      experience_max: experienceMax,
      age_min: ageMin,
      age_max: ageMax,
      salary_min: salaryMin,
      salary_max: salaryMax,
      currency: parsed.data.currency,
      contract_type: parsed.data.contract_type,
      skills_required: normalizedSkills,
      location: parsed.data.location ? parsed.data.location : null,
      description: parsed.data.description ? parsed.data.description : null,
      status: initialStatus,
      matched_count: matchCount,
    })
    .select('id')
    .single();

  if (insertError || !created) {
    return fail(insertError?.message ?? 'Failed to post requirement.');
  }

  // Create notification(s) for employer
  const notificationsToInsert = [
    {
      user_id: auth.user.id,
      type: 'requirement_posted',
      title: 'Requirement Posted Successfully',
      body: `Your requirement for "${parsed.data.job_title}" has been published to the People Pilot agency team.`,
      link_href: '/employer/requirements',
      related_requirement_id: created.id,
    },
  ];

  if (matchCount > 0) {
    notificationsToInsert.unshift({
      user_id: auth.user.id,
      type: 'match_found',
      title: 'Match Found!',
      body: `We have found ${matchCount} qualified candidate${matchCount === 1 ? '' : 's'} for your requirement "${parsed.data.job_title}". Our team will connect you soon.`,
      link_href: '/employer/talent',
      related_requirement_id: created.id,
    });
  }

  await auth.supabase.from('notifications').insert(notificationsToInsert);

  revalidatePath('/employer/dashboard');
  revalidatePath('/employer/requirements');
  revalidatePath('/employer/notifications');
  revalidatePath('/admin/requirements');
  revalidatePath('/admin/dashboard');
  revalidatePath('/employee/dashboard');

  return ok({ requirementId: created.id, matchedCount: matchCount });
}

export async function updateRequirementStatusAction(
  input: UpdateRequirementStatusInput
): Promise<ActionResult<{ status: 'open' | 'matched' | 'closed' }>> {
  const auth = await assertActionRole(['employer', 'admin']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = updateRequirementStatusSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const client =
    auth.profile.role === 'admin' && isAdminSupabaseConfigured()
      ? createAdminClient()
      : auth.supabase;

  let query = client
    .from('job_requirements')
    .update({ status: parsed.data.status })
    .eq('id', parsed.data.requirement_id);

  if (auth.profile.role === 'employer') {
    query = query.eq('employer_id', auth.user.id);
  }

  const { error } = await query;
  if (error) {
    return fail(error.message);
  }

  revalidatePath('/employer/requirements');
  revalidatePath('/employer/dashboard');
  revalidatePath('/admin/requirements');
  revalidatePath('/admin/dashboard');
  revalidatePath('/employee/dashboard');

  return ok({ status: parsed.data.status });
}
