import Link from 'next/link';
import { Globe, Mail, MapPin, Share2 } from 'lucide-react';
import { BrandLogo } from '@/components/ui/brand-logo';

export function SiteFooter() {
  return (
    <footer className="bg-[#082256] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="light" size="md" showTagline />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-blue-100/90">
              Connecting businesses with exceptional talent and professionals
              with meaningful career opportunities.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <Link
                href="/contact"
                aria-label="Connect with People Pilot"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-blue-100 transition-colors hover:bg-white/20 hover:text-white"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                aria-label="Global and India recruitment"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-blue-100 transition-colors hover:bg-white/20 hover:text-white"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                aria-label="Email People Pilot"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-blue-100 transition-colors hover:bg-white/20 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/90">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">For Employers</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/90">
              <li>
                <Link
                  href="/register?role=employer"
                  className="hover:text-white"
                >
                  Submit Hiring Requirement
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Employer Login
                </Link>
              </li>
              <li>
                <Link href="/for-employers" className="hover:text-white">
                  Hiring Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">For Candidates</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/90">
              <li>
                <Link
                  href="/register?role=employee"
                  className="hover:text-white"
                >
                  Submit Your CV
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Candidate Login
                </Link>
              </li>
              <li>
                <Link href="/career-insights" className="hover:text-white">
                  Career Insights
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-blue-100/90">
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  <span>Send an Enquiry</span>
                </Link>
              </li>
              <li className="inline-flex items-center gap-2 text-blue-100/90">
                <MapPin className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-blue-200/90 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} People Pilot. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/privacy" className="hover:text-white">
              Candidate Consent &amp; Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
