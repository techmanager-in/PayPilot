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
import type { EmployeeWithProfileDTO } from '@/types/domain.types';

export default async function AdminEmployeesPage() {
  await requireRole(['admin']);
  const supabase = await createClient();

  const { data: employees } = await supabase
    .from('employee_profiles')
    .select('*, profiles(email, account_status, created_at)')
    .order('created_at', { ascending: false });

  const rows = (employees ?? []) as unknown as EmployeeWithProfileDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Employee Directory
        </h2>
        <p className="text-sm text-slate-600">
          Verify talent profiles or suspend/activate accounts. Every action is
          recorded in audit logs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registered Employees ({rows.length})</CardTitle>
          <CardDescription>
            Search and moderate individual professionals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UsersDataTable mode="employee" rows={rows} />
        </CardContent>
      </Card>
    </div>
  );
}
