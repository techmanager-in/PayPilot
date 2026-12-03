import Link from 'next/link';
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import {
  formatCurrency,
  formatDate,
  formatHiringStatus,
  getHiringStatusBadgeVariant,
} from '@/lib/utils/format';
import type { HiringRequestWithPartiesDTO } from '@/types/domain.types';

export default async function EmployerDashboardPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const [{ data: employer }, { data: requests }] = await Promise.all([
    supabase
      .from('employer_profiles')
      .select('*')
      .eq('id', user.id)
      .single(),
    supabase
      .from('hiring_requests')
      .select(
        '*, employer_profiles(id, company_name, contact_name, industry, location, is_verified, logo_path), employee_profiles(id, full_name, headline, skills, location, is_verified, availability_status)'
      )
      .eq('employer_id', user.id)
      .order('created_at', { ascending: false }),
  ]);

  const typedRequests = (requests ?? []) as unknown as HiringRequestWithPartiesDTO[];
  const pendingCount = typedRequests.filter((r) => r.status === 'pending').length;
  const activeHiresCount = typedRequests.filter(
    (r) => r.status === 'accepted'
  ).length;
  const completedCount = typedRequests.filter(
    (r) => r.status === 'completed'
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {employer?.company_name || 'Employer Overview'}
          </h2>
          <p className="text-sm text-slate-600">
            Discover vetted professionals and manage your hiring pipeline.
          </p>
        </div>
        <Link
          href="/employer/talent"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700"
        >
          <span>Browse Talent</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Active Hires</CardDescription>
            <CardTitle className="text-2xl">{activeHiresCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              <span>{completedCount} completed engagements</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Pending Offers</CardDescription>
            <CardTitle className="text-2xl">{pendingCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-amber-600">
              <Clock className="h-4 w-4" />
              <span>Awaiting candidate reply</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Sent Requests</CardDescription>
            <CardTitle className="text-2xl">{typedRequests.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <BriefcaseBusiness className="h-4 w-4" />
              <span>Across all contract types</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Company Verification</CardDescription>
            <CardTitle className="text-xl">
              {employer?.is_verified ? 'Verified' : 'Pending'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck
                className={
                  employer?.is_verified
                    ? 'h-4 w-4 text-emerald-600'
                    : 'h-4 w-4 text-slate-400'
                }
              />
              <span>
                {employer?.is_verified
                  ? 'Trusted badge visible to talent'
                  : 'Complete company profile'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Hiring Activity</CardTitle>
            <CardDescription>
              Latest offers sent to employees on the platform.
            </CardDescription>
          </div>
          <Link
            href="/employer/hires"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Manage all
          </Link>
        </CardHeader>
        <CardContent>
          {typedRequests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
              No hiring requests sent yet. Visit{' '}
              <Link
                href="/employer/talent"
                className="font-semibold text-indigo-600 hover:underline"
              >
                Discover Talent
              </Link>{' '}
              to send your first offer.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {typedRequests.slice(0, 6).map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {req.job_title} &mdash;{' '}
                      <span className="text-slate-600">
                        {req.employee_profiles?.full_name ?? 'Candidate'}
                      </span>
                    </p>
                    <p className="text-xs text-slate-500">
                      Sent {formatDate(req.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-900">
                      {formatCurrency(req.offered_compensation, req.currency)}
                    </span>
                    <Badge variant={getHiringStatusBadgeVariant(req.status)}>
                      {formatHiringStatus(req.status)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
