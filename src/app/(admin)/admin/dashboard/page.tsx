import Link from 'next/link';
import { MetricsGrid } from '@/components/admin/metrics-grid';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import { formatDateTime } from '@/lib/utils/format';
import type { AdminDashboardMetrics } from '@/types/domain.types';

const EMPTY_METRICS: AdminDashboardMetrics = {
  total_employees: 0,
  verified_employees: 0,
  available_employees: 0,
  total_employers: 0,
  verified_employers: 0,
  total_hiring_requests: 0,
  accepted_hires: 0,
  recent_signups_30d: 0,
  total_requirements: 0,
  open_requirements: 0,
  total_messages: 0,
};

export default async function AdminDashboardPage() {
  await requireRole(['admin']);
  const supabase = await createClient();

  const [{ data: metricsRows }, { data: recentProfiles }] = await Promise.all([
    supabase.rpc('get_admin_dashboard_metrics'),
    supabase
      .from('profiles')
      .select('id, email, role, account_status, created_at')
      .order('created_at', { ascending: false })
      .limit(8),
  ]);

  const metrics: AdminDashboardMetrics =
    Array.isArray(metricsRows) && metricsRows[0]
      ? metricsRows[0]
      : EMPTY_METRICS;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Admin Dashboard
          </h2>
          <p className="text-sm text-slate-600">
            Overview of People Pilot registrations, requirements, and platform
            activity.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/employees"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Filter Candidates
          </Link>
          <Link
            href="/admin/requirements"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Employer Requirements
          </Link>
          <Link
            href="/admin/messages"
            className="rounded-lg bg-[#0F2B5B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173b7a]"
          >
            Send Messages
          </Link>
        </div>
      </div>

      <MetricsGrid metrics={metrics} />

      <Card>
        <CardHeader>
          <CardTitle>Recent Registrations</CardTitle>
          <CardDescription>
            Latest accounts created across the People Pilot platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!recentProfiles || recentProfiles.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              No registered users yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Registered</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentProfiles.map((userRow) => (
                  <TableRow key={userRow.id}>
                    <TableCell className="font-medium text-slate-900">
                      {userRow.email}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="uppercase">
                        {userRow.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          userRow.account_status === 'active'
                            ? 'success'
                            : 'destructive'
                        }
                      >
                        {userRow.account_status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {formatDateTime(userRow.created_at)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
