'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/brand-logo';
import { cn } from '@/lib/utils/cn';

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

const PRIMARY_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
];

const TRAILING_LINKS = [
  { label: 'For Employers', href: '/for-employers' },
  { label: 'For Candidates', href: '/for-candidates' },
  { label: 'Career Insights', href: '/career-insights' },
  { label: 'Contact Us', href: '/contact' },
];

export interface SiteHeaderProps {
  dashboardHref: string | null;
}

export function SiteHeader({ dashboardHref }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [desktopIndustriesOpen, setDesktopIndustriesOpen] =
    React.useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLLIElement>(null);

  React.useEffect(() => {
    setMobileOpen(false);
    setDesktopIndustriesOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!desktopIndustriesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopIndustriesOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopIndustriesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [desktopIndustriesOpen]);

  const isCurrent = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  const isIndustriesActive = pathname.startsWith('/industries');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="border-b border-slate-100 bg-[#0A2259] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="truncate font-medium text-blue-100">
            People Pilot — Specialist Optical &amp; Multi-Industry Recruitment
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href="/industries/optical-eyewear"
              className="hidden text-sky-300 transition-colors hover:text-white sm:inline"
            >
              Optical Division
            </Link>
            {dashboardHref ? (
              <Link
                href={dashboardHref}
                className="font-semibold text-white hover:text-sky-200"
              >
                Open Dashboard &rarr;
              </Link>
            ) : (
              <Link
                href="/login"
                className="font-semibold text-white hover:text-sky-200"
              >
                Portal Login &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandLogo size="sm" />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1 text-[13px] font-medium text-slate-700">
            {PRIMARY_LINKS.map((item) => {
              const active = isCurrent(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                      active
                        ? 'bg-blue-50 font-semibold text-[#0A2259]'
                        : 'hover:bg-slate-100 hover:text-[#0A2259]'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            <li
              ref={dropdownRef}
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') setDesktopIndustriesOpen(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'touch') setDesktopIndustriesOpen(false);
              }}
              onBlur={(e) => {
                if (
                  e.relatedTarget &&
                  !dropdownRef.current?.contains(e.relatedTarget as Node)
                ) {
                  setDesktopIndustriesOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={desktopIndustriesOpen}
                aria-controls="desktop-industries-submenu"
                onClick={() => setDesktopIndustriesOpen((prev) => !prev)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors cursor-pointer',
                  isIndustriesActive
                    ? 'bg-blue-50 font-semibold text-[#0A2259]'
                    : 'hover:bg-slate-100 hover:text-[#0A2259]'
                )}
              >
                <span>Industries</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-3.5 w-3.5 transition-transform',
                    desktopIndustriesOpen && 'rotate-180'
                  )}
                />
              </button>

              {desktopIndustriesOpen && (
                <div
                  id="desktop-industries-submenu"
                  className="absolute left-0 top-full pt-2"
                >
                  <ul className="w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                    {INDUSTRY_SUBITEMS.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          aria-current={isCurrent(sub.href) ? 'page' : undefined}
                          className={cn(
                            'block rounded-xl px-3 py-2.5 transition-colors',
                            isCurrent(sub.href)
                              ? 'bg-blue-50 text-[#0A2259]'
                              : 'hover:bg-slate-50'
                          )}
                        >
                          <span className="block text-sm font-semibold text-[#0A2259]">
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

            {TRAILING_LINKS.map((item) => {
              const active = isCurrent(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center rounded-lg px-2.5 py-2 whitespace-nowrap transition-colors',
                      active
                        ? 'bg-blue-50 font-semibold text-[#0A2259]'
                        : 'hover:bg-slate-100 hover:text-[#0A2259]'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/for-employers"
            className="hidden rounded-lg border border-[#0A2259] px-3.5 py-2 text-xs font-semibold text-[#0A2259] whitespace-nowrap transition-colors hover:bg-blue-50 sm:inline-flex"
          >
            Hire Talent
          </Link>
          <Link
            href="/register?role=employee"
            className="hidden items-center gap-1.5 rounded-lg bg-[#0A2259] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shadow-xs transition-colors hover:bg-[#143782] sm:inline-flex"
          >
            <span>Submit Your CV</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
            {PRIMARY_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-3 py-2',
                    isCurrent(item.href)
                      ? 'bg-blue-50 font-semibold text-[#0A2259]'
                      : 'hover:bg-slate-100'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            <li>
              <button
                type="button"
                aria-expanded={mobileIndustriesOpen}
                aria-controls="mobile-industries-submenu"
                onClick={() => setMobileIndustriesOpen((p) => !p)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-slate-100 cursor-pointer"
              >
                <span
                  className={
                    isIndustriesActive
                      ? 'font-semibold text-[#0A2259]'
                      : undefined
                  }
                >
                  Industries
                </span>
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
                        aria-current={isCurrent(sub.href) ? 'page' : undefined}
                        className={cn(
                          'block rounded-lg px-3 py-1.5 text-sm',
                          isCurrent(sub.href)
                            ? 'font-semibold text-[#0A2259]'
                            : 'text-slate-600 hover:bg-slate-50'
                        )}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {TRAILING_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-3 py-2',
                    isCurrent(item.href)
                      ? 'bg-blue-50 font-semibold text-[#0A2259]'
                      : 'hover:bg-slate-100'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            <Link
              href="/for-employers"
              className="rounded-lg border border-[#0A2259] px-3 py-2.5 text-center text-xs font-semibold text-[#0A2259]"
            >
              Hire Talent
            </Link>
            <Link
              href="/register?role=employee"
              className="rounded-lg bg-[#0A2259] px-3 py-2.5 text-center text-xs font-semibold text-white"
            >
              Submit Your CV
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
