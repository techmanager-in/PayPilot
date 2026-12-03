import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, FileText, ShieldCheck } from 'lucide-react';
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
  formatAvailability,
  formatCurrency,
  formatDate,
  formatHiringStatus,
  getHiringStatusBadgeVariant,
} from '@/lib/utils/format';
import type { EmployeeProfileDTO, HiringRequestWithPartiesDTO } from '@/types/domain.types';

function calculateProfileCompleteness(emp: EmployeeProfileDTO): number {
  const checks = [
    emp.full_name.trim().length > 1,
    Boolean(emp.headline && emp.headline.trim().length > 0),
    Boolean(emp.bio && emp.bio.trim().length > 0),
    emp.skills.length > 0,
    emp.experience_years > 0,
    emp.expected_salary !== null,
    Boolean(emp.location && emp.location.trim().length > 0),
    Boolean(emp.resume_path),
  ];
  const passed = checks.filter(Boolean).length;
  return Math.round((passed / checks.length) * 100);
}

export default async function EmployeeDashboardPage() {
  const { user } = await requireRole(['employee']);
  const supabase = await createClient();

  const [{ data: employee }, { data: requests }] = await Promise.all([
    supabase
      .from('employee_profiles')
      .select('*')
      .eq('id', user.id)
      .single(),
    supabase
      .from('hiring_requests')
      .select(
        '*, employer_profiles(id, company_name, contact_name, industry, location, is_verified, logo_path), employee_profiles(id, full_name, headline, skills, location, is_verified, availability_status)'
      )
      .eq('employee_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const typedRequests = (requests ?? []) as unknown as HiringRequestWithPartiesDTO[];
  const pendingCount = typedRequests.filter((r) => r.status === 'pending').length;
  const acceptedCount = typedRequests.filter(
    (r) => r.status === 'accepted' || r.status === 'completed'
  ).length;
  const completeness = employee ? calculateProfileCompleteness(employee) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {employee?.full_name || 'Talent'}
          </h2>
          <p className="text-sm text-slate-600">
            Manage your professional visibility and respond to incoming offers.
          </p>
        </div>
        <Link
          href="/employee/profile"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700"
        >
          <span>Edit Profile</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Profile Completeness</CardDescription>
            <CardTitle className="text-2xl">{completeness}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Availability Status</CardDescription>
            <CardTitle className="text-xl">
              {employee ? formatAvailability(employee.availability_status) : '—'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>
                {employee?.is_verified ? 'Admin Verified' : 'Awaiting Verification'}
              </span>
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
              <span>Awaiting your response</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Accepted / Active</CardDescription>
            <CardTitle className="text-2xl">{acceptedCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              <span>Confirmed engagements</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Hiring Requests</CardTitle>
            <CardDescription>
              Latest offers sent to you by employers on PayPilot.
            </CardDescription>
          </div>
          <Link
            href="/employee/offers"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all offers
          </Link>
        </CardHeader>
        <CardContent>
          {typedRequests.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-10 text-center">
              <FileText className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-medium text-slate-700">
                No hiring requests yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Complete your skills and upload a resume to rank higher in employer searches.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {typedRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <p className="font-medium text-slate-900">{req.job_title}</p>
                    <p className="text-xs text-slate-500">
                      {req.employer_profiles?.company_name ?? 'Employer'} &bull;{' '}
                      {formatDate(req.created_at)}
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
