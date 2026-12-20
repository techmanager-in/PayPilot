import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileUp, ShieldCheck } from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';

export const metadata: Metadata = {
  title: 'For Candidates | People Pilot',
  description:
    'Register with People Pilot, upload your CV securely, and explore career opportunities across Optical & Eyewear, Retail, Manufacturing, and Corporate roles.',
};

const WHY_REGISTER = [
  'Access to relevant job opportunities',
  'Opportunities across multiple industries',
  'Professional guidance during recruitment',
  'Support with interview coordination',
  'Confidential handling of candidate profiles',
  'Opportunities across different cities and experience levels',
];

const CANDIDATE_STEPS = [
  'Register your professional details.',
  'Upload your latest resume / CV.',
  'Our recruitment team reviews your profile.',
  'Relevant opportunities are shared when available.',
  'Get support through the interview and selection process.',
];

export default function ForCandidatesPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            For Candidates
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Your Talent. Your Ambition. Your Next Opportunity.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            A great career begins with the right opportunity. At People Pilot,
            we connect professionals with organisations looking for their
            skills, experience, and potential—whether you are starting out or
            stepping into leadership.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/register?role=employee"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2259] hover:bg-blue-50"
            >
              <FileUp className="h-4 w-4" aria-hidden="true" />
              <span>Submit Your CV &amp; Register</span>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <span>Candidate Login</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0A2259]">
                Why Register With People Pilot?
              </h2>
              <ul className="mt-5 space-y-3">
                {WHY_REGISTER.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-medium text-[#0A2259]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>

            <RevealBlock delay={0.06} className="lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0A2259]">
                How It Works
              </h2>
              <ol className="mt-5 space-y-3">
                {CANDIDATE_STEPS.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0095EB] font-mono text-xs font-bold text-white">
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
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Confidential Resume Handling</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold text-[#0A2259]">
                    Ready to Take the Next Step?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Your CV and contact details are stored securely in private
                    storage and never published publicly.{' '}
                    <Link
                      href="/privacy"
                      className="font-semibold text-[#0095EB] hover:underline"
                    >
                      Read our privacy &amp; consent notice
                    </Link>
                    .
                  </p>
                </div>

                <Link
                  href="/register?role=employee"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0A2259] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#143782]"
                >
                  <span>Submit My Profile</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Tilt3DCard>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
