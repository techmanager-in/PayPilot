import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Crown,
  Factory,
  Glasses,
  Layers,
  ShoppingBag,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import {
  AnimatedIndustryPill,
  HeroOpticalShowcase3D,
  InteractiveProcessTimeline,
  RevealBlock,
  Tilt3DCard,
} from '@/components/public/motion-primitives';
import {
  CAREER_INSIGHTS_ARTICLES,
  CORE_SERVICES,
  INDUSTRIES_DATA,
  LEADERSHIP_TEAM,
  RECRUITMENT_PROCESS_STEPS,
  WHY_CHOOSE_POINTS,
  type CoreServiceItem,
} from '@/data/people-pilot-content';

function renderServiceIcon(name: CoreServiceItem['iconName']) {
  const cls = 'h-5 w-5';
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

function renderIndustryIcon(slug: string) {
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

export default function LandingPage() {
  const director = LEADERSHIP_TEAM[0];
  const featuredInsights = CAREER_INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-sky-50/60 to-blue-100/50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedIndustryPill />

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0A2259] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                The Right People.{' '}
                <span className="text-[#0095EB]">The Right Opportunities.</span>{' '}
                The Right Growth.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                At People Pilot, we believe that great businesses are built by
                great people. We help organisations discover, attract, and hire
                the right talent while connecting professionals with
                opportunities that match their skills, ambitions, and career
                goals.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/for-employers"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0A2259] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-950/15 transition-colors hover:bg-[#143782]"
                >
                  <span>Hire Talent</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/register?role=employee"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0095EB] bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2259] shadow-xs transition-colors hover:bg-blue-50"
                >
                  <span>Submit Your CV</span>
                </Link>
                <Link
                  href="/for-candidates"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white/80 hover:text-[#0A2259]"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                href="/industries/optical-eyewear"
                className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-[#0095EB]"
              >
                <HeroOpticalShowcase3D />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Who We Are
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259] sm:text-4xl">
                People Make Businesses. We Make the Right Connections.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-600">
                People Pilot is a recruitment and talent acquisition company
                committed to connecting businesses with the people who drive
                success. We understand that recruitment is not just about
                filling vacancies—it is about understanding business
                requirements, identifying the right skills, evaluating
                professional capabilities, and finding the right cultural fit.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                With an industry-focused approach and a people-first philosophy,
                we help businesses build stronger teams and professionals find
                meaningful careers.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0095EB] hover:text-[#0A2259]"
                >
                  <span>Read About Our Approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. Our Core Services */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Our Core Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259]">
                Recruitment Solutions Designed Around Your Business
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2259] hover:text-[#0095EB]"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => (
              <RevealBlock key={service.id} delay={idx * 0.04}>
                <Tilt3DCard className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0A2259]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </p>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries We Serve + Flagship Optical Feature */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Industries We Serve
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259]">
              Specialised Talent. Multiple Industries. One Recruitment Partner.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
              Our journey begins with specialised optical recruitment, with a
              broader vision to serve businesses across industries.
            </p>
          </RevealBlock>

          {/* Dedicated Optical & Eyewear Flagship Banner */}
          <RevealBlock className="mt-10">
            <div className="grid items-center gap-8 rounded-3xl border border-blue-200 bg-gradient-to-r from-[#0A2259] via-[#103178] to-[#0B2866] p-8 text-white shadow-xl lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/20 px-3 py-1 text-xs font-semibold text-sky-200 ring-1 ring-sky-300/30">
                  <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Flagship Specialisation</span>
                </span>
                <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                  Optical &amp; Eyewear Recruitment Division
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
                  Connecting independent optical stores, retail chains, eyewear
                  brands, ophthalmic lens manufacturers, laboratories,
                  distributors, and eye-care clinics with qualified
                  optometrists, store managers, lens specialists, and leadership
                  talent.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/industries/optical-eyewear"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2259] hover:bg-blue-50"
                  >
                    <span>Explore Optical Recruitment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/for-employers"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    <span>Hire Optical Talent</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                {[
                  'Optometry & Clinical',
                  'Optical Retail Stores',
                  'Lens & Lab Experts',
                  'Sales & Leadership',
                ].map((tag) => (
                  <div
                    key={tag}
                    className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 text-xs font-semibold text-sky-100"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* 4 Main Industries Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_DATA.map((industry, idx) => (
              <RevealBlock key={industry.slug} delay={idx * 0.05}>
                <Tilt3DCard className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                      {renderIndustryIcon(industry.slug)}
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#0095EB]">
                      {industry.badge}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#0A2259]">
                      {industry.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {industry.summary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095EB] hover:text-[#0A2259]"
                    >
                      <span>Explore Vertical</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Recruitment Process */}
      <section className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              How We Deliver
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259]">
              Our Structured 7-Stage Recruitment Process
            </h2>
          </RevealBlock>
          <InteractiveProcessTimeline steps={RECRUITMENT_PROCESS_STEPS} />
        </div>
      </section>

      {/* 6. Why Choose People Pilot */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Why People Pilot
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259]">
              A Partner Focused on Quality, Context, and Long-Term Fit
            </h2>
          </RevealBlock>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((point, idx) => (
              <RevealBlock key={point.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-bold text-[#0A2259]">
                      {point.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {point.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Meet Our Leadership */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Meet Our Leadership
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259]">
                Leadership That Understands People and Business
              </h2>
            </div>
            <Link
              href="/about#leadership"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2259] hover:text-[#0095EB]"
            >
              <span>About Us &amp; Leadership</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <RevealBlock>
            <Tilt3DCard className="overflow-hidden border-blue-100">
              <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="relative mx-auto aspect-square max-w-[300px] overflow-hidden rounded-2xl border-4 border-blue-50 bg-slate-900 shadow-lg">
                    <Image
                      src={director.photo}
                      alt={director.name}
                      fill
                      sizes="(max-width: 1024px) 300px, 340px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0095EB]">
                    {director.role}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-[#0A2259] sm:text-3xl">
                    {director.name}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {director.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {director.expertise.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-[#0A2259]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </RevealBlock>
        </div>
      </section>

      {/* 8. Dual Employer & Candidate CTA Panels */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <RevealBlock>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0A2259] p-8 text-white shadow-lg">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                    For Employers
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    Looking for the Right People to Grow Your Business?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-blue-100">
                    Let us understand your hiring requirements and connect you
                    with professionals who can make a difference.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/register?role=employer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2259] hover:bg-blue-50"
                  >
                    <span>Partner With Us</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/for-employers"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    <span>Employer Guide</span>
                  </Link>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.06}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-blue-200 bg-gradient-to-br from-sky-50 to-blue-50 p-8 text-[#0A2259] shadow-xs">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0095EB]">
                    For Candidates
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    Your Next Career Opportunity Starts Here.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Explore opportunities, share your professional profile, and
                    let our recruitment team help you discover your next career
                    move.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/register?role=employee"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0095EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0284c7]"
                  >
                    <span>Submit Your CV</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/for-candidates"
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2259] hover:bg-blue-50"
                  >
                    <span>Candidate Guide</span>
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 9. Career Insights Preview */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
                Career Insights
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2259]">
                Knowledge That Moves Careers Forward
              </h2>
            </div>
            <Link
              href="/career-insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2259] hover:text-[#0095EB]"
            >
              <span>All Insights</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredInsights.map((article, idx) => (
              <RevealBlock key={article.id} delay={idx * 0.05}>
                <Tilt3DCard className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-[#0095EB]">
                        {article.category}
                      </span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0A2259]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={`/career-insights?article=${article.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095EB] hover:text-[#0A2259]"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Read Insight</span>
                    </Link>
                  </div>
                </Tilt3DCard>
              </RevealBlock>
            ))}
          </div>

          <p className="mt-12 text-center text-sm font-semibold text-[#0A2259]">
            Great People Build Great Businesses. Let&apos;s Build Something Great
            Together.
          </p>
        </div>
      </section>
    </div>
  );
}
