import Link from 'next/link';
import { HireStatusActions } from '@/components/employer/hire-status-actions';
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
  formatDate,
  formatHiringStatus,
  getHiringStatusBadgeVariant,
} from '@/lib/utils/format';
import type { HiringRequestWithPartiesDTO } from '@/types/domain.types';

export default async function EmployerHiresPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const { data: requests } = await supabase
    .from('hiring_requests')
    .select(
      '*, employer_profiles(id, company_name, contact_name, industry, location, is_verified, logo_path), employee_profiles(id, full_name, headline, skills, location, is_verified, availability_status)'
    )
    .eq('employer_id', user.id)
    .order('created_at', { ascending: false });

  const typedRequests = (requests ?? []) as unknown as HiringRequestWithPartiesDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Hires &amp; Sent Offers
        </h2>
        <p className="text-sm text-slate-600">
          Track candidate responses, withdraw pending offers, or complete active
          engagements.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hiring Requests ({typedRequests.length})</CardTitle>
          <CardDescription>
            All offers sent by your company account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {typedRequests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
              No requests sent yet.{' '}
              <Link
                href="/employer/talent"
                className="font-semibold text-indigo-600 hover:underline"
              >
                Explore available talent
              </Link>
              .
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Contract</TableHead>
                  <TableHead>Compensation</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {typedRequests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="font-medium text-slate-900">
                      <Link
                        href={`/employer/talent/${req.employee_id}`}
                        className="hover:text-indigo-600 hover:underline"
                      >
                        {req.employee_profiles?.full_name ?? 'Candidate'}
                      </Link>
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
                      {formatDate(req.created_at)}
                    </TableCell>
                    <TableCell className="text-right">
                      <HireStatusActions
                        requestId={req.id}
                        currentStatus={req.status}
                      />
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
