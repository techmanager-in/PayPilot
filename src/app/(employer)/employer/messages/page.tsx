import {
  MessagesInbox,
  type RecipientOption,
} from '@/components/messaging/messages-inbox';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import type { MessageWithProfilesDTO } from '@/types/domain.types';

export default async function EmployerMessagesPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const [{ data: rawMessages }, { data: admins }] = await Promise.all([
    supabase
      .from('messages')
      .select(
        '*, sender_profile:profiles!messages_sender_id_fkey(id, email, role), recipient_profile:profiles!messages_recipient_id_fkey(id, email, role)'
      )
      .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
      .order('created_at', { ascending: false }),
    supabase
      .from('profiles')
      .select('id, email, role')
      .eq('role', 'admin')
      .eq('account_status', 'active'),
  ]);

  const messages = (rawMessages ?? []) as unknown as MessageWithProfilesDTO[];
  const recipients: RecipientOption[] = (admins ?? []).map((admin) => ({
    id: admin.id,
    label: `People Pilot Admin (${admin.email})`,
    role: 'admin',
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Messages
        </h2>
        <p className="text-sm text-slate-600">
          Direct communication with the People Pilot agency team about candidate
          matches and interviews.
        </p>
      </div>

      <MessagesInbox
        currentUserId={user.id}
        messages={messages}
        recipients={recipients}
        composeTitle="Message People Pilot Team"
        composeDescription="Follow up on your posted requirements or schedule candidate introductions."
      />
    </div>
  );
}
