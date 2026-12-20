import type { Metadata } from 'next';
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
    'Permanent staffing, executive search, bulk recruitment, retail hiring, sales recruitment, and specialised vertical hiring.',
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

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            Our Services
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Recruitment Solutions Designed Around Your Business.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            Every hiring requirement is different. Our recruitment solutions
            support businesses at every stage of growth—from single specialist
            hires to multi-location teams.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => (
              <RevealBlock key={service.id} delay={idx * 0.04}>
                <Tilt3DCard className="p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                    {renderIcon(service.iconName)}
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#0A2259]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#0095EB]">
                    {service.shortDesc}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.fullDesc}
                  </p>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              End-to-End Delivery
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2259]">
              Our Recruitment Process
            </h2>
          </RevealBlock>
          <InteractiveProcessTimeline steps={RECRUITMENT_PROCESS_STEPS} />

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0A2259] p-8 text-white">
            <div>
              <h3 className="text-xl font-bold">
                Ready to discuss your hiring requirements?
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Share your open roles and let our specialists build a relevant
                shortlist.
              </p>
            </div>
            <Link
              href="/for-employers"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0A2259] hover:bg-blue-50"
            >
              <span>Discuss Your Hiring Requirements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
