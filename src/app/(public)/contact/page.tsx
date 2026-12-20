import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, UserCheck } from 'lucide-react';
import { ContactEnquiryForm } from '@/components/public/contact-enquiry-form';
import { BrandLogo } from '@/components/ui/brand-logo';

export const metadata: Metadata = {
  title: 'Contact Us | People Pilot',
  description:
    'Get in touch with People Pilot for hiring requirements, candidate registration, or partnership enquiries.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-[#0A2259] via-[#0F2F73] to-[#0B2866] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            Contact Us
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s Start a Conversation.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            Whether you are an organisation looking to hire, a professional
            exploring career opportunities, or a business interested in working
            with us, we would love to connect.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <BrandLogo size="md" showTagline />
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Direct portal workflows connect your requirements and CV profile
                directly with our recruitment team.
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  href="/register?role=employer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-[#0095EB] hover:bg-blue-50/40"
                >
                  <div className="flex items-center gap-3">
                    <Building2
                      className="h-5 w-5 text-[#0A2259]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#0A2259]">
                        Employer Portal
                      </p>
                      <p className="text-xs text-slate-500">
                        Post vacancies &amp; receive match notifications
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#0095EB]"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/register?role=employee"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-[#0095EB] hover:bg-blue-50/40"
                >
                  <div className="flex items-center gap-3">
                    <UserCheck
                      className="h-5 w-5 text-[#0095EB]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#0A2259]">
                        Candidate Registration
                      </p>
                      <p className="text-xs text-slate-500">
                        Submit your details &amp; upload your CV securely
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#0095EB]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
