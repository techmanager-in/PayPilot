import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';

export const metadata: Metadata = {
  title: 'For Employers | People Pilot',
  description:
    'Partner with People Pilot to source, screen, and hire vetted professionals across Optical & Eyewear, Retail, Manufacturing, and Corporate roles.',
};

const WHY_PARTNER = [
  'Recruitment aligned with your business requirements',
  'Access to specialised and relevant candidates',
  'Initial candidate screening and evaluation',
  'Support across different experience levels',
  'Interview coordination and follow-up',
  'Recruitment support across multiple locations',
];

const HOW_IT_WORKS = [
  'Share your hiring requirement.',
  'Our team understands the role and candidate profile.',
  'We source and screen relevant candidates.',
  'Shortlisted profiles are shared with your organisation.',
  'Interviews, selection, and offer coordination follow.',
];

const ENQUIRY_FIELDS = [
  'Company Name & Contact Person',
  'Business Email & Mobile Number',
  'Industry & Job Title / Position',
  'Job Location & Number of Vacancies',
  'Experience Required & Salary Budget',
  'Additional Role Requirements',
];

export default function ForEmployersPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            For Employers
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Your Hiring Challenges. Our Talent Solutions.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            Finding the right talent can be time-consuming. People Pilot helps
            businesses simplify recruitment by identifying, screening, and
            connecting relevant professionals—whether you need one specialist or
            an entire team.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/register?role=employer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2259] hover:bg-blue-50"
            >
              <span>Submit Hiring Requirement</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <span>Employer Login</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0A2259]">
                Why Partner With Us?
              </h2>
              <ul className="mt-5 space-y-3">
                {WHY_PARTNER.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-medium text-[#0A2259]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>

            <RevealBlock delay={0.06} className="lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0A2259]">
                How It Works
              </h2>
              <ol className="mt-5 space-y-3">
                {HOW_IT_WORKS.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A2259] font-mono text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </RevealBlock>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <Tilt3DCard className="p-8 sm:p-10">
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0095EB]">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Employer Portal</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold text-[#0A2259]">
                    Ready to Submit Your Hiring Requirement?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Create your Employer account in seconds to post structured
                    job requirements, receive instant candidate match alerts,
                    and coordinate directly with our recruitment team.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/register?role=employer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0A2259] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143782]"
                    >
                      <span>Create Employer Account</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A2259] hover:bg-slate-50"
                    >
                      <span>Send General Enquiry</span>
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A2259]">
                    <ClipboardCheck
                      className="h-4 w-4 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <span>What You Can Specify</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600">
                    {ENQUIRY_FIELDS.map((field) => (
                      <li key={field} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#0095EB]"
                        />
                        <span>{field}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Tilt3DCard>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
