import { UsersDataTable } from '@/components/admin/users-data-table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import type { EmployerWithProfileDTO } from '@/types/domain.types';

export default async function AdminEmployersPage() {
  await requireRole(['admin']);
  const supabase = await createClient();

  const { data: employers } = await supabase
    .from('employer_profiles')
    .select('*, profiles(email, account_status, created_at)')
    .order('created_at', { ascending: false });

  const rows = (employers ?? []) as unknown as EmployerWithProfileDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Employer Directory
        </h2>
        <p className="text-sm text-slate-600">
          Verify employer organizations or suspend/activate accounts. Every
          action is recorded in audit logs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registered Employers ({rows.length})</CardTitle>
          <CardDescription>
            Search and moderate hiring companies.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UsersDataTable mode="employer" rows={rows} />
        </CardContent>
      </Card>
    </div>
  );
}
