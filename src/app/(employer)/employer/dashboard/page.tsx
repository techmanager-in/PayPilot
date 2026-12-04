import Link from 'next/link';
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  FilePlus2,
  MessageSquare,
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
import type {
  HiringRequestWithPartiesDTO,
  JobRequirementDTO,
  NotificationDTO,
} from '@/types/domain.types';

export default async function EmployerDashboardPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const [
    { data: employer },
    { data: requests },
    { data: requirements },
    { data: notifications },
  ] = await Promise.all([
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
    supabase
      .from('job_requirements')
      .select('*')
      .eq('employer_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(4),
  ]);

  const typedRequests =
    (requests ?? []) as unknown as HiringRequestWithPartiesDTO[];
  const typedRequirements = (requirements ?? []) as JobRequirementDTO[];
  const typedNotifications = (notifications ?? []) as NotificationDTO[];

  const pendingCount = typedRequests.filter((r) => r.status === 'pending').length;
  const activeHiresCount = typedRequests.filter(
    (r) => r.status === 'accepted'
  ).length;
  const matchedReqCount = typedRequirements.filter(
    (r) => r.status === 'matched'
  ).length;
  const unreadNotifications = typedNotifications.filter((n) => !n.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {employer?.company_name || 'Employer Overview'}
          </h2>
          <p className="text-sm text-slate-600">
            Post hiring requirements, review match notifications, and connect
            with vetted talent.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/employer/requirements"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F2B5B] px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-[#173b7a]"
          >
            <FilePlus2 className="h-4 w-4" />
            <span>Post a Requirement</span>
          </Link>
          <Link
            href="/employer/talent"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <span>Browse Talent</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Posted Requirements</CardDescription>
            <CardTitle className="text-2xl">{typedRequirements.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              <span>{matchedReqCount} with candidate matches</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Unread Notifications</CardDescription>
            <CardTitle className="text-2xl">{unreadNotifications}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-[#1D6CE0]">
              <Bell className="h-4 w-4" />
              <Link href="/employer/notifications" className="hover:underline">
                View match alerts
              </Link>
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
            <CardDescription>Active Hires</CardDescription>
            <CardTitle className="text-2xl">{activeHiresCount}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <BriefcaseBusiness className="h-4 w-4" />
              <span>{typedRequests.length} total sent offers</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Your Notifications</CardTitle>
              <CardDescription>
                Match alerts and messages from the People Pilot team.
              </CardDescription>
            </div>
            <Link
              href="/employer/notifications"
              className="text-sm font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
            >
              View all
            </Link>
          </CardHeader>
          <CardContent>
            {typedNotifications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-500">
                No notifications yet.{' '}
                <Link
                  href="/employer/requirements"
                  className="font-semibold text-[#1D6CE0] hover:underline"
                >
                  Post a requirement
                </Link>{' '}
                to receive candidate match alerts.
              </div>
            ) : (
              <div className="space-y-3">
                {typedNotifications.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-3.5 ${
                      item.type === 'match_found'
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <span className="text-xs text-slate-500">
                        {formatDate(item.created_at)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-700">{item.body}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Requirements</CardTitle>
              <CardDescription>
                Recent roles submitted to People Pilot.
              </CardDescription>
            </div>
            <Link
              href="/employer/messages"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Messages</span>
            </Link>
          </CardHeader>
          <CardContent>
            {typedRequirements.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-500">
                No requirements posted yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {typedRequirements.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="font-medium text-slate-900">
                        {req.job_title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {req.industry || 'Any Industry'} &bull;{' '}
                        {req.experience_min}+ yrs
                      </p>
                    </div>
                    <Badge
                      variant={
                        req.status === 'matched'
                          ? 'success'
                          : req.status === 'closed'
                            ? 'secondary'
                            : 'warning'
                      }
                    >
                      {req.status === 'matched'
                        ? `Match Found (${req.matched_count})`
                        : req.status}
                    </Badge>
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
            <CardTitle>Recent Hiring Activity</CardTitle>
            <CardDescription>
              Latest direct offers sent to candidates on the platform.
            </CardDescription>
          </div>
          <Link
            href="/employer/hires"
            className="text-sm font-semibold text-[#1D6CE0] hover:text-[#0F2B5B]"
          >
            Manage all
          </Link>
        </CardHeader>
        <CardContent>
          {typedRequests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
              No direct hiring requests sent yet. Visit{' '}
              <Link
                href="/employer/talent"
                className="font-semibold text-[#1D6CE0] hover:underline"
              >
                Discover Talent
              </Link>{' '}
              to send an offer.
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
