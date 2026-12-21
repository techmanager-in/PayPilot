import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Search,
  UserCheck,
  Users,
} from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';

export const metadata: Metadata = {
  title: 'For Employers | People Pilot',
  description:
    'Build your team with the right talent—structured sourcing, screening, and hiring across industries.',
};

const WHY_PARTNER = [
  'Industry-focused recruitment expertise',
  'Faster, structured screening & shortlisting',
  'Long-term talent & team partnerships',
];

const OUR_SOLUTIONS = [
  'Permanent & Specialist Hiring',
  'Executive Search & Leadership',
  'Bulk & Multi-Location Recruitment',
];

const EMPLOYER_STEPS = [
  { icon: ClipboardList, label: 'Share Your Requirements' },
  { icon: Search, label: 'We Source & Screen' },
  { icon: Users, label: 'You Interview' },
  { icon: UserCheck, label: 'You Hire' },
];

export default function ForEmployersPage() {
  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                For Employers
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                Build Your Team With the{' '}
                <span className="text-[#0095EB]">Right Talent.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Let us handle the recruitment, so you can focus on growing your
                business.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/register?role=employer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-6 py-3 text-sm font-bold text-white hover:bg-[#10347A]"
                >
                  <span>Submit Hiring Requirement</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-slate-50"
                >
                  <span>Employer Login</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src="/images/employer-handshake.png"
                  alt="Partner with People Pilot to hire talent"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Partner + Solutions */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <RevealBlock>
              <Tilt3DCard className="bg-[#F8FBFF] p-7 sm:p-8">
                <h2 className="text-xl font-extrabold text-[#08255A]">
                  Why Partner with People Pilot?
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {WHY_PARTNER.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#0095EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            </RevealBlock>

            <RevealBlock delay={0.05}>
              <Tilt3DCard className="bg-[#F8FBFF] p-7 sm:p-8">
                <h2 className="text-xl font-extrabold text-[#08255A]">
                  Our Recruitment Solutions
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {OUR_SOLUTIONS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#0095EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            </RevealBlock>
          </div>

          {/* 4-Step Hiring Process */}
          <div className="mt-12">
            <h2 className="text-center text-2xl font-extrabold text-[#08255A]">
              Our Hiring Process
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EMPLOYER_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xs"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0095EB]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-mono text-[11px] font-semibold text-slate-400">
                      STEP 0{idx + 1}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-[#08255A]">
                      {step.label}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dark Navy CTA Banner */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#08255A] p-8 text-white shadow-xl">
            <div>
              <h3 className="text-2xl font-bold">
                Tell us about your hiring needs
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Our team will get back to you with relevant candidate shortlists.
              </p>
            </div>
            <Link
              href="/register?role=employer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-blue-50"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
