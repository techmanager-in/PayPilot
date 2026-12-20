import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Factory,
  Glasses,
  ShoppingBag,
} from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';
import { INDUSTRIES_DATA } from '@/data/people-pilot-content';

export const metadata: Metadata = {
  title: 'Industries We Serve | People Pilot',
  description:
    'Specialised Optical & Eyewear recruitment alongside Retail & FMCG, Manufacturing, and Corporate & Professional Services.',
};

function renderIcon(slug: string) {
  const cls = 'h-6 w-6';
  switch (slug) {
    case 'optical-eyewear':
      return <Glasses className={cls} aria-hidden="true" />;
    case 'retail-fmcg':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'manufacturing':
      return <Factory className={cls} aria-hidden="true" />;
    default:
      return <Building2 className={cls} aria-hidden="true" />;
  }
}

export default function IndustriesIndexPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            Industries We Serve
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Understanding Industries. Finding the Right Talent.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            Different industries need different skills. Our recruitment approach
            focuses on understanding the requirements, terminology, job
            functions, and professional capabilities of each sector we serve.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {INDUSTRIES_DATA.map((ind, idx) => (
              <RevealBlock key={ind.slug} delay={idx * 0.05}>
                <Tilt3DCard className="flex flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                        {renderIcon(ind.slug)}
                      </div>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0095EB]">
                        {ind.badge}
                      </span>
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#0A2259]">
                      {ind.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#0095EB]">
                      {ind.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {ind.overview}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2259] hover:text-[#0095EB]"
                    >
                      <span>Explore {ind.shortTitle} Recruitment</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
