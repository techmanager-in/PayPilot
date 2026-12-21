import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, Lightbulb } from 'lucide-react';
import { AboutStoryBook } from '@/components/public/about-story-book';
import { RevealBlock, Tilt3DCard } from '@/components/public/motion-primitives';
import { LEADERSHIP_TEAM } from '@/data/people-pilot-content';

export const metadata: Metadata = {
  title: 'About Us & Leadership | People Pilot',
  description:
    'Flip through our interactive story notebook to learn about People Pilot—our journey, business approach, and leadership team.',
};

export default function AboutPage() {
  const director = LEADERSHIP_TEAM[0];

  return (
    <div className="bg-white">
      {/* Section 1: Flippable Story Notebook */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#F4F8FF] via-[#F8FBFF] to-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#0095EB] shadow-2xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>About People Pilot</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
              Our Story &amp; Journey
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Flip through our interactive notebook to discover how we started,
              how our recruitment process works, and the industries we serve.
            </p>
          </RevealBlock>

          <div className="mt-10 flex flex-col items-center">
            <AboutStoryBook />
          </div>
        </div>
      </section>

      {/* Section 2: Leadership */}
      <section id="leadership" className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0095EB]">
              Meet Our Leadership
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#08255A] sm:text-4xl">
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

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-blue-100/80 pt-6">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#08255A] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#10347A]"
                    >
                      <span>Connect With Our Team</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-xs font-bold text-[#08255A] transition-colors hover:bg-blue-50"
                    >
                      <span>Explore Our Services</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
