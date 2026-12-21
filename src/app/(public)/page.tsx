import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  CircleDot,
  Compass,
  Glasses,
  Network,
  Rocket,
  Settings,
  Store,
  TrendingUp,
  Users,
} from 'lucide-react';
import BackgroundPaths from '@/components/public/background-paths';
import {
  IndustryCarousel,
  RevealBlock,
  Tilt3DCard,
} from '@/components/public/motion-primitives';
import {
  CAREER_INSIGHTS_ARTICLES,
  INDUSTRIES_DATA,
  SIMPLE_PROCESS_STEPS,
  SPECIALIST_DOMAIN_CARDS,
} from '@/data/people-pilot-content';

function renderDomainIcon(
  icon: (typeof SPECIALIST_DOMAIN_CARDS)[number]['icon']
) {
  const cls = 'h-6 w-6 text-[#0095EB]';
  switch (icon) {
    case 'glasses':
      return <Glasses className={cls} aria-hidden="true" />;
    case 'store':
      return <Store className={cls} aria-hidden="true" />;
    case 'circle-dot':
      return <CircleDot className={cls} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
  }
}

export default function LandingPage() {
  const latestInsights = CAREER_INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. Centered Michael Page-Inspired Clean Hero with Kokonut UI BackgroundPaths */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        <BackgroundPaths
          count={42}
          spread={1}
          angle={-8}
          speed={1}
          interactive
          className="min-h-[580px] bg-white pb-16 pt-20 text-[#1D6CE0] dark:bg-white dark:text-[#1D6CE0] sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28"
        >
          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black tracking-tight text-[#08255A] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            We connect talent that{' '}
            <span className="text-[#0095EB]">makes a difference</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base font-normal leading-relaxed text-slate-600 sm:text-xl">
            People Pilot. The specialist recruitment agency connecting you to
            what&apos;s next.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register?role=employee"
              className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-[#1D6CE0] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-[#08255A]"
            >
              I want to find a job
            </Link>
            <Link
              href="/register?role=employer"
              className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-[#1D6CE0] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-[#08255A]"
            >
              I want to hire talent
            </Link>
          </div>

          {/* Subtle 4-Pillar Trust Strip */}
          <div className="mx-auto mt-14 grid max-w-4xl gap-4 rounded-2xl border border-blue-100/80 bg-[#F8FBFF]/90 p-4 text-left shadow-xs backdrop-blur-xs sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: 'Industry Expertise',
                sub: 'Optical, Retail & Corporate',
              },
              {
                icon: Award,
                title: 'Personalised Screening',
                sub: 'Verified Role Fit',
              },
              {
                icon: Network,
                title: 'Specialist Networks',
                sub: 'Relevant Talent Pools',
              },
              {
                icon: Settings,
                title: 'Long-Term Focus',
                sub: 'Hire • Build • Grow',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-xl px-2 py-1"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0095EB] shadow-2xs ring-1 ring-blue-100">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#08255A]">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </BackgroundPaths>
      </section>

      {/* 2. OUR INDUSTRIES — Specialised Hiring Across Key Industries */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Our Industries
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-slate-200"
              />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#08255A] sm:text-3xl">
              Specialised Hiring Across Key Industries
            </h2>
          </RevealBlock>

          <div className="mt-7">
            <IndustryCarousel items={INDUSTRIES_DATA} />
          </div>
        </div>
      </section>

      {/* 3. Dual Split Feature Cards (For Employers & For Candidates) */}
      <section className="pb-14 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left Card: For Employers */}
            <RevealBlock>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#08255A] via-[#0B2E6F] to-[#114094] text-white shadow-xl shadow-blue-950/15">
                <div className="grid min-h-[260px] items-center sm:grid-cols-12">
                  <div className="relative z-10 p-7 sm:col-span-7 sm:p-8">
                    <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-sky-200">
                      For Employers
                    </span>
                    <h2 className="mt-3 text-2xl font-bold leading-snug">
                      Build Your Team With the Right Talent
                    </h2>
                    <p className="mt-2 text-sm text-blue-100">
                      Find skilled professionals who can help your business
                      grow.
                    </p>
                    <Link
                      href="/register?role=employer"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#08255A] shadow-sm transition-colors hover:bg-blue-50"
                    >
                      <span>Submit Hiring Requirement</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="relative hidden h-full min-h-[240px] sm:col-span-5 sm:block">
                    <Image
                      src="/images/employer-handshake.png"
                      alt="Business handshake for employer recruitment partnerships"
                      fill
                      sizes="280px"
                      className="object-cover object-center opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#0B2E6F] via-[#0B2E6F]/40 to-transparent"
                    />
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Right Card: For Candidates */}
            <RevealBlock delay={0.05}>
              <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EAF2FF] via-[#F2F7FF] to-[#DFECFF] text-[#08255A] shadow-sm">
                <div className="grid min-h-[260px] items-center sm:grid-cols-12">
                  <div className="relative z-10 p-7 sm:col-span-7 sm:p-8">
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0095EB] shadow-2xs">
                      For Candidates
                    </span>
                    <h2 className="mt-3 text-2xl font-bold leading-snug">
                      Your Next Career Opportunity Awaits
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Explore exciting career opportunities across top
                      industries.
                    </p>
                    <Link
                      href="/register?role=employee"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#10347A]"
                    >
                      <span>Submit Your CV</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="relative hidden h-full min-h-[240px] sm:col-span-5 sm:block">
                    <Image
                      src="/images/hero-team.png"
                      alt="Confident candidate advancing their career"
                      fill
                      sizes="280px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#EEF4FF] via-[#EEF4FF]/35 to-transparent"
                    />
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 4. SPECIALIST ROLES — Roles We Recruit Across Multiple Domains */}
      <section className="py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Specialist Roles
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-slate-200"
              />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#08255A] sm:text-3xl">
              Roles We Recruit Across Multiple Domains
            </h2>
          </RevealBlock>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SPECIALIST_DOMAIN_CARDS.map((card, idx) => (
              <RevealBlock key={card.title} delay={idx * 0.04}>
                <Link href={card.href} className="block h-full">
                  <Tilt3DCard className="flex flex-col items-center justify-center bg-[#F8FBFF] p-6 text-center hover:border-[#0095EB]/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xs ring-1 ring-blue-100">
                      {renderDomainIcon(card.icon)}
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-[#08255A]">
                      {card.title}
                    </h3>
                  </Tilt3DCard>
                </Link>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PROCESS + Right Dark CTA Card */}
      <section className="py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Our Process
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-slate-200"
              />
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#08255A] sm:text-3xl">
              A Simple &amp; Transparent Hiring Process
            </h2>
          </RevealBlock>

          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-8">
              <div className="grid h-full gap-4 rounded-3xl border border-blue-100 bg-[#F8FBFF] p-6 sm:grid-cols-2 lg:grid-cols-4">
                {SIMPLE_PROCESS_STEPS.map((item, idx) => (
                  <div
                    key={item.num}
                    className="relative flex flex-col items-center rounded-2xl bg-white p-5 text-center shadow-2xs ring-1 ring-slate-100"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08255A] text-sm font-bold text-white shadow-sm">
                      {item.num}
                    </span>
                    <h3 className="mt-3.5 text-sm font-bold text-[#08255A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {item.detail}
                    </p>
                    {idx < SIMPLE_PROCESS_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-3 h-4 w-4 text-[#0095EB] lg:hidden"
                      />
                    )}
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock delay={0.05} className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-[#08255A] p-7 text-white shadow-xl shadow-blue-950/15">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-sky-300">
                    <Rocket className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-snug">
                      Let&apos;s Build Something Great Together
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-blue-100">
                      Partner with People Pilot for your recruitment needs.
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#08255A] hover:bg-blue-50"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 6. Bottom Split Row — Why People Pilot? + Latest Career Insights */}
      <section className="pb-16 pt-6 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-4">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EEF5FF] to-[#E2EEFF] p-7">
                <div>
                  <h2 className="text-xl font-extrabold text-[#08255A]">
                    Why People Pilot?
                  </h2>
                  <ul className="mt-5 space-y-3.5">
                    {[
                      'Deep Industry Knowledge',
                      'Rigorous Screening Process',
                      'Long-Term Partnerships',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm font-semibold text-[#08255A]"
                      >
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[#0095EB]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-blue-200/70 pt-4">
                  <Link
                    href="/about"
                    className="text-xs font-bold text-[#0095EB] hover:text-[#08255A]"
                  >
                    About Us &amp; Leadership &rarr;
                  </Link>
                  <Users
                    className="h-8 w-8 text-[#08255A]/25"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.05} className="lg:col-span-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-extrabold text-[#08255A] sm:text-2xl">
                  Latest Career Insights
                </h2>
                <Link
                  href="/career-insights"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0095EB] hover:text-[#08255A]"
                >
                  <span>View All</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {latestInsights.map((article) => (
                  <Link
                    key={article.id}
                    href={`/career-insights?article=${article.id}`}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0095EB]/50 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="line-clamp-2 text-sm font-bold text-[#08255A]">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-[11px] font-medium text-slate-500">
                        {article.dateLabel} &bull; {article.readTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
