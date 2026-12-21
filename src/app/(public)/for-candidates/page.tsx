import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  FileUp,
  Glasses,
  HeartPulse,
  ShoppingBag,
} from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';

export const metadata: Metadata = {
  title: 'For Candidates | People Pilot',
  description:
    'Your next career opportunity starts here—upload your CV securely and explore opportunities with leading employers.',
};

const WHY_REGISTER = [
  'Access to relevant job opportunities across industries',
  'Professional guidance and confidential CV handling',
  'Support with interview coordination & career growth',
];

const CAREER_CATEGORIES = [
  {
    label: 'Optical & Eyewear',
    href: '/industries/optical-eyewear',
    icon: Glasses,
  },
  {
    label: 'Retail & FMCG',
    href: '/industries/retail-fmcg',
    icon: ShoppingBag,
  },
  {
    label: 'Healthcare',
    href: '/industries/healthcare',
    icon: HeartPulse,
  },
  {
    label: 'Manufacturing',
    href: '/industries/manufacturing',
    icon: Factory,
  },
  {
    label: 'Corporate',
    href: '/industries/corporate-professional',
    icon: Building2,
  },
];

export default function ForCandidatesPage() {
  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                For Candidates
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                Your Next Career Opportunity{' '}
                <span className="text-[#0095EB]">Starts Here.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Discover exciting career opportunities with leading companies
                and let our specialists match your skills with the right role.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/register?role=employee"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-6 py-3 text-sm font-bold text-white hover:bg-[#10347A]"
                >
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Your CV</span>
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-slate-50"
                >
                  <span>Candidate Login</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src="/images/hero-team.png"
                  alt="Candidate career growth with People Pilot"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Register + Upload CV Card */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <RevealBlock>
              <Tilt3DCard className="bg-[#F8FBFF] p-7 sm:p-8">
                <h2 className="text-xl font-extrabold text-[#08255A]">
                  Why Register with People Pilot?
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {WHY_REGISTER.map((item) => (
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
                <p className="mt-5 text-xs text-slate-500">
                  Protected under our{' '}
                  <Link
                    href="/privacy"
                    className="font-semibold text-[#0095EB] hover:underline"
                  >
                    Privacy &amp; Candidate Consent policy
                  </Link>
                  .
                </p>
              </Tilt3DCard>
            </RevealBlock>

            <RevealBlock delay={0.05}>
              <Tilt3DCard className="border-blue-100 bg-gradient-to-br from-[#EDF4FF] to-white p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#08255A]">
                      Submit Your CV
                    </h2>
                    <p className="mt-2 max-w-sm text-sm text-slate-600">
                      Take the next step in your career by registering your
                      experience and uploading your resume.
                    </p>
                    <Link
                      href="/register?role=employee"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#10347A]"
                    >
                      <span>Upload CV</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0095EB] shadow-sm ring-1 ring-blue-100 sm:flex">
                    <FileUp className="h-9 w-9" aria-hidden="true" />
                  </div>
                </div>
              </Tilt3DCard>
            </RevealBlock>
          </div>

          {/* Our Career Categories */}
          <div className="mt-12">
            <h2 className="text-center text-2xl font-extrabold text-[#08255A]">
              Our Career Categories
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {CAREER_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0095EB] hover:bg-blue-50/40"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-bold text-[#08255A]">
                      {cat.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Dark Navy CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#08255A] p-8 text-white shadow-xl">
            <div>
              <h3 className="text-2xl font-bold">
                Your Career. Our Priority.
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Let&apos;s find the right opportunity for your skills and
                ambitions.
              </p>
            </div>
            <Link
              href="/register?role=employee"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-blue-50"
            >
              <span>Register &amp; Upload CV</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
