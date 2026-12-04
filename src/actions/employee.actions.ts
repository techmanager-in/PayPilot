'use server';

import { revalidatePath } from 'next/cache';
import { getStorageBuckets } from '@/env';
import { assertActionRole } from '@/lib/auth/guards';
import {
  fail,
  fromZodError,
  ok,
  type ActionResult,
} from '@/lib/utils/action-response';
import {
  employeeProfileSchema,
  type EmployeeProfileInput,
} from '@/validations/employee.schema';
import {
  respondToOfferSchema,
  type RespondToOfferInput,
} from '@/validations/hiring.schema';

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_RESUME_MIME_TYPES: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    'docx',
};

export async function updateEmployeeProfileAction(
  input: EmployeeProfileInput
): Promise<ActionResult<{ updated: boolean }>> {
  const auth = await assertActionRole(['employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = employeeProfileSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const normalizedSkills = Array.from(
    new Set(
      parsed.data.skills
        .map((skill) => skill.trim())
        .filter((skill) => skill.length > 0)
    )
  );

  const expectedSalary =
    parsed.data.expected_salary === '' ||
    parsed.data.expected_salary === undefined ||
    parsed.data.expected_salary === null
      ? null
      : Number(parsed.data.expected_salary);

  const age =
    parsed.data.age === '' ||
    parsed.data.age === undefined ||
    parsed.data.age === null
      ? null
      : Number(parsed.data.age);

  const { error } = await auth.supabase
    .from('employee_profiles')
    .update({
      full_name: parsed.data.full_name,
      phone: parsed.data.phone ? parsed.data.phone : null,
      age,
      industry: parsed.data.industry ? parsed.data.industry : null,
      past_experience: parsed.data.past_experience
        ? parsed.data.past_experience
        : null,
      headline: parsed.data.headline ? parsed.data.headline : null,
      bio: parsed.data.bio ? parsed.data.bio : null,
      skills: normalizedSkills,
      experience_years: parsed.data.experience_years,
      expected_salary: expectedSalary,
      currency: parsed.data.currency,
      availability_status: parsed.data.availability_status,
      location: parsed.data.location ? parsed.data.location : null,
    })
    .eq('id', auth.user.id);

  if (error) {
    return fail(error.message);
  }

  revalidatePath('/employee/dashboard');
  revalidatePath('/employee/profile');
  revalidatePath('/employer/talent');
  revalidatePath('/admin/employees');
  return ok({ updated: true });
}

export async function uploadResumeAction(
  formData: FormData
): Promise<ActionResult<{ resumePath: string; signedUrl: string | null }>> {
  const auth = await assertActionRole(['employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return fail('Please select a resume file to upload.');
  }

  if (file.size === 0) {
    return fail('Uploaded file is empty.');
  }

  if (file.size > MAX_RESUME_BYTES) {
    return fail('Resume file size must be 5 MB or less.');
  }

  const ext = ALLOWED_RESUME_MIME_TYPES[file.type];
  if (!ext) {
    return fail('Only PDF, DOC, or DOCX resume files are supported.');
  }

  const { resumes } = getStorageBuckets();
  const objectPath = `${auth.user.id}/resume.${ext}`;
  const buffer = await file.arrayBuffer();

  const { error: uploadError } = await auth.supabase.storage
    .from(resumes)
    .upload(objectPath, buffer, {
      contentType: file.type,
      upsert: true,
    });

  if (uploadError) {
    return fail(`Failed to upload resume: ${uploadError.message}`);
  }

  const { error: dbError } = await auth.supabase
    .from('employee_profiles')
    .update({ resume_path: objectPath })
    .eq('id', auth.user.id);

  if (dbError) {
    return fail(`Resume uploaded but profile update failed: ${dbError.message}`);
  }

  const { data: signedData } = await auth.supabase.storage
    .from(resumes)
    .createSignedUrl(objectPath, 3600);

  revalidatePath('/employee/profile');
  revalidatePath('/employee/dashboard');
  return ok({
    resumePath: objectPath,
    signedUrl: signedData?.signedUrl ?? null,
  });
}

export async function getSignedResumeUrlAction(
  employeeId?: string
): Promise<ActionResult<{ signedUrl: string }>> {
  const auth = await assertActionRole(['employee', 'employer', 'admin']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const targetId =
    auth.profile.role === 'employee' ? auth.user.id : (employeeId ?? '');

  if (!targetId) {
    return fail('Employee ID is required.');
  }

  const { data: employee, error: lookupError } = await auth.supabase
    .from('employee_profiles')
    .select('resume_path')
    .eq('id', targetId)
    .maybeSingle();

  if (lookupError || !employee) {
    return fail('Employee profile not found or inaccessible.');
  }

  if (!employee.resume_path) {
    return fail('No resume has been uploaded yet.');
  }

  const { resumes } = getStorageBuckets();
  const { data: signedData, error: signError } = await auth.supabase.storage
    .from(resumes)
    .createSignedUrl(employee.resume_path, 300);

  if (signError || !signedData?.signedUrl) {
    return fail(signError?.message ?? 'Unable to generate resume download link.');
  }

  return ok({ signedUrl: signedData.signedUrl });
}

export async function respondToOfferAction(
  input: RespondToOfferInput
): Promise<ActionResult<{ status: 'accepted' | 'rejected' }>> {
  const auth = await assertActionRole(['employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = respondToOfferSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const { request_id, decision } = parsed.data;

  const { data: updatedRequest, error: updateError } = await auth.supabase
    .from('hiring_requests')
    .update({ status: decision })
    .eq('id', request_id)
    .eq('employee_id', auth.user.id)
    .eq('status', 'pending')
    .select('id, status')
    .maybeSingle();

  if (updateError || !updatedRequest) {
    return fail(
      updateError?.message ?? 'Offer not found or is no longer pending.'
    );
  }

  if (decision === 'accepted') {
    await auth.supabase
      .from('employee_profiles')
      .update({ availability_status: 'hired' })
      .eq('id', auth.user.id);
  }

  revalidatePath('/employee/offers');
  revalidatePath('/employee/dashboard');
  revalidatePath('/employee/profile');
  revalidatePath('/employer/hires');
  revalidatePath('/employer/dashboard');
  revalidatePath('/employer/talent');
  revalidatePath('/admin/hires');
  revalidatePath('/admin/dashboard');

  return ok({ status: decision });
}
