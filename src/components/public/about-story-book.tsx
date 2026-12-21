'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import PageFlip from '@/components/public/page-flip';

const CHAPTERS: {
  page: number;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights?: { label: string; detail: string }[];
}[] = [
  {
    page: 1,
    eyebrow: 'Chapter 01 • Origin',
    title: 'People Make Businesses Better',
    paragraphs: [
      'People Pilot was founded with a clear conviction: strong organisations are built by placing the right professionals into roles where they can genuinely thrive.',
      'We operate as a specialist recruitment partner across high-impact sectors, led by our flagship vertical in Optical & Eyewear alongside Retail, Healthcare, Manufacturing, and Corporate roles.',
    ],
    highlights: [
      { label: 'Approach', detail: 'Specialised, human-led hiring' },
      { label: 'Flagship', detail: 'Optical & Eyewear expertise' },
    ],
  },
  {
    page: 2,
    eyebrow: 'Chapter 02 • Philosophy',
    title: 'Beyond One-Size-Fits-All Hiring',
    paragraphs: [
      'Every growing business faces distinct operational, clinical, and commercial challenges—and every professional carries a unique career trajectory.',
      'Instead of forwarding unvetted CVs, we invest time upfront to understand role expectations, team dynamics, compensation brackets, and long-term career fit.',
    ],
    highlights: [
      { label: 'Standard', detail: 'Structured skill & culture alignment' },
      { label: 'Promise', detail: 'Transparent coordination end to end' },
    ],
  },
  {
    page: 3,
    eyebrow: 'Chapter 03 • Mission & Vision',
    title: 'Built Around Long-Term Partnerships',
    paragraphs: [
      'Our Mission: To simplify recruitment, strengthen organisations, and empower professionals by creating meaningful connections between talent and opportunity.',
      'Our Vision: To become a trusted recruitment and talent solutions partner connecting businesses with exceptional professionals across industries.',
    ],
    highlights: [
      { label: 'Focus', detail: 'Retention and sustainable growth' },
      { label: 'Ethos', detail: 'Hire • Build • Grow' },
    ],
  },
  {
    page: 4,
    eyebrow: 'Chapter 04 • Specialisation',
    title: 'Sector Depth That Matters',
    paragraphs: [
      'Generalist hiring misses nuances that make or break front-line and leadership teams—especially in clinical optometry, dispensing, lens technology, and optical retail.',
    ],
    highlights: [
      {
        label: 'Optical & Eyewear',
        detail: 'Optometrists, Store Managers, Lens Specialists',
      },
      {
        label: 'Retail & FMCG',
        detail: 'Store Operations, Merchandising & Field Sales',
      },
      {
        label: 'Healthcare & Labs',
        detail: 'Eye Hospitals, Clinical Care & Optical Production',
      },
      {
        label: 'Corporate & Growth',
        detail: 'HR, Finance, Marketing & Commercial Leadership',
      },
    ],
  },
  {
    page: 5,
    eyebrow: 'Chapter 05 • The Platform',
    title: 'How People Pilot Connects Talent',
    paragraphs: [
      'Behind our advisory team is a structured three-portal recruitment workflow built specifically for speed, privacy, and accountability.',
    ],
    highlights: [
      {
        label: '1. For Candidates',
        detail: 'Build verified profiles, state salary expectations, and upload CVs.',
      },
      {
        label: '2. For Employers',
        detail: 'Post detailed role requirements and receive matched shortlist alerts.',
      },
      {
        label: '3. Specialist Review',
        detail: 'Our team screens talent by skills, industry, experience, and fit.',
      },
    ],
  },
  {
    page: 6,
    eyebrow: 'Chapter 06 • Looking Ahead',
    title: 'What Makes Us Different',
    paragraphs: [
      'Whether scaling a multi-city optical retail chain or guiding a specialist into their next leadership role, we stay accountable from first conversation to final offer.',
    ],
    highlights: [
      { label: 'Industry Expertise', detail: 'Deep domain vocabulary & market context' },
      { label: 'Personalised Screening', detail: 'Evaluated for real-world role readiness' },
      { label: 'Trusted Connections', detail: 'Direct coordination for employers & talent' },
    ],
  },
];

function NotebookPage({
  page,
  eyebrow,
  title,
  paragraphs,
  highlights,
}: (typeof CHAPTERS)[number]) {
  return (
    <div className="flex size-full flex-col px-[8cqw] pt-[8.5cqw] pb-[6cqw] text-[#08255A]">
      <div className="flex items-center justify-between gap-2">
        <p className="font-bold text-[2.8cqw] text-[#0095EB] uppercase tracking-[0.16em]">
          {eyebrow}
        </p>
      </div>
      <div className="mt-[2.2cqw] h-[1.5px] w-[11cqw] bg-gradient-to-r from-[#0095EB] to-[#1D6CE0]/20" />

      <h3 className="mt-[3.5cqw] font-extrabold text-[4.8cqw] leading-[1.15] tracking-tight text-[#08255A]">
        {title}
      </h3>

      <div className="mt-[3.2cqw] space-y-[2.6cqw]">
        {paragraphs.map((para) => (
          <p
            key={para}
            className="text-[3.15cqw] leading-[1.52] text-slate-600"
          >
            {para}
          </p>
        ))}
      </div>

      {highlights && (
        <dl className="mt-[3.8cqw] space-y-[2cqw] border-t border-blue-100/80 pt-[3cqw]">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-[2.5cqw]"
            >
              <dt className="shrink-0 font-bold text-[2.85cqw] text-[#08255A]">
                {item.label}
              </dt>
              <dd className="text-right text-[2.85cqw] leading-snug text-slate-600">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <p className="mt-auto pt-[2cqw] text-center font-semibold text-[2.7cqw] text-slate-400 tabular-nums">
        {String(page).padStart(2, '0')}
      </p>
    </div>
  );
}

const PEOPLE_PILOT_PAGES: ReactNode[] = [
  // Cover Page (Index 0 — sits centered on right when closed)
  <div
    key="cover"
    className="relative flex size-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#08255A] via-[#0B3073] to-[#1248A8] px-[9cqw] text-center text-white"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-[18cqw] -right-[18cqw] size-[48cqw] rounded-full bg-[#0095EB]/20 blur-2xl"
    />
    <div className="relative z-10 flex size-[20cqw] items-center justify-center rounded-[5cqw] bg-white p-[2.4cqw] shadow-xl ring-4 ring-white/15">
      <Image
        src="/images/people-pilot-mark.png"
        alt="People Pilot logo"
        width={120}
        height={120}
        priority
        className="size-full object-contain"
      />
    </div>
    <p className="relative z-10 mt-[5.5cqw] font-black text-[7.2cqw] leading-none tracking-tight">
      People Pilot
    </p>
    <p className="relative z-10 mt-[2.4cqw] font-semibold text-[2.8cqw] text-sky-300 uppercase tracking-[0.28em]">
      Hire • Build • Grow
    </p>
    <div className="relative z-10 my-[4cqw] h-px w-[16cqw] bg-white/25" />
    <p className="relative z-10 max-w-[82%] text-[3.2cqw] leading-relaxed text-blue-100">
      Our Story, Specialist Approach &amp; Journey
    </p>
    <p className="absolute bottom-[6.5cqw] z-10 font-medium text-[2.7cqw] text-sky-200/80">
      Click or drag corner to flip &rarr;
    </p>
  </div>,

  // Interior Spreads (Pages 1–6)
  ...CHAPTERS.map((chapter) => (
    <NotebookPage key={chapter.page} {...chapter} />
  )),

  // Back Cover (Index 7 — sits centered on left at end)
  <div
    key="back-cover"
    className="relative flex size-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#08255A] to-[#0E3A8A] px-[9cqw] text-center text-white"
  >
    <div className="flex size-[13cqw] items-center justify-center rounded-[3.2cqw] bg-white p-[1.8cqw] shadow-lg ring-2 ring-white/15">
      <Image
        src="/images/people-pilot-mark.png"
        alt="People Pilot logo"
        width={80}
        height={80}
        className="size-full object-contain"
      />
    </div>
    <p className="mt-[4cqw] font-bold text-[2.8cqw] text-sky-300 uppercase tracking-[0.24em]">
      People Pilot
    </p>
    <h3 className="mt-[3cqw] font-extrabold text-[5.4cqw] leading-tight tracking-tight">
      Connecting Talent That Makes a Difference
    </h3>
    <p className="mt-[3.5cqw] max-w-[86%] text-[3.1cqw] leading-relaxed text-blue-100">
      Scroll down to meet the leadership team guiding People Pilot&apos;s
      vision and industry partnerships.
    </p>
    <p className="mt-[5cqw] font-semibold text-[2.8cqw] text-sky-300">
      Hire &bull; Build &bull; Grow
    </p>
  </div>,
];

export function AboutStoryBook() {
  return <PageFlip pages={PEOPLE_PILOT_PAGES} className="max-w-3xl" />;
}
