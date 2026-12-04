import {
  MessagesInbox,
  type RecipientOption,
} from '@/components/messaging/messages-inbox';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import type { MessageWithProfilesDTO } from '@/types/domain.types';

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ recipient?: string; subject?: string }>;
}) {
  const { user } = await requireRole(['admin']);
  const params = await searchParams;
  const supabase = await createClient();

  const [{ data: rawMessages }, { data: profiles }, { data: employers }, { data: employees }] =
    await Promise.all([
      supabase
        .from('messages')
        .select(
          '*, sender_profile:profiles!messages_sender_id_fkey(id, email, role), recipient_profile:profiles!messages_recipient_id_fkey(id, email, role)'
        )
        .order('created_at', { ascending: false }),
      supabase
        .from('profiles')
        .select('id, email, role, account_status')
        .in('role', ['employer', 'employee'])
        .eq('account_status', 'active')
        .order('created_at', { ascending: false }),
      supabase.from('employer_profiles').select('id, company_name, contact_name'),
      supabase.from('employee_profiles').select('id, full_name'),
    ]);

  const employerMap = new Map(
    (employers ?? []).map((e) => [
      e.id,
      e.company_name ? `${e.company_name} (${e.contact_name})` : e.contact_name,
    ])
  );
  const employeeMap = new Map(
    (employees ?? []).map((e) => [e.id, e.full_name])
  );

  const recipients: RecipientOption[] = (profiles ?? []).map((p) => {
    const displayName =
      p.role === 'employer'
        ? employerMap.get(p.id) || p.email
        : employeeMap.get(p.id) || p.email;
    return {
      id: p.id,
      label: `${displayName} — ${p.email}`,
      role: p.role,
    };
  });

  const messages = (rawMessages ?? []) as unknown as MessageWithProfilesDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Platform Messages
        </h2>
        <p className="text-sm text-slate-600">
          Send direct updates to Employers (business owners) and Candidates on
          People Pilot.
        </p>
      </div>

      <MessagesInbox
        currentUserId={user.id}
        messages={messages}
        recipients={recipients}
        defaultRecipientId={params.recipient}
        defaultSubject={params.subject}
        composeTitle="Message Employer or Candidate"
        composeDescription="Select any registered owner or candidate to send an update."
      />
    </div>
  );
}
