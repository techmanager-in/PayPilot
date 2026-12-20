import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  Target,
} from 'lucide-react';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';
import { LEADERSHIP_TEAM } from '@/data/people-pilot-content';

export const metadata: Metadata = {
  title: 'About Us & Leadership | People Pilot',
  description:
    'Learn about People Pilot—our vision, mission, philosophy, five-step recruitment approach, and leadership.',
};

const APPROACH_STEPS = [
  {
    title: 'Understand',
    detail:
      "Understand the company's culture, business goals, and hiring requirements.",
  },
  {
    title: 'Identify',
    detail: 'Source relevant candidates through targeted talent networks.',
  },
  {
    title: 'Evaluate',
    detail: 'Screen candidates for experience, skills, and suitability.',
  },
  {
    title: 'Connect',
    detail: 'Coordinate interviews and facilitate meaningful discussions.',
  },
  {
    title: 'Support',
    detail:
      'Assist employers and candidates through the selection and offer process.',
  },
];

export default function AboutPage() {
  const director = LEADERSHIP_TEAM[0];

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            About People Pilot
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Building Connections. Creating Careers. Enabling Growth.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-blue-100 sm:text-lg">
            People Pilot was established with a simple belief: the right people
            can transform businesses. We bring together employers looking for
            dependable talent and professionals seeking opportunities to grow.
          </p>
        </div>
      </section>

      {/* Story + Vision / Mission / Philosophy */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mx-auto max-w-3xl text-center">
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Our recruitment approach combines industry understanding,
              professional screening, and personalised engagement to make hiring
              more meaningful for both sides. We don&apos;t believe in
              one-size-fits-all recruitment—every business has unique
              requirements, and every candidate has a unique professional
              journey.
            </p>
          </RevealBlock>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <RevealBlock>
              <Tilt3DCard className="p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#0A2259]">
                  Our Vision
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  To become a trusted recruitment and talent solutions partner,
                  connecting businesses with exceptional professionals across
                  industries.
                </p>
              </Tilt3DCard>
            </RevealBlock>

            <RevealBlock delay={0.05}>
              <Tilt3DCard className="p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#0A2259]">
                  Our Mission
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  To simplify recruitment, strengthen organisations, and empower
                  professionals by creating meaningful employment opportunities.
                </p>
              </Tilt3DCard>
            </RevealBlock>

            <RevealBlock delay={0.1}>
              <Tilt3DCard className="p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#0A2259]">
                  Our Philosophy
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#0095EB]">
                  Hire with Purpose. Build with People. Grow with Confidence.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We believe successful recruitment begins with understanding
                  people, businesses, and the goals that bring them together.
                </p>
              </Tilt3DCard>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Our Approach
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2259]">
              Five Pillars of Meaningful Hiring
            </h2>
          </RevealBlock>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {APPROACH_STEPS.map((item, idx) => (
              <RevealBlock key={item.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A2259] font-mono text-xs font-bold text-white">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0A2259]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Leadership */}
      <section id="leadership" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Meet Our Leadership
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0A2259]">
              Leadership That Understands People and Business
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              People Pilot is driven by leadership that believes in building
              meaningful professional relationships and helping organisations
              find the talent they need to grow.
            </p>
          </RevealBlock>

          <RevealBlock>
            <Tilt3DCard className="border-blue-100 bg-gradient-to-br from-white via-white to-blue-50/40 p-6 sm:p-10">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="relative mx-auto aspect-square max-w-[340px] overflow-hidden rounded-3xl border-4 border-white bg-slate-900 shadow-xl ring-1 ring-slate-200">
                    <Image
                      src={director.photo}
                      alt={`${director.name} — ${director.role}`}
                      fill
                      sizes="(max-width: 1024px) 320px, 360px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#0095EB]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{director.role}</span>
                  </div>
                  <h3 className="mt-3 text-3xl font-bold text-[#0A2259]">
                    {director.name}
                  </h3>

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                    {director.bio.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Areas of Expertise
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {director.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-[#0A2259]"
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
              </div>
            </Tilt3DCard>
          </RevealBlock>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/for-employers"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A2259] px-6 py-3 text-sm font-semibold text-white hover:bg-[#143782]"
            >
              <span>Partner With Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/register?role=employee"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A2259] hover:bg-slate-50"
            >
              <span>Submit Your CV</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
