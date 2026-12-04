'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { isAdminSupabaseConfigured } from '@/env';
import { assertActionRole } from '@/lib/auth/guards';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  fail,
  fromZodError,
  ok,
  type ActionResult,
} from '@/lib/utils/action-response';

const toggleVerificationSchema = z.object({
  targetType: z.enum(['employee', 'employer']),
  targetId: z.uuid({ error: 'Invalid target user ID' }),
  isVerified: z.boolean(),
});

const updateAccountStatusSchema = z.object({
  targetUserId: z.uuid({ error: 'Invalid target user ID' }),
  accountStatus: z.enum(['active', 'suspended']),
  targetType: z.enum(['employee', 'employer']),
});

export type ToggleVerificationInput = z.infer<typeof toggleVerificationSchema>;
export type UpdateAccountStatusInput = z.infer<typeof updateAccountStatusSchema>;

export async function toggleVerificationAction(
  input: ToggleVerificationInput
): Promise<ActionResult<{ isVerified: boolean }>> {
  const auth = await assertActionRole(['admin']);
  if (!auth.authorized) {
    return fail(auth.error);
  }
  if (!isAdminSupabaseConfigured()) {
    return fail(
      'SUPABASE_SERVICE_ROLE_KEY is missing from environment variables for admin actions.'
    );
  }

  const parsed = toggleVerificationSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const { targetType, targetId, isVerified } = parsed.data;
  const targetTable =
    targetType === 'employee' ? 'employee_profiles' : 'employer_profiles';

  const adminClient = createAdminClient();
  const { error: updateError } = await adminClient
    .from(targetTable)
    .update({ is_verified: isVerified })
    .eq('id', targetId);

  if (updateError) {
    return fail(updateError.message);
  }

  const { error: logError } = await adminClient
    .from('admin_audit_logs')
    .insert({
      admin_id: auth.user.id,
      action: isVerified ? 'VERIFY_ACCOUNT' : 'UNVERIFY_ACCOUNT',
      target_table: targetTable,
      target_id: targetId,
      metadata: { targetType, isVerified },
    });

  if (logError) {
    return fail(`Verification updated, but audit logging failed: ${logError.message}`);
  }

  revalidatePath('/admin/dashboard');
  revalidatePath('/admin/employees');
  revalidatePath('/admin/employers');
  revalidatePath('/admin/audit-logs');
  revalidatePath('/employer/talent');

  return ok({ isVerified });
}

export async function updateAccountStatusAction(
  input: UpdateAccountStatusInput
): Promise<ActionResult<{ accountStatus: 'active' | 'suspended' }>> {
  const auth = await assertActionRole(['admin']);
  if (!auth.authorized) {
    return fail(auth.error);
  }
  if (!isAdminSupabaseConfigured()) {
    return fail(
      'SUPABASE_SERVICE_ROLE_KEY is missing from environment variables for admin actions.'
    );
  }

  const parsed = updateAccountStatusSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const { targetUserId, accountStatus, targetType } = parsed.data;

  if (targetUserId === auth.user.id) {
    return fail('Administrators cannot suspend or modify their own account status.');
  }

  const adminClient = createAdminClient();
  const { error: updateError } = await adminClient
    .from('profiles')
    .update({ account_status: accountStatus })
    .eq('id', targetUserId);

  if (updateError) {
    return fail(updateError.message);
  }

  const { error: logError } = await adminClient
    .from('admin_audit_logs')
    .insert({
      admin_id: auth.user.id,
      action: accountStatus === 'suspended' ? 'SUSPEND_USER' : 'ACTIVATE_USER',
      target_table: 'profiles',
      target_id: targetUserId,
      metadata: { targetType, accountStatus },
    });

  if (logError) {
    return fail(`Account status updated, but audit logging failed: ${logError.message}`);
  }

  revalidatePath('/admin/dashboard');
  revalidatePath('/admin/employees');
  revalidatePath('/admin/employers');
  revalidatePath('/admin/audit-logs');
  revalidatePath('/employer/talent');

  return ok({ accountStatus });
}
