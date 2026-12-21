import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Glasses } from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';
import { INDUSTRIES_DATA } from '@/data/people-pilot-content';

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA.find((i) => i.slug === slug);
  if (!industry) {
    return { title: 'Industry | People Pilot' };
  }
  return {
    title: `${industry.title} | People Pilot`,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES_DATA.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const isOptical = industry.slug === 'optical-eyewear';

  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#0095EB]">
                {isOptical && (
                  <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{industry.badge}</span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                {industry.title}
              </h1>
              <p className="mt-2 text-base font-semibold text-[#0095EB]">
                {industry.tagline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {industry.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/register?role=employer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-5 py-3 text-sm font-bold text-white hover:bg-[#10347A]"
                >
                  <span>
                    {isOptical ? 'Hire Optical Talent' : 'Hire Industry Talent'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/register?role=employee"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#08255A] hover:bg-slate-50"
                >
                  <span>
                    {isOptical
                      ? 'Register as Optical Candidate'
                      : 'Submit Your CV'}
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src={industry.image}
                  alt={industry.title}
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

      {/* Who We Hire For + Why People Pilot */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0A2259]">
                Who We Hire For
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Organisations we support within {industry.shortTitle}:
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {industry.whoWeHireFor.map((org) => (
                  <li
                    key={org}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium text-[#0A2259]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <span>{org}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>

            <RevealBlock delay={0.06} className="lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0A2259]">
                Why People Pilot for {industry.shortTitle}
              </h2>
              <div className="mt-5 space-y-3.5">
                {industry.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-sm leading-relaxed text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Role Categories */}
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Talent Categories
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2259]">
              Roles We Recruit Across {industry.shortTitle}
            </h2>
          </RevealBlock>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industry.roleCategories.map((group, idx) => (
              <RevealBlock key={group.category} delay={idx * 0.04}>
                <Tilt3DCard className="p-6">
                  <h3 className="text-lg font-bold text-[#0A2259]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {group.roles.map((role) => (
                      <li
                        key={role}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#0095EB]"
                        />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Dual CTA */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl bg-[#0A2259] p-7 text-white">
            <h3 className="text-xl font-bold">
              Building Your {industry.shortTitle} Team?
            </h3>
            <p className="mt-2 text-sm text-blue-100">
              Share your vacancies, preferred locations, experience
              requirements, and salary budgets with our team.
            </p>
            <Link
              href="/for-employers"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0A2259] hover:bg-blue-50"
            >
              <span>Submit Hiring Requirement</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-sky-50/60 p-7 text-[#0A2259]">
            <h3 className="text-xl font-bold">
              Your Career Deserves the Right Opportunity
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Register your professional profile and upload your latest CV to
              explore roles with leading employers.
            </p>
            <Link
              href="/register?role=employee"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0095EB] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0284c7]"
            >
              <span>Submit Your CV</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
