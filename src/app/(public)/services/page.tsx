import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Crown,
  Glasses,
  Layers,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import {
  InteractiveProcessTimeline,
  RevealBlock,
  Tilt3DCard,
} from '@/components/public/motion-primitives';
import {
  CORE_SERVICES,
  RECRUITMENT_PROCESS_STEPS,
  type CoreServiceItem,
} from '@/data/people-pilot-content';

export const metadata: Metadata = {
  title: 'Our Services | People Pilot',
  description:
    'Permanent recruitment, specialist & technical hiring, executive search, bulk hiring, and talent screening.',
};

function renderIcon(name: CoreServiceItem['iconName']) {
  const cls = 'h-6 w-6';
  switch (name) {
    case 'user-check':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'crown':
      return <Crown className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'glasses':
      return <Glasses className={cls} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
  }
}

const SIMPLE_4_STEPS = [
  { num: '1', title: 'Discover', desc: 'Understand your hiring needs' },
  { num: '2', title: 'Search', desc: 'Source the best talent' },
  { num: '3', title: 'Shortlist', desc: 'Present the right candidates' },
  { num: '4', title: 'Hire', desc: 'Bring the right people on board' },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                Our Services
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                Recruitment Solutions That Move{' '}
                <span className="text-[#0095EB]">Businesses</span> Forward.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                From specialist optical hiring to executive search, we provide
                structured end-to-end recruitment solutions tailored to your
                team.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src="/images/employer-handshake.png"
                  alt="Recruitment solutions for growing teams"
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

      {/* 6 Services Grid */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => (
              <RevealBlock key={service.id} delay={idx * 0.04}>
                <Tilt3DCard className="bg-[#F9FBFF] p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                    {renderIcon(service.iconName)}
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#08255A]">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#0095EB]">
                    {service.shortDesc}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.fullDesc}
                  </p>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Our Hiring Process */}
      <section id="process" className="bg-[#F8FBFF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="text-center">
            <h2 className="text-2xl font-extrabold text-[#08255A] sm:text-3xl">
              Our Hiring Process
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A simple and effective recruitment journey from requirement to
              offer.
            </p>
          </RevealBlock>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SIMPLE_4_STEPS.map((s) => (
              <div
                key={s.num}
                className="flex flex-col items-center rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-2xs"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08255A] text-sm font-bold text-white">
                  {s.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#08255A]">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <InteractiveProcessTimeline steps={RECRUITMENT_PROCESS_STEPS} />
          </div>

          {/* Dark Navy CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#08255A] p-8 text-white shadow-xl">
            <div>
              <h3 className="text-2xl font-bold">Ready to Hire?</h3>
              <p className="mt-1 text-sm text-blue-100">
                Let&apos;s find the right talent for your business.
              </p>
            </div>
            <Link
              href="/for-employers"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-blue-50"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
