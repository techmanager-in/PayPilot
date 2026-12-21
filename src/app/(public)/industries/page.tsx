import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IndustriesShowcase } from '@/components/public/industries-showcase';

export const metadata: Metadata = {
  title: 'Our Industries | People Pilot',
  description:
    'Specialist talent acquisition across Optical & Eyewear, Retail & FMCG, Healthcare, Manufacturing, and Corporate sectors.',
};

export default function IndustriesIndexPage() {
  return (
    <div className="bg-white">
      {/* Split Hero with 4-Photo Collage */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                Our Industries
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                Specialist Talent Across{' '}
                <span className="text-[#0095EB]">Key Industries.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                With deep industry knowledge, we deliver skilled professionals
                across optical, retail, healthcare, manufacturing, and corporate
                sectors.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              {[
                {
                  src: '/images/industry-optical.png',
                  alt: 'Optical & Eyewear',
                },
                {
                  src: '/images/industry-retail.png',
                  alt: 'Retail & FMCG',
                },
                {
                  src: '/images/industry-manufacturing.png',
                  alt: 'Manufacturing & Labs',
                },
                {
                  src: '/images/industry-corporate.png',
                  alt: 'Corporate & Leadership',
                },
              ].map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-white shadow-md"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <IndustriesShowcase />

          {/* Dark Navy CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#08255A] p-8 text-white shadow-xl">
            <div>
              <h3 className="text-2xl font-bold">
                Find the Right Talent in Your Industry
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Partner with People Pilot for industry-focused recruitment.
              </p>
            </div>
            <Link
              href="/register?role=employer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#08255A] hover:bg-blue-50"
            >
              <span>Hire Talent</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
