import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Briefcase,
  ExternalLink,
  FileText,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { HireRequestModal } from '@/components/employer/hire-request-modal';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { requireRole } from '@/lib/auth/guards';
import { getStorageBuckets } from '@/env';
import { createClient } from '@/lib/supabase/server';
import { formatAvailability, formatCurrency } from '@/lib/utils/format';

export default async function EmployerTalentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(['employer']);
  const { id } = await params;
  const supabase = await createClient();

  const { data: employee, error } = await supabase
    .from('employee_profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error || !employee) {
    notFound();
  }

  let signedResumeUrl: string | null = null;
  if (employee.resume_path) {
    const { resumes } = getStorageBuckets();
    const { data: signed } = await supabase.storage
      .from(resumes)
      .createSignedUrl(employee.resume_path, 300);
    signedResumeUrl = signed?.signedUrl ?? null;
  }

  const canHire =
    employee.availability_status === 'available' ||
    employee.availability_status === 'open_to_offers';

  return (
    <div className="space-y-6">
      <Link
        href="/employer/talent"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Talent Directory</span>
      </Link>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-2xl">
                  {employee.full_name || 'Unnamed Professional'}
                </CardTitle>
                {employee.is_verified && (
                  <Badge variant="success">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </Badge>
                )}
                <Badge variant="outline">
                  {formatAvailability(employee.availability_status)}
                </Badge>
              </div>
              <CardDescription className="mt-1.5 text-base text-slate-700">
                {employee.headline || 'Open to new opportunities'}
              </CardDescription>
            </div>

            <HireRequestModal
              employeeId={employee.id}
              employeeName={employee.full_name || 'this candidate'}
              defaultCurrency={employee.currency}
              disabled={!canHire}
            />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">
                Experience
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <Briefcase className="h-4 w-4 text-slate-400" />
                {employee.experience_years} years
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">
                Expected Compensation
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {employee.expected_salary !== null
                  ? formatCurrency(employee.expected_salary, employee.currency)
                  : 'Negotiable'}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">
                Location
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <MapPin className="h-4 w-4 text-slate-400" />
                {employee.location || 'Remote / Unspecified'}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">About</h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {employee.bio || 'No biography provided yet.'}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Skills</h3>
            {employee.skills.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">No skills listed.</p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {employee.skills.map((skill) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-sm font-semibold text-slate-900">Resume</h3>
            {signedResumeUrl ? (
              <a
                href={signedResumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
              >
                <FileText className="h-4 w-4" />
                <span>Download Candidate Resume (Signed URL)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <p className="mt-1.5 text-sm text-slate-500">
                Candidate has not uploaded a resume.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
