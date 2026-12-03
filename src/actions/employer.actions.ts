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
  employerProfileSchema,
  type EmployerProfileInput,
} from '@/validations/employer.schema';
import {
  createHiringRequestSchema,
  employerManageRequestSchema,
  type CreateHiringRequestInput,
  type EmployerManageRequestInput,
} from '@/validations/hiring.schema';

const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const ALLOWED_LOGO_MIME_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
};

export async function updateCompanyProfileAction(
  input: EmployerProfileInput
): Promise<ActionResult<{ updated: boolean }>> {
  const auth = await assertActionRole(['employer']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = employerProfileSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const { error } = await auth.supabase
    .from('employer_profiles')
    .update({
      company_name: parsed.data.company_name,
      contact_name: parsed.data.contact_name,
      website_url: parsed.data.website_url ? parsed.data.website_url : null,
      industry: parsed.data.industry ? parsed.data.industry : null,
      company_size: parsed.data.company_size ? parsed.data.company_size : null,
      location: parsed.data.location ? parsed.data.location : null,
    })
    .eq('id', auth.user.id);

  if (error) {
    return fail(error.message);
  }

  revalidatePath('/employer/company');
  revalidatePath('/employer/dashboard');
  return ok({ updated: true });
}

export async function uploadCompanyLogoAction(
  formData: FormData
): Promise<ActionResult<{ logoPath: string; signedUrl: string | null }>> {
  const auth = await assertActionRole(['employer']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return fail('Please choose an image file to upload.');
  }

  if (file.size === 0) {
    return fail('Uploaded image is empty.');
  }

  if (file.size > MAX_LOGO_BYTES) {
    return fail('Company logo must be 2 MB or smaller.');
  }

  const ext = ALLOWED_LOGO_MIME_TYPES[file.type];
  if (!ext) {
    return fail('Only PNG, JPEG, or WebP images are supported.');
  }

  const { avatars } = getStorageBuckets();
  const objectPath = `${auth.user.id}/logo.${ext}`;
  const buffer = await file.arrayBuffer();

  const { error: uploadError } = await auth.supabase.storage
    .from(avatars)
    .upload(objectPath, buffer, {
      contentType: file.type,
      upsert: true,
    });

  if (uploadError) {
    return fail(`Failed to upload logo: ${uploadError.message}`);
  }

  const { error: dbError } = await auth.supabase
    .from('employer_profiles')
    .update({ logo_path: objectPath })
    .eq('id', auth.user.id);

  if (dbError) {
    return fail(`Logo uploaded but profile update failed: ${dbError.message}`);
  }

  const { data: signedData } = await auth.supabase.storage
    .from(avatars)
    .createSignedUrl(objectPath, 3600);

  revalidatePath('/employer/company');
  revalidatePath('/employer/dashboard');
  return ok({
    logoPath: objectPath,
    signedUrl: signedData?.signedUrl ?? null,
  });
}

export async function createHiringRequestAction(
  input: CreateHiringRequestInput
): Promise<ActionResult<{ requestId: string }>> {
  const auth = await assertActionRole(['employer']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = createHiringRequestSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const {
    employee_id,
    job_title,
    contract_type,
    offered_compensation,
    currency,
    message,
  } = parsed.data;

  const { data: candidate, error: candidateError } = await auth.supabase
    .from('employee_profiles')
    .select('id, availability_status')
    .eq('id', employee_id)
    .maybeSingle();

  if (candidateError || !candidate) {
    return fail('Candidate is not available for hiring.');
  }

  if (
    candidate.availability_status !== 'available' &&
    candidate.availability_status !== 'open_to_offers'
  ) {
    return fail('This professional is not currently accepting new offers.');
  }

  const { data: created, error: insertError } = await auth.supabase
    .from('hiring_requests')
    .insert({
      employer_id: auth.user.id,
      employee_id,
      job_title,
      contract_type,
      offered_compensation,
      currency,
      message: message ? message : null,
      status: 'pending',
    })
    .select('id')
    .single();

  if (insertError || !created) {
    return fail(insertError?.message ?? 'Failed to send hiring request.');
  }

  revalidatePath('/employer/hires');
  revalidatePath('/employer/dashboard');
  revalidatePath(`/employer/talent/${employee_id}`);
  revalidatePath('/employee/offers');
  revalidatePath('/employee/dashboard');
  revalidatePath('/admin/hires');
  revalidatePath('/admin/dashboard');

  return ok({ requestId: created.id });
}

export async function updateHiringRequestStatusAction(
  input: EmployerManageRequestInput
): Promise<ActionResult<{ status: 'withdrawn' | 'completed' }>> {
  const auth = await assertActionRole(['employer']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = employerManageRequestSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const expectedCurrentStatus =
    parsed.data.status === 'withdrawn' ? 'pending' : 'accepted';

  const { data: updated, error } = await auth.supabase
    .from('hiring_requests')
    .update({ status: parsed.data.status })
    .eq('id', parsed.data.request_id)
    .eq('employer_id', auth.user.id)
    .eq('status', expectedCurrentStatus)
    .select('id, status')
    .maybeSingle();

  if (error || !updated) {
    return fail(
      error?.message ??
        `Hiring request must be ${expectedCurrentStatus} to transition to ${parsed.data.status}.`
    );
  }

  revalidatePath('/employer/hires');
  revalidatePath('/employer/dashboard');
  revalidatePath('/employee/offers');
  revalidatePath('/employee/dashboard');
  revalidatePath('/admin/hires');
  revalidatePath('/admin/dashboard');

  return ok({ status: parsed.data.status });
}
