import Link from 'next/link';
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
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
  formatAvailability,
  formatContractType,
  formatCurrency,
  formatDate,
  formatHiringStatus,
  getHiringStatusBadgeVariant,
} from '@/lib/utils/format';
import type {
  EmployeeProfileDTO,
  HiringRequestWithPartiesDTO,
  JobRequirementDTO,
  NotificationDTO,
} from '@/types/domain.types';

function calculateProfileCompleteness(emp: EmployeeProfileDTO): number {
  const checks = [
    emp.full_name.trim().length > 1,
    Boolean(emp.phone && emp.phone.trim().length > 0),
    emp.age !== null,
    Boolean(emp.industry && emp.industry.trim().length > 0),
    Boolean(emp.past_experience && emp.past_experience.trim().length > 0),
    emp.skills.length > 0,
    emp.expected_salary !== null,
    Boolean(emp.resume_path),
  ];
  const passed = checks.filter(Boolean).length;
  return Math.round((passed / checks.length) * 100);
}

export default async function EmployeeDashboardPage() {
  const { user } = await requireRole(['employee']);
  const supabase = await createClient();

  const [
    { data: employee },
    { data: requests },
    { data: notifications },
    { data: openRequirements },
  ] = await Promise.all([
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
    supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(4),
    supabase
      .from('job_requirements')
      .select('*')
      .in('status', ['open', 'matched'])
      .order('created_at', { ascending: false })
      .limit(4),
  ]);

  const typedRequests =
    (requests ?? []) as unknown as HiringRequestWithPartiesDTO[];
  const typedNotifications = (notifications ?? []) as NotificationDTO[];
  const typedRequirements = (openRequirements ?? []) as JobRequirementDTO[];

  const pendingCount = typedRequests.filter((r) => r.status === 'pending').length;
  const acceptedCount = typedRequests.filter(
    (r) => r.status === 'accepted' || r.status === 'completed'
  ).length;
  const completeness = employee ? calculateProfileCompleteness(employee) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-[#0F2B5B] to-[#1D6CE0] p-6 text-white shadow-sm">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Hi, {employee?.full_name || 'Candidate'}!
          </h2>
          <p className="mt-1 text-sm text-blue-100">
            Keep going, your journey matters. Keep your CV and experience
            up-to-date so our agency can match you faster.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/employee/profile"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0F2B5B] shadow-xs hover:bg-blue-50"
          >
            <span>View / Edit Profile</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/employee/messages"
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Messages</span>
          </Link>
        </div>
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
                className="h-full rounded-full bg-[#1D6CE0] transition-all"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {completeness === 100
                ? 'Your profile is complete!'
                : 'Add CV & experience to reach 100%'}
            </p>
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
                {employee?.is_verified
                  ? 'Verified by People Pilot'
                  : 'Awaiting Agency Verification'}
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
              <span>Confirmed placements</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Your Activity</CardTitle>
              <CardDescription>
                Messages and updates from the People Pilot team.
              </CardDescription>
            </div>
            <Link
              href="/employee/messages"
              className="text-sm font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
            >
              Open Inbox
            </Link>
          </CardHeader>
          <CardContent>
            {typedNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-8 text-center">
                <Bell className="h-7 w-7 text-slate-300" />
                <p className="mt-2 text-sm font-medium text-slate-700">
                  Your profile is active in our talent pool
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  We will notify you when an employer requirement matches your
                  skills.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {typedNotifications.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <span className="text-xs text-slate-500">
                        {formatDate(item.created_at)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{item.body}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recommended Opportunities</CardTitle>
              <CardDescription>
                Active hiring requirements posted by employers.
              </CardDescription>
            </div>
            <Badge variant="outline">
              {typedRequirements.length} Open Roles
            </Badge>
          </CardHeader>
          <CardContent>
            {typedRequirements.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-8 text-center">
                <BriefcaseBusiness className="h-7 w-7 text-slate-300" />
                <p className="mt-2 text-sm font-medium text-slate-700">
                  No open requirements posted yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Check back soon as new employers join People Pilot.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {typedRequirements.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {req.job_title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {req.industry || 'General'} &bull;{' '}
                        {formatContractType(req.contract_type)} &bull;{' '}
                        {req.location || 'Flexible'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-[#0F2B5B]">
                        {req.salary_max
                          ? `Up to ${formatCurrency(req.salary_max, req.currency)}`
                          : 'Competitive'}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {req.experience_min}+ yrs exp
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Hiring Offers</CardTitle>
            <CardDescription>
              Direct job offers sent to you on People Pilot.
            </CardDescription>
          </div>
          <Link
            href="/employee/offers"
            className="text-sm font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
          >
            View all offers
          </Link>
        </CardHeader>
        <CardContent>
          {typedRequests.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-10 text-center">
              <FileText className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-medium text-slate-700">
                No direct offers yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Complete your skills and upload a CV so employers and admins can
                shortlist you.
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
