import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  Lightbulb,
  Target,
} from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';
import { LEADERSHIP_TEAM } from '@/data/people-pilot-content';

export const metadata: Metadata = {
  title: 'About Us & Leadership | People Pilot',
  description:
    'Learn about People Pilot—our story, mission, vision, what makes us different, and our leadership.',
};

const DIFFERENTIATORS = [
  'Industry-specialised recruitment',
  'Deep market understanding',
  'Personalised screening approach',
  'Long-term commitment to employers & candidates',
];

export default function AboutPage() {
  const director = LEADERSHIP_TEAM[0];

  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                About Us
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                People Make Businesses Better.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We are a specialist recruitment agency, committed to connecting
                great talent with great businesses.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white bg-blue-50 shadow-xl">
                <Image
                  src="/images/hero-team.png"
                  alt="People Pilot specialist recruitment team"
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

      {/* Our Story */}
      <section className="border-b border-slate-100 py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-[#08255A] sm:text-3xl">
                Our Story
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Founded with a vision to bridge the gap between exceptional
                talent and growing businesses, People Pilot serves organisations
                across multiple industries with a flagship specialisation in
                Optical &amp; Eyewear.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We don&apos;t believe in one-size-fits-all recruitment. Every
                business has unique requirements, and every candidate has a
                unique professional journey.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#10347A]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src="/images/employer-handshake.png"
                  alt="Partnership between employers and People Pilot"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="bg-[#F8FBFF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="text-center">
            <h2 className="text-2xl font-extrabold text-[#08255A] sm:text-3xl">
              Our Mission &amp; Vision
            </h2>
          </RevealBlock>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <RevealBlock>
              <Tilt3DCard className="p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#0095EB]">
                    <Target className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#08255A]">
                      Our Mission
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      To simplify recruitment, strengthen organisations, and
                      empower professionals by creating meaningful connections
                      between talent and opportunity.
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </RevealBlock>

            <RevealBlock delay={0.05}>
              <Tilt3DCard className="p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#0095EB]">
                    <Eye className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#08255A]">
                      Our Vision
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      To become a trusted recruitment and talent solutions
                      partner, connecting businesses with exceptional
                      professionals across industries.
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </RevealBlock>
          </div>

          {/* What Makes Us Different? */}
          <RevealBlock className="mt-10">
            <div className="grid items-center gap-8 rounded-3xl border border-blue-100 bg-white p-7 shadow-xs lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-7">
                <h3 className="text-2xl font-extrabold text-[#08255A]">
                  What Makes Us Different?
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Hire with Purpose. Build with People. Grow with Confidence.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {DIFFERENTIATORS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F4F8FF] p-3.5 text-sm font-semibold text-[#08255A]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0095EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/insights-desk.png"
                    alt="Focused recruitment research and candidate evaluation"
                    fill
                    sizes="420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Meet Our Leadership */}
      <section id="leadership" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Meet Our Leadership
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#08255A]">
              Leadership That Understands People and Business
            </h2>
          </RevealBlock>

          <RevealBlock>
            <Tilt3DCard className="border-blue-100 bg-gradient-to-br from-white via-white to-[#F4F8FF] p-6 sm:p-10">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="relative mx-auto aspect-square max-w-[320px] overflow-hidden rounded-3xl border-4 border-white bg-slate-900 shadow-xl ring-1 ring-slate-200">
                    <Image
                      src={director.photo}
                      alt={`${director.name} — ${director.role}`}
                      fill
                      sizes="(max-width: 1024px) 320px, 340px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#0095EB]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{director.role}</span>
                  </div>
                  <h3 className="mt-3 text-3xl font-bold text-[#08255A]">
                    {director.name}
                  </h3>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600">
                    {director.bio.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {director.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-white px-3 py-1.5 text-xs font-semibold text-[#08255A]"
                      >
                        <Lightbulb
                          className="h-3.5 w-3.5 text-[#0095EB]"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </RevealBlock>

          {/* Dark Navy CTA Banner */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#08255A] p-8 text-white shadow-xl">
            <div>
              <h3 className="text-2xl font-bold">Let&apos;s Grow Together</h3>
              <p className="mt-1 text-sm text-blue-100">
                Partner with People Pilot for your hiring needs or next career
                move.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-blue-50"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
