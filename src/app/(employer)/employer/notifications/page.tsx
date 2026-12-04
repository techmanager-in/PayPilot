import { NotificationList } from '@/components/employer/notification-list';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import type { NotificationDTO } from '@/types/domain.types';

export default async function EmployerNotificationsPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const { data: notifications } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  const rows = (notifications ?? []) as NotificationDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Your Notifications
        </h2>
        <p className="text-sm text-slate-600">
          Match alerts and updates from the People Pilot agency team.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity &amp; Match Alerts ({rows.length})</CardTitle>
          <CardDescription>
            Receive confirmation when requirements are posted and when matching
            candidates are ready to connect.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <NotificationList notifications={rows} />
        </CardContent>
      </Card>
    </div>
  );
}
