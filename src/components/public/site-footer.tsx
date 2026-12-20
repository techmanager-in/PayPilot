import Link from 'next/link';
import { BrandLogo } from '@/components/ui/brand-logo';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Optical & Eyewear', href: '/industries/optical-eyewear' },
  { label: 'For Employers', href: '/for-employers' },
  { label: 'For Candidates', href: '/for-candidates' },
  { label: 'Career Insights', href: '/career-insights' },
  { label: 'Contact Us', href: '/contact' },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#0A2259] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo variant="light" size="md" showTagline />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-blue-100">
              Connecting businesses with exceptional talent and professionals
              with meaningful career opportunities—beginning with specialist
              optical and eyewear recruitment and extending across industries.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              Great People Build Great Businesses.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-blue-100">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              Portals &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100">
              <li>
                <Link
                  href="/register?role=employer"
                  className="transition-colors hover:text-white"
                >
                  Employer Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/register?role=employee"
                  className="transition-colors hover:text-white"
                >
                  Candidate CV Submission
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-white"
                >
                  Member Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-white"
                >
                  Privacy &amp; Candidate Consent
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-blue-200 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} People Pilot. All rights reserved.</p>
          <p>The Right People. The Right Opportunities. The Right Growth.</p>
        </div>
      </div>
    </footer>
  );
}
