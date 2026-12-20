import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy & Candidate Consent | People Pilot',
  description:
    'How People Pilot protects candidate CVs, personal contact details, and recruitment records.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-slate-50 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0095EB]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Privacy &amp; Candidate Consent</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold text-[#0A2259]">
            Candidate Privacy &amp; Data Protection
          </h1>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
            <section>
              <h2 className="text-base font-bold text-[#0A2259]">
                1. How Your Information Is Used
              </h2>
              <p className="mt-1.5">
                Information submitted through People Pilot—including your name,
                contact number, experience, compensation expectations, and
                uploaded CV—is used solely to evaluate suitability for
                recruitment opportunities and coordinate interviews with hiring
                organisations.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#0A2259]">
                2. Private Storage &amp; Access Controls
              </h2>
              <p className="mt-1.5">
                Candidate CVs and personal contact details are never published
                publicly. Documents are stored in private storage protected by
                Row Level Security and accessed only by authorised People Pilot
                staff and verified hiring teams via time-limited signed URLs.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#0A2259]">
                3. Updates, Correction &amp; Deletion
              </h2>
              <p className="mt-1.5">
                Registered candidates can sign in at any time to update their
                profile details, replace their CV, or change their availability
                status to unavailable. You may also reach out via our{' '}
                <Link
                  href="/contact"
                  className="font-semibold text-[#0095EB] hover:underline"
                >
                  Contact Us
                </Link>{' '}
                page to request profile correction or removal.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
