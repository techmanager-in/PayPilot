import Link from 'next/link';
import { FilePlus2, Search } from 'lucide-react';
import { RequirementMatchActions } from '@/components/admin/requirement-match-actions';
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
import type { JobRequirementWithEmployerDTO } from '@/types/domain.types';

export default async function AdminRequirementsPage() {
  await requireRole(['admin']);
  const supabase = await createClient();

  const { data: requirements } = await supabase
    .from('job_requirements')
    .select(
      '*, employer_profiles(id, company_name, contact_name, industry, location, is_verified)'
    )
    .order('created_at', { ascending: false });

  const rows =
    (requirements ?? []) as unknown as JobRequirementWithEmployerDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Employer Requirements
        </h2>
        <p className="text-sm text-slate-600">
          Review talent requirements posted by business owners, filter matching
          candidates, and send match notifications.
        </p>
      </div>

      {rows.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <FilePlus2 className="h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-base font-semibold text-slate-900">
              No employer requirements yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              When business owners submit hiring requirements, they will appear
              here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5">
          {rows.map((req) => {
            const filterParams = new URLSearchParams();
            if (req.industry) filterParams.set('industry', req.industry);
            if (req.experience_min > 0)
              filterParams.set('minExp', String(req.experience_min));
            if (req.experience_max !== null)
              filterParams.set('maxExp', String(req.experience_max));
            if (req.age_min !== null)
              filterParams.set('minAge', String(req.age_min));
            if (req.age_max !== null)
              filterParams.set('maxAge', String(req.age_max));
            if (req.salary_max !== null)
              filterParams.set('maxSalary', String(req.salary_max));

            return (
              <Card key={req.id}>
                <CardHeader className="flex flex-wrap flex-row items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle>{req.job_title}</CardTitle>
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
                        {req.status}
                      </Badge>
                      <Badge variant="outline">
                        {req.matched_count} matched
                      </Badge>
                    </div>
                    <CardDescription className="mt-1">
                      {req.employer_profiles?.company_name ?? 'Employer'} (
                      {req.employer_profiles?.contact_name ?? 'Owner'}) &bull;{' '}
                      {req.industry || 'Any Industry'} &bull;{' '}
                      {formatContractType(req.contract_type)} &bull; Posted{' '}
                      {formatDate(req.created_at)}
                    </CardDescription>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/admin/employees?${filterParams.toString()}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Search className="h-3.5 w-3.5" />
                      <span>Filter Candidates</span>
                    </Link>
                    <RequirementMatchActions
                      requirementId={req.id}
                      jobTitle={req.job_title}
                      currentStatus={req.status}
                    />
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 text-sm">
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                    <span>
                      <strong>Experience:</strong> {req.experience_min}
                      {req.experience_max !== null
                        ? `–${req.experience_max}`
                        : '+'}{' '}
                      yrs
                    </span>
                    <span>
                      <strong>Age:</strong>{' '}
                      {req.age_min !== null || req.age_max !== null
                        ? `${req.age_min ?? 'Any'}–${req.age_max ?? 'Any'}`
                        : 'Any'}
                    </span>
                    <span>
                      <strong>Budget:</strong>{' '}
                      {req.salary_max !== null
                        ? `Up to ${formatCurrency(req.salary_max, req.currency)}`
                        : 'Flexible'}
                    </span>
                    <span>
                      <strong>Location:</strong> {req.location || 'Flexible'}
                    </span>
                  </div>

                  {req.skills_required.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {req.skills_required.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {req.description && (
                    <p className="whitespace-pre-line text-slate-700">
                      {req.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
