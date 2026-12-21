import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, MapPin, UserCheck } from 'lucide-react';
import { ContactEnquiryForm } from '@/components/public/contact-enquiry-form';

export const metadata: Metadata = {
  title: 'Contact Us | People Pilot',
  description:
    'Let us connect—reach People Pilot for employer hiring requirements, candidate CV registration, or business partnerships.',
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Split Light Hero */}
      <section className="bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0095EB]">
                Contact Us
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#08255A] sm:text-5xl">
                Let&apos;s Connect.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We&apos;d love to hear from you—whether you are hiring talent,
                exploring your next career move, or looking to partner with us.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[16/10] max-w-xl overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                <Image
                  src="/images/industry-corporate.png"
                  alt="People Pilot corporate connectivity"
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

      <section className="bg-[#F8FBFF] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Two Enquiry Cards */}
          <div className="mb-10 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#08255A]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#08255A]">
                  Employer Enquiries
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  For hiring requirements, bulk drives, and recruitment
                  partnership opportunities.
                </p>
              </div>
              <Link
                href="/register?role=employer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0095EB] hover:text-[#08255A]"
              >
                <span>Submit Hiring Requirement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0095EB]">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#08255A]">
                  Candidate Enquiries
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  For career opportunities, role matching, and confidential CV
                  submission.
                </p>
              </div>
              <Link
                href="/register?role=employee"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0095EB] hover:text-[#08255A]"
              >
                <span>Submit Your CV</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="mb-4 text-2xl font-extrabold text-[#08255A]">
                Or Drop Us a Message
              </h2>
              <ContactEnquiryForm />
            </div>

            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-blue-100 bg-white p-7 shadow-2xs">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0095EB]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>People Pilot — India</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#08255A]">
                    Pan-India Recruitment Support
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Supporting optical chains, retail networks, manufacturing
                    facilities, and corporate teams across metropolitan and
                    emerging cities.
                  </p>
                </div>

                <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/industry-optical.png"
                    alt="People Pilot specialist recruitment across India"
                    fill
                    sizes="420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
