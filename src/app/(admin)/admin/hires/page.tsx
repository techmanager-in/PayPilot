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
import {
  formatContractType,
  formatCurrency,
  formatDateTime,
  formatHiringStatus,
  getHiringStatusBadgeVariant,
} from '@/lib/utils/format';
import type { HiringRequestWithPartiesDTO } from '@/types/domain.types';

export default async function AdminGlobalHiresPage() {
  await requireRole(['admin']);
  const supabase = await createClient();

  const { data: requests } = await supabase
    .from('hiring_requests')
    .select(
      '*, employer_profiles(id, company_name, contact_name, industry, location, is_verified, logo_path), employee_profiles(id, full_name, headline, skills, location, is_verified, availability_status)'
    )
    .order('created_at', { ascending: false })
    .limit(100);

  const typedRequests = (requests ?? []) as unknown as HiringRequestWithPartiesDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Global Hiring Activity
        </h2>
        <p className="text-sm text-slate-600">
          Read-only audit monitor of all hiring requests across employers and
          employees.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Hiring Requests ({typedRequests.length})</CardTitle>
          <CardDescription>
            Most recent 100 offers and active engagements.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {typedRequests.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No hiring requests recorded yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employer</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Contract</TableHead>
                  <TableHead>Compensation</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {typedRequests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="font-medium text-slate-900">
                      {req.employer_profiles?.company_name ?? 'Employer'}
                    </TableCell>
                    <TableCell className="font-medium text-slate-800">
                      {req.employee_profiles?.full_name ?? 'Employee'}
                    </TableCell>
                    <TableCell>{req.job_title}</TableCell>
                    <TableCell>{formatContractType(req.contract_type)}</TableCell>
                    <TableCell className="font-medium">
                      {formatCurrency(req.offered_compensation, req.currency)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getHiringStatusBadgeVariant(req.status)}>
                        {formatHiringStatus(req.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {formatDateTime(req.created_at)}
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
