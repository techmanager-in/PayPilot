'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  User,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/brand-logo';
import { cn } from '@/lib/utils/cn';

const SERVICE_SUBITEMS = [
  { label: 'All Recruitment Services', href: '/services' },
  { label: 'Our 7-Stage Process', href: '/services#process' },
];

const INDUSTRY_SUBITEMS = [
  {
    label: 'Optical & Eyewear',
    href: '/industries/optical-eyewear',
    note: 'Flagship Specialisation',
  },
  {
    label: 'Retail & FMCG',
    href: '/industries/retail-fmcg',
    note: 'Stores, Merchandising & Field Sales',
  },
  {
    label: 'Healthcare',
    href: '/industries/healthcare',
    note: 'Eye Hospitals & Clinical Care',
  },
  {
    label: 'Manufacturing',
    href: '/industries/manufacturing',
    note: 'Production, Labs & Quality Control',
  },
  {
    label: 'Corporate & Professional',
    href: '/industries/corporate-professional',
    note: 'HR, Finance, Marketing & Operations',
  },
];

export interface SiteHeaderProps {
  dashboardHref: string | null;
}

export function SiteHeader({ dashboardHref }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [industriesOpen, setIndustriesOpen] = React.useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = React.useState(false);
  const servicesRef = React.useRef<HTMLLIElement>(null);
  const industriesRef = React.useRef<HTMLLIElement>(null);

  React.useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!servicesOpen && !industriesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setIndustriesOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (servicesRef.current && !servicesRef.current.contains(target)) {
        setServicesOpen(false);
      }
      if (industriesRef.current && !industriesRef.current.contains(target)) {
        setIndustriesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [servicesOpen, industriesOpen]);

  const isCurrent = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  const isServicesActive = pathname.startsWith('/services');
  const isIndustriesActive = pathname.startsWith('/industries');
  const isEmployerPath = pathname.startsWith('/for-employers');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="shrink-0">
            <BrandLogo size="sm" />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1 text-[13px] font-medium text-slate-700">
              <li>
                <Link
                  href="/for-candidates"
                  aria-current={isCurrent('/for-candidates') ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                    isCurrent('/for-candidates')
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  Job Seekers
                </Link>
              </li>

              <li>
                <Link
                  href="/for-employers"
                  aria-current={isCurrent('/for-employers') ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                    isCurrent('/for-employers')
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  Employers
                </Link>
              </li>

              <li
                ref={servicesRef}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') setServicesOpen(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') setServicesOpen(false);
                }}
                onBlur={(e) => {
                  if (
                    e.relatedTarget &&
                    !servicesRef.current?.contains(e.relatedTarget as Node)
                  ) {
                    setServicesOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="desktop-services-submenu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors cursor-pointer',
                    isServicesActive
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  <span>Services</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      'h-3.5 w-3.5 transition-transform',
                      servicesOpen && 'rotate-180'
                    )}
                  />
                </button>

                {servicesOpen && (
                  <div
                    id="desktop-services-submenu"
                    className="absolute left-0 top-full pt-2"
                  >
                    <ul className="w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                      {SERVICE_SUBITEMS.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className="block rounded-xl px-3 py-2 text-sm font-medium text-[#08255A] transition-colors hover:bg-blue-50"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>

              <li
                ref={industriesRef}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') setIndustriesOpen(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') setIndustriesOpen(false);
                }}
                onBlur={(e) => {
                  if (
                    e.relatedTarget &&
                    !industriesRef.current?.contains(e.relatedTarget as Node)
                  ) {
                    setIndustriesOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={industriesOpen}
                  aria-controls="desktop-industries-submenu"
                  onClick={() => setIndustriesOpen((prev) => !prev)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors cursor-pointer',
                    isIndustriesActive
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  <span>Industries</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      'h-3.5 w-3.5 transition-transform',
                      industriesOpen && 'rotate-180'
                    )}
                  />
                </button>

                {industriesOpen && (
                  <div
                    id="desktop-industries-submenu"
                    className="absolute left-0 top-full pt-2"
                  >
                    <ul className="w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                      {INDUSTRY_SUBITEMS.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            aria-current={
                              isCurrent(sub.href) ? 'page' : undefined
                            }
                            className={cn(
                              'block rounded-xl px-3 py-2 transition-colors',
                              isCurrent(sub.href)
                                ? 'bg-blue-50 text-[#08255A]'
                                : 'hover:bg-slate-50'
                            )}
                          >
                            <span className="block text-sm font-semibold text-[#08255A]">
                              {sub.label}
                            </span>
                            <span className="block text-xs text-slate-500">
                              {sub.note}
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-slate-100 pt-1">
                        <Link
                          href="/industries"
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#0095EB] hover:bg-blue-50"
                        >
                          <span>View All Industries</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>

              <li>
                <Link
                  href="/career-insights"
                  aria-current={
                    isCurrent('/career-insights') ? 'page' : undefined
                  }
                  className={cn(
                    'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                    isCurrent('/career-insights')
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  Insights
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  aria-current={isCurrent('/about') ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                    isCurrent('/about')
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  aria-current={isCurrent('/contact') ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                    isCurrent('/contact')
                      ? 'font-semibold text-[#08255A]'
                      : 'hover:bg-slate-50 hover:text-[#08255A]'
                  )}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* Dual Audience Segmented Pill matching screenshot */}
          <div className="hidden items-center rounded-full border border-[#08255A]/30 bg-white p-0.5 sm:inline-flex">
            <Link
              href="/register?role=employee"
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors',
                !isEmployerPath
                  ? 'bg-[#08255A] text-white'
                  : 'text-[#08255A] hover:bg-slate-50'
              )}
            >
              I&apos;m a Candidate
            </Link>
            <Link
              href="/register?role=employer"
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors',
                isEmployerPath
                  ? 'bg-[#08255A] text-white'
                  : 'text-[#08255A] hover:bg-slate-50'
              )}
            >
              I&apos;m an Employer
            </Link>
          </div>

          <Link
            href="/career-insights"
            aria-label="Search insights and resources"
            className="hidden rounded-full p-2 text-[#08255A] transition-colors hover:bg-slate-100 md:inline-flex"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </Link>

          <Link
            href={dashboardHref ?? '/login'}
            aria-label={dashboardHref ? 'Open Dashboard' : 'Member Login'}
            title={dashboardHref ? 'Open Dashboard' : 'Sign In'}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#08255A] transition-colors hover:border-[#08255A] hover:bg-slate-50"
          >
            <User className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">
              {dashboardHref ? 'Dashboard' : 'Login'}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 xl:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-site-menu"
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 xl:hidden"
        >
          <ul className="space-y-1 text-sm font-medium text-slate-700">
            <li>
              <Link
                href="/"
                aria-current={isCurrent('/') ? 'page' : undefined}
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/for-candidates"
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                Job Seekers
              </Link>
            </li>
            <li>
              <Link
                href="/for-employers"
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                Employers
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                Our Services
              </Link>
            </li>
            <li>
              <button
                type="button"
                aria-expanded={mobileIndustriesOpen}
                aria-controls="mobile-industries-submenu"
                onClick={() => setMobileIndustriesOpen((p) => !p)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-slate-100 cursor-pointer"
              >
                <span>Industries</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-4 w-4 transition-transform',
                    mobileIndustriesOpen && 'rotate-180'
                  )}
                />
              </button>
              {mobileIndustriesOpen && (
                <ul
                  id="mobile-industries-submenu"
                  className="mt-1 space-y-1 border-l-2 border-blue-100 pl-4"
                >
                  {INDUSTRY_SUBITEMS.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                href="/career-insights"
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                Career Insights
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="block rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            <Link
              href="/register?role=employee"
              className="rounded-full bg-[#08255A] px-3 py-2.5 text-center text-xs font-semibold text-white"
            >
              I&apos;m a Candidate
            </Link>
            <Link
              href="/register?role=employer"
              className="rounded-full border border-[#08255A] px-3 py-2.5 text-center text-xs font-semibold text-[#08255A]"
            >
              I&apos;m an Employer
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
