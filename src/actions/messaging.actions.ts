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
import {
  notifyMatchSchema,
  sendMessageSchema,
  type NotifyMatchInput,
  type SendMessageInput,
} from '@/validations/messaging.schema';

export async function sendMessageAction(
  input: SendMessageInput
): Promise<ActionResult<{ messageId: string }>> {
  const auth = await assertActionRole(['admin', 'employer', 'employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsed = sendMessageSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  if (parsed.data.recipient_id === auth.user.id) {
    return fail('You cannot send a message to yourself.');
  }

  const dbClient =
    auth.profile.role === 'admin' && isAdminSupabaseConfigured()
      ? createAdminClient()
      : auth.supabase;

  // Verify recipient exists and role rules
  const { data: recipient } = await dbClient
    .from('profiles')
    .select('id, role, account_status')
    .eq('id', parsed.data.recipient_id)
    .maybeSingle();

  if (!recipient || recipient.account_status !== 'active') {
    return fail('Recipient account is unavailable.');
  }

  if (auth.profile.role !== 'admin' && recipient.role !== 'admin') {
    return fail('Messages can only be exchanged with the People Pilot Admin team.');
  }

  const { data: created, error: insertError } = await dbClient
    .from('messages')
    .insert({
      sender_id: auth.user.id,
      recipient_id: parsed.data.recipient_id,
      requirement_id: parsed.data.requirement_id
        ? parsed.data.requirement_id
        : null,
      subject: parsed.data.subject,
      body: parsed.data.body,
      is_read: false,
    })
    .select('id')
    .single();

  if (insertError || !created) {
    return fail(insertError?.message ?? 'Failed to send message.');
  }

  const targetLink =
    recipient.role === 'employer'
      ? '/employer/messages'
      : recipient.role === 'employee'
        ? '/employee/messages'
        : '/admin/messages';

  const senderLabel =
    auth.profile.role === 'admin'
      ? 'People Pilot Team'
      : auth.profile.email;

  await dbClient.from('notifications').insert({
    user_id: recipient.id,
    type: 'message_received',
    title: `New Message: ${parsed.data.subject}`,
    body: `From ${senderLabel} — ${parsed.data.body.slice(0, 140)}${parsed.data.body.length > 140 ? '...' : ''}`,
    link_href: targetLink,
    related_requirement_id: parsed.data.requirement_id
      ? parsed.data.requirement_id
      : null,
  });

  if (auth.profile.role === 'admin' && isAdminSupabaseConfigured()) {
    await dbClient.from('admin_audit_logs').insert({
      admin_id: auth.user.id,
      action: 'SEND_MESSAGE',
      target_table: 'messages',
      target_id: created.id,
      metadata: {
        recipientId: recipient.id,
        recipientRole: recipient.role,
        subject: parsed.data.subject,
      },
    });
  }

  revalidatePath('/admin/messages');
  revalidatePath('/admin/dashboard');
  revalidatePath('/employer/messages');
  revalidatePath('/employer/notifications');
  revalidatePath('/employer/dashboard');
  revalidatePath('/employee/messages');
  revalidatePath('/employee/dashboard');

  return ok({ messageId: created.id });
}

export async function adminNotifyRequirementMatchAction(
  input: NotifyMatchInput
): Promise<ActionResult<{ matchedCount: number }>> {
  const auth = await assertActionRole(['admin']);
  if (!auth.authorized) {
    return fail(auth.error);
  }
  if (!isAdminSupabaseConfigured()) {
    return fail(
      'SUPABASE_SERVICE_ROLE_KEY is missing from environment variables for admin actions.'
    );
  }

  const parsed = notifyMatchSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const adminClient = createAdminClient();
  const { data: requirement, error: reqError } = await adminClient
    .from('job_requirements')
    .select('*')
    .eq('id', parsed.data.requirement_id)
    .maybeSingle();

  if (reqError || !requirement) {
    return fail('Job requirement not found.');
  }

  // Count matching employees
  const { data: candidates } = await adminClient
    .from('employee_profiles')
    .select('id, industry, experience_years, age, expected_salary, skills, availability_status')
    .in('availability_status', ['available', 'open_to_offers'])
    .gte('experience_years', requirement.experience_min);

  const reqIndustry = requirement.industry?.trim().toLowerCase() || '';
  const reqSkills = (requirement.skills_required ?? []).map((s: string) =>
    s.toLowerCase()
  );

  const matchedCandidates = (candidates ?? []).filter((emp) => {
    if (
      requirement.experience_max !== null &&
      emp.experience_years > requirement.experience_max
    ) {
      return false;
    }
    if (
      requirement.age_min !== null &&
      (emp.age === null || emp.age < requirement.age_min)
    ) {
      return false;
    }
    if (
      requirement.age_max !== null &&
      (emp.age === null || emp.age > requirement.age_max)
    ) {
      return false;
    }
    if (
      requirement.salary_max !== null &&
      emp.expected_salary !== null &&
      emp.expected_salary > requirement.salary_max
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
      const empSkills = emp.skills.map((s: string) => s.toLowerCase());
      const hasOverlap = reqSkills.some((rs: string) =>
        empSkills.some((es: string) => es.includes(rs) || rs.includes(es))
      );
      if (!hasOverlap) return false;
    }
    return true;
  });

  const matchCount = Math.max(matchedCandidates.length, requirement.matched_count);
  const customNote = parsed.data.note?.trim();

  await adminClient
    .from('job_requirements')
    .update({ status: 'matched', matched_count: matchCount })
    .eq('id', requirement.id);

  const notificationBody =
    matchCount > 0
      ? `Yes! We found ${matchCount} matching candidate${matchCount === 1 ? '' : 's'} for "${requirement.job_title}". People Pilot will connect you soon.${customNote ? ` Note: ${customNote}` : ''}`
      : `Good news! Our People Pilot agency team has shortlisted candidates for "${requirement.job_title}" and will connect you soon.${customNote ? ` Note: ${customNote}` : ''}`;

  await adminClient.from('notifications').insert({
    user_id: requirement.employer_id,
    type: 'match_found',
    title: `Match Found for "${requirement.job_title}"`,
    body: notificationBody,
    link_href: '/employer/messages',
    related_requirement_id: requirement.id,
  });

  await adminClient.from('messages').insert({
    sender_id: auth.user.id,
    recipient_id: requirement.employer_id,
    requirement_id: requirement.id,
    subject: `Candidate Match Update: ${requirement.job_title}`,
    body: notificationBody,
    is_read: false,
  });

  await adminClient.from('admin_audit_logs').insert({
    admin_id: auth.user.id,
    action: 'NOTIFY_REQUIREMENT_MATCH',
    target_table: 'job_requirements',
    target_id: requirement.id,
    metadata: {
      employerId: requirement.employer_id,
      jobTitle: requirement.job_title,
      matchedCount: matchCount,
    },
  });

  revalidatePath('/admin/requirements');
  revalidatePath('/admin/messages');
  revalidatePath('/admin/dashboard');
  revalidatePath('/employer/requirements');
  revalidatePath('/employer/notifications');
  revalidatePath('/employer/messages');
  revalidatePath('/employer/dashboard');

  return ok({ matchedCount: matchCount });
}

export async function markNotificationReadAction(
  notificationId: string
): Promise<ActionResult<{ read: boolean }>> {
  const auth = await assertActionRole(['admin', 'employer', 'employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsedId = z.uuid().safeParse(notificationId);
  if (!parsedId.success) {
    return fail('Invalid notification ID.');
  }

  const { error } = await auth.supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', parsedId.data)
    .eq('user_id', auth.user.id);

  if (error) {
    return fail(error.message);
  }

  revalidatePath('/employer/notifications');
  revalidatePath('/employer/dashboard');
  revalidatePath('/employee/dashboard');
  return ok({ read: true });
}

export async function markMessageReadAction(
  messageId: string
): Promise<ActionResult<{ read: boolean }>> {
  const auth = await assertActionRole(['admin', 'employer', 'employee']);
  if (!auth.authorized) {
    return fail(auth.error);
  }

  const parsedId = z.uuid().safeParse(messageId);
  if (!parsedId.success) {
    return fail('Invalid message ID.');
  }

  const { error } = await auth.supabase
    .from('messages')
    .update({ is_read: true })
    .eq('id', parsedId.data)
    .eq('recipient_id', auth.user.id);

  if (error) {
    return fail(error.message);
  }

  revalidatePath('/admin/messages');
  revalidatePath('/employer/messages');
  revalidatePath('/employee/messages');
  return ok({ read: true });
}
