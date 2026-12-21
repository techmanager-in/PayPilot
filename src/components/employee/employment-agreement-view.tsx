'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  FileCheck2,
  FileSignature,
  MailCheck,
  ShieldCheck,
} from 'lucide-react';
import { submitEmploymentAgreementAction } from '@/actions/agreement.actions';
import { BrandLogo } from '@/components/ui/brand-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SignaturePad from '@/components/ui/signature-pad';
import { toast } from '@/components/ui/toaster';
import type { EmploymentAgreementDTO } from '@/types/domain.types';

export const PENDING_AGREEMENT_STORAGE_KEY = 'pp_pending_employment_agreement';

const AGREEMENT_CLAUSES: { num: number; title: string; body: string }[] = [
  {
    num: 1,
    title: 'Appointment and Role',
    body: "The Company appoints the Employee as [designation], and the Employee accepts. The place of work is [place of work]. The Employee's joining date is [joining date]. The Company may reasonably change the place of work or duties to suit business needs.",
  },
  {
    num: 2,
    title: 'Probation Period',
    body: 'The first 3 (three) months from the joining date are a probation period. The Company may confirm the Employee in writing at the end of probation. During probation the Company may review performance, and either party may end employment as per Clause 4.',
  },
  {
    num: 3,
    title: 'Compensation',
    body: 'The Employee will be paid a gross salary of Rs. [amount] per month, [payable on or before the [day] of the following month], less applicable deductions and taxes. Any other benefits are: [benefits, if any].',
  },
  {
    num: 4,
    title: 'Notice Period',
    body: 'After joining, the Employee must give the Company 2 (two) months\u2019 written notice before leaving the job. The Company may, at its option, waive the notice period or pay salary in lieu of the unserved notice. If the Employee leaves without serving the full notice, the Company may recover salary for the unserved period from dues payable to the Employee.',
  },
  {
    num: 5,
    title: 'Minimum Service',
    body: 'The Employee agrees to work with the Company for a minimum of 11 (eleven) months from the joining date. If the Employee leaves before completing this period, other than for reasons attributable to the Company, the Company may recover [amount/costs, if any] from dues payable to the Employee, in addition to its rights under Clause 4.',
  },
  {
    num: 6,
    title: 'Working Hours and Leave',
    body: 'Working hours are [hours] per day, [number] days a week, with [weekly off day] as the weekly off. The Employee is entitled to leave and public holidays as per Company policy and applicable law: [number] days of paid leave per year.',
  },
  {
    num: 7,
    title: 'Duties and Conduct',
    body: "The Employee will perform duties honestly, diligently and in the Company's interest, follow lawful instructions and Company policies, and behave professionally with colleagues, clients and the public. The Employee will not engage in any other paid work during employment without the Company's written consent.",
  },
  {
    num: 8,
    title: 'Confidentiality',
    body: "The Employee will keep confidential all information about the Company, its clients, candidates, pricing, and business methods, during and after employment, and will not use or share it except for the Company's work. On leaving, the Employee will return all Company and client property, documents and data.",
  },
  {
    num: 9,
    title: 'Client Non-Solicitation and Restriction',
    body: "For 1 (one) year after the Employee's last working day, (a) the Employee will not join, work for, or accept employment or engagement with any client of the Company to whom the Employee was deployed or introduced, or with whom the Employee dealt during the Employee's employment; and (b) the Company's clients may not hire or retain the Employee before this 1-year period ends. The Employee will not induce any client or employee of the Company to end or reduce their relationship with the Company. The Employee agrees that these restrictions are reasonable and protect the Company's legitimate business interests.",
  },
  {
    num: 10,
    title: 'Termination for Cause',
    body: 'The Company may terminate employment immediately, without notice or pay in lieu, for serious misconduct, including dishonesty, fraud, theft, breach of confidentiality, harassment, violence, repeated absence without leave, wilful disobedience, or a material breach of this Agreement.',
  },
  {
    num: 11,
    title: 'Full and Final Settlement',
    body: 'On exit, the Company will pay all dues, subject to deductions permitted by law and recoveries under this Agreement, after the Employee completes handover and returns Company property.',
  },
  {
    num: 12,
    title: 'Governing Law and Jurisdiction',
    body: 'This Agreement is governed by the laws of India. The courts at [city], India have exclusive jurisdiction over any dispute arising from it.',
  },
  {
    num: 13,
    title: 'General',
    body: 'This Agreement is the entire understanding between the parties and may be changed only in writing signed by both. If any clause is held invalid, the rest remains in force. Each party has read and understood this Agreement and signs it voluntarily.',
  },
];

export interface EmploymentAgreementViewProps {
  isAuthenticated: boolean;
  initialEmail?: string;
  initialName?: string;
  initialPlace?: string;
  existingAgreement?: EmploymentAgreementDTO | null;
}

export function EmploymentAgreementView({
  isAuthenticated,
  initialEmail = '',
  initialName = '',
  initialPlace = '',
  existingAgreement = null,
}: EmploymentAgreementViewProps) {
  const router = useRouter();
  const [employeeName, setEmployeeName] = React.useState(
    existingAgreement?.employee_name ?? initialName
  );
  const [fatherName, setFatherName] = React.useState(
    existingAgreement?.father_name ?? ''
  );
  const [employeeAddress, setEmployeeAddress] = React.useState(
    existingAgreement?.employee_address ?? ''
  );
  const [signaturePlace, setSignaturePlace] = React.useState(
    existingAgreement?.signature_place ?? initialPlace
  );
  const [signatureSvg, setSignatureSvg] = React.useState<string | null>(
    existingAgreement?.signature_svg ?? null
  );
  const [acceptedTerms, setAcceptedTerms] = React.useState(
    Boolean(existingAgreement?.accepted_terms)
  );
  const [error, setError] = React.useState<string | null>(null);
  const [pendingSavedLocally, setPendingSavedLocally] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const todayFormatted = React.useMemo(() => {
    const refDate = existingAgreement
      ? new Date(existingAgreement.signed_at)
      : new Date();
    return refDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }, [existingAgreement]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!employeeName.trim() || employeeName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!fatherName.trim() || fatherName.trim().length < 2) {
      setError("Please enter your father's / guardian's name.");
      return;
    }
    if (!employeeAddress.trim() || employeeAddress.trim().length < 5) {
      setError('Please enter your full residential address.');
      return;
    }
    if (!signaturePlace.trim() || signaturePlace.trim().length < 2) {
      setError('Please enter your current city / place.');
      return;
    }
    if (!acceptedTerms) {
      setError(
        'Please tick the confirmation box to accept the Employment Agreement terms.'
      );
      return;
    }
    if (!signatureSvg) {
      setError('Please draw your e-signature on the pad at the bottom.');
      return;
    }

    if (!isAuthenticated) {
      try {
        localStorage.setItem(
          PENDING_AGREEMENT_STORAGE_KEY,
          JSON.stringify({
            email: initialEmail.trim().toLowerCase(),
            employee_name: employeeName.trim(),
            father_name: fatherName.trim(),
            employee_address: employeeAddress.trim(),
            signature_place: signaturePlace.trim(),
            signature_svg: signatureSvg,
            accepted_terms: true,
          })
        );
      } catch {
        // Ignore storage errors; user can re-sign after email login.
      }
      setPendingSavedLocally(true);
      toast.success(
        'E-signature captured! Confirm your email and sign in to link it to your profile.'
      );
      return;
    }

    startTransition(async () => {
      const result = await submitEmploymentAgreementAction({
        employee_name: employeeName.trim(),
        father_name: fatherName.trim(),
        employee_address: employeeAddress.trim(),
        signature_place: signaturePlace.trim(),
        signature_svg: signatureSvg,
        accepted_terms: true,
      });

      if (!result.success) {
        setError(result.error);
        toast.error(result.error);
        return;
      }

      try {
        localStorage.removeItem(PENDING_AGREEMENT_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }

      toast.success('Employment Agreement accepted and e-signed successfully.');
      router.push('/employee/dashboard');
      router.refresh();
    });
  };

  if (pendingSavedLocally) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <MailCheck className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-[#08255A]">
          E-Signature Recorded
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold text-[#08255A]">{employeeName}</span>.
          Your Employment Agreement acceptance and e-signature have been saved
          for your session. Please confirm the verification email sent to{' '}
          <span className="font-semibold text-[#08255A]">
            {initialEmail || 'your inbox'}
          </span>{' '}
          and sign in—your e-signature will automatically be linked to your
          People Pilot profile.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl bg-[#08255A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#10347A]"
          >
            Go to Member Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Document Letterhead */}
        <div className="border-b border-slate-200 bg-gradient-to-r from-[#F4F8FF] via-white to-[#F4F8FF] px-6 py-6 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BrandLogo size="sm" />
            {existingAgreement ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Signed on {todayFormatted}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#08255A]">
                <FileSignature className="h-3.5 w-3.5 text-[#0095EB]" aria-hidden="true" />
                E-Signature Required
              </span>
            )}
          </div>
          <h1 className="mt-5 text-center text-2xl font-extrabold tracking-wide text-[#08255A] sm:text-3xl">
            EMPLOYMENT AGREEMENT
          </h1>
        </div>

        {/* Full Agreement Clauses */}
        <div className="space-y-6 px-6 py-8 text-sm leading-relaxed text-slate-700 sm:px-10 sm:text-[15px]">
          <div className="rounded-2xl border border-blue-100 bg-[#F8FBFF] p-5 text-slate-700">
            <p>
              This Employment Agreement (the &ldquo;Agreement&rdquo;) is made on{' '}
              <span className="font-semibold text-[#08255A]">{todayFormatted}</span>{' '}
              at{' '}
              <span className="font-semibold text-[#08255A]">
                {signaturePlace.trim() || '[place]'}
              </span>{' '}
              between:
            </p>
            <p className="mt-2">
              <span className="font-semibold text-[#08255A]">PeoplePilot</span>,{' '}
              [registered address of company] (the &ldquo;Company&rdquo;); and
            </p>
            <p className="mt-1">
              <span className="font-semibold text-[#08255A]">
                {employeeName.trim() || '[Employee name]'}
              </span>
              , son/daughter of{' '}
              <span className="font-semibold text-[#08255A]">
                {fatherName.trim() || "[father's name]"}
              </span>
              , residing at{' '}
              <span className="font-semibold text-[#08255A]">
                {employeeAddress.trim() || '[employee address]'}
              </span>{' '}
              (the &ldquo;Employee&rdquo;).
            </p>
          </div>

          <div className="space-y-4">
            {AGREEMENT_CLAUSES.map((clause) => (
              <div
                key={clause.num}
                className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
              >
                <p>
                  <span className="font-bold text-[#08255A]">
                    {clause.num}. {clause.title}.
                  </span>{' '}
                  {clause.body}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-6">
            <p className="font-medium text-slate-800">
              Signed by the parties on the date written above.
            </p>

            {/* Bottom E-Signature Section */}
            {existingAgreement ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#08255A]">
                    For the Company: PeoplePilot
                  </p>
                  <div className="mt-4 space-y-1.5 text-sm text-slate-600">
                    <p>
                      <span className="font-medium text-slate-800">Signature:</span>{' '}
                      Authorised Digital Record
                    </p>
                    <p>
                      <span className="font-medium text-slate-800">Name:</span>{' '}
                      PeoplePilot Authorised Signatory
                    </p>
                    <p>
                      <span className="font-medium text-slate-800">Date:</span>{' '}
                      {todayFormatted}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#08255A]">
                      Employee (E-Signed)
                    </p>
                    <FileCheck2
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3 flex h-28 items-center justify-center rounded-xl border border-slate-200 bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`data:image/svg+xml;utf8,${encodeURIComponent(existingAgreement.signature_svg)}`}
                      alt={`E-signature of ${existingAgreement.employee_name}`}
                      className="max-h-24 w-auto object-contain"
                    />
                  </div>
                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">Name:</span>{' '}
                      {existingAgreement.employee_name}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">
                        Father&apos;s Name:
                      </span>{' '}
                      {existingAgreement.father_name}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Address:</span>{' '}
                      {existingAgreement.employee_address}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Date:</span>{' '}
                      {todayFormatted} &bull;{' '}
                      <span className="font-semibold text-slate-800">Place:</span>{' '}
                      {existingAgreement.signature_place}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
                  >
                    {error}
                  </div>
                )}

                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left: Company Signatory & Employee Details */}
                  <div className="space-y-4 lg:col-span-6">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#08255A]">
                        For the Company: PeoplePilot
                      </p>
                      <p className="mt-1.5 text-xs text-slate-600">
                        Digital acceptance will be logged against your People
                        Pilot employee record upon your e-signature.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="agreement_employee_name"
                        className="block text-sm font-semibold text-[#08255A]"
                      >
                        Employee Full Name <span aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="agreement_employee_name"
                        required
                        placeholder="Your legal full name"
                        value={employeeName}
                        onChange={(e) => setEmployeeName(e.target.value)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="agreement_father_name"
                        className="block text-sm font-semibold text-[#08255A]"
                      >
                        Father&apos;s / Guardian&apos;s Name{' '}
                        <span aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="agreement_father_name"
                        required
                        placeholder="Son/daughter of"
                        value={fatherName}
                        onChange={(e) => setFatherName(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="agreement_place"
                          className="block text-sm font-semibold text-[#08255A]"
                        >
                          Place / City <span aria-hidden="true">*</span>
                        </label>
                        <Input
                          id="agreement_place"
                          required
                          placeholder="e.g. New Delhi"
                          value={signaturePlace}
                          onChange={(e) => setSignaturePlace(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <span className="block text-sm font-semibold text-[#08255A]">
                          Date
                        </span>
                        <Input value={todayFormatted} readOnly disabled />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="agreement_address"
                        className="block text-sm font-semibold text-[#08255A]"
                      >
                        Residential Address <span aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="agreement_address"
                        required
                        placeholder="Full current residential address"
                        value={employeeAddress}
                        onChange={(e) => setEmployeeAddress(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Right: Kokonut UI SignaturePad */}
                  <div className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-[#F8FBFF] p-5 lg:col-span-6">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                        Employee E-Signature
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Use your mouse, trackpad, touch screen, or stylus to
                        sign cleanly in the box below.
                      </p>

                      <div className="mt-4 flex justify-center">
                        <SignaturePad
                          label="Employee Employment Agreement Signature"
                          onChange={setSignatureSvg}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-[#0095EB]"
                        aria-hidden="true"
                      />
                      <span>
                        Signing as{' '}
                        <strong className="text-[#08255A]">
                          {employeeName.trim() || 'Employee'}
                        </strong>{' '}
                        on {todayFormatted}
                      </span>
                    </div>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#08255A] focus:ring-[#0095EB]"
                  />
                  <span>
                    I have read and understood all clauses (1 to 13) of the{' '}
                    <strong className="text-[#08255A]">
                      PeoplePilot Employment Agreement
                    </strong>
                    , accept its terms and conditions, and affix my e-signature
                    voluntarily.
                  </span>
                </label>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <Button
                    type="submit"
                    isLoading={isPending}
                    className="bg-[#08255A] px-7 py-3 text-sm font-bold text-white hover:bg-[#10347A]"
                  >
                    Accept &amp; Submit E-Signature
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
