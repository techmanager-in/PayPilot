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

export default async function AdminEmployeesPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    industry?: string;
    minExp?: string;
    maxExp?: string;
    minAge?: string;
    maxAge?: string;
    maxSalary?: string;
  }>;
}) {
  await requireRole(['admin']);
  const params = await searchParams;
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
          Candidate Directory
        </h2>
        <p className="text-sm text-slate-600">
          Inspect all registered employees, filter by industry, experience, age,
          or expected salary, view uploaded CVs, and verify accounts.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registered Candidates ({rows.length})</CardTitle>
          <CardDescription>
            Filter candidates as per employer requirements and inspect complete
            profiles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UsersDataTable
            mode="employee"
            rows={rows}
            initialQuery={params.q ?? ''}
            initialIndustry={params.industry ?? 'all'}
            initialMinExp={params.minExp ?? ''}
            initialMaxExp={params.maxExp ?? ''}
            initialMinAge={params.minAge ?? ''}
            initialMaxAge={params.maxAge ?? ''}
            initialMaxSalary={params.maxSalary ?? ''}
          />
        </CardContent>
      </Card>
    </div>
  );
}
