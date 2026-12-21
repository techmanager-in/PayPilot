'use server';

import { revalidatePath } from 'next/cache';
import { assertActionRole } from '@/lib/auth/guards';
import {
  fail,
  fromZodError,
  ok,
  type ActionResult,
} from '@/lib/utils/action-response';
import {
  employmentAgreementSchema,
  type EmploymentAgreementInput,
} from '@/validations/agreement.schema';

export async function submitEmploymentAgreementAction(
  input: EmploymentAgreementInput
): Promise<ActionResult<{ signedAt: string }>> {
  const auth = await assertActionRole(['employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = employmentAgreementSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const signedAt = new Date().toISOString();

  const { error } = await auth.supabase
    .from('employment_agreements')
    .upsert(
      {
        employee_id: auth.user.id,
        employee_name: parsed.data.employee_name,
        father_name: parsed.data.father_name,
        employee_address: parsed.data.employee_address,
        signature_place: parsed.data.signature_place,
        signature_svg: parsed.data.signature_svg,
        agreement_version: 'v1.0',
        accepted_terms: true,
        signed_at: signedAt,
      },
      { onConflict: 'employee_id' }
    );

  if (error) {
    return fail(error.message);
  }

  revalidatePath('/employee/dashboard');
  revalidatePath('/employee/agreement');
  revalidatePath('/employee/profile');
  revalidatePath('/employment-agreement');
  revalidatePath('/admin/employees');

  return ok({ signedAt });
}
