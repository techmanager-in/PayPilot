import Link from 'next/link';
import { Bell, FilePlus2 } from 'lucide-react';
import { RequirementForm } from '@/components/employer/requirement-form';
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
  formatContractType,
  formatCurrency,
  formatDate,
} from '@/lib/utils/format';
import type { JobRequirementDTO } from '@/types/domain.types';

export default async function EmployerRequirementsPage() {
  const { user } = await requireRole(['employer']);
  const supabase = await createClient();

  const { data: requirements } = await supabase
    .from('job_requirements')
    .select('*')
    .eq('employer_id', user.id)
    .order('created_at', { ascending: false });

  const rows = (requirements ?? []) as JobRequirementDTO[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            My Requirements
          </h2>
          <p className="text-sm text-slate-600">
            Generate hiring requirements and track candidate matches from People
            Pilot.
          </p>
        </div>
        <Link
          href="/employer/notifications"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Bell className="h-4 w-4 text-[#1D6CE0]" />
          <span>View Match Notifications</span>
        </Link>
      </div>

      <RequirementForm />

      <Card>
        <CardHeader>
          <CardTitle>Posted Requirements ({rows.length})</CardTitle>
          <CardDescription>
            Status updates automatically when matching candidates are identified.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-12 text-center">
              <FilePlus2 className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-medium text-slate-700">
                No requirements posted yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Use the form above to generate your first hiring requirement.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {rows.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-slate-900">
                          {req.job_title}
                        </h3>
                        <Badge
                          variant={
                            req.status === 'matched'
                              ? 'success'
                              : req.status === 'closed'
                                ? 'secondary'
                                : 'warning'
                          }
                          className="uppercase"
                        >
                          {req.status === 'matched' ? 'Match Found' : req.status}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {req.industry || 'General'} &bull;{' '}
                        {formatContractType(req.contract_type)} &bull;{' '}
                        {req.experience_min}
                        {req.experience_max !== null
                          ? `–${req.experience_max}`
                          : '+'}{' '}
                        yrs exp &bull;{' '}
                        {req.salary_max !== null
                          ? `Up to ${formatCurrency(req.salary_max, req.currency)}`
                          : 'Budget flexible'}{' '}
                        &bull; Posted {formatDate(req.created_at)}
                      </p>
                    </div>

                    <Badge variant="outline">
                      {req.matched_count} matched candidate
                      {req.matched_count === 1 ? '' : 's'}
                    </Badge>
                  </div>

                  {req.skills_required.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {req.skills_required.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {req.status === 'matched' && (
                    <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                      Match Found! Yes, there is a match for your requirement
                      &mdash; People Pilot will connect you soon.
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
