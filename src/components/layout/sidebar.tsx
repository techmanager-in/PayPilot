'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { UserRole } from '@/types/domain.types';

export interface NavItem {
  label: string;
  href: string;
  icon:
    | 'dashboard'
    | 'profile'
    | 'offers'
    | 'talent'
    | 'hires'
    | 'company'
    | 'employees'
    | 'employers'
    | 'audit';
}

const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  employee: [
    { label: 'Dashboard', href: '/employee/dashboard', icon: 'dashboard' },
    { label: 'My Profile', href: '/employee/profile', icon: 'profile' },
    { label: 'Hiring Offers', href: '/employee/offers', icon: 'offers' },
  ],
  employer: [
    { label: 'Dashboard', href: '/employer/dashboard', icon: 'dashboard' },
    { label: 'Discover Talent', href: '/employer/talent', icon: 'talent' },
    { label: 'Hires & Offers', href: '/employer/hires', icon: 'hires' },
    { label: 'Company Profile', href: '/employer/company', icon: 'company' },
  ],
  admin: [
    { label: 'Overview', href: '/admin/dashboard', icon: 'dashboard' },
    { label: 'Employees', href: '/admin/employees', icon: 'employees' },
    { label: 'Employers', href: '/admin/employers', icon: 'employers' },
    { label: 'Global Hires', href: '/admin/hires', icon: 'hires' },
    { label: 'Audit Logs', href: '/admin/audit-logs', icon: 'audit' },
  ],
};

function renderIcon(icon: NavItem['icon']) {
  const cls = 'h-4 w-4 shrink-0';
  switch (icon) {
    case 'dashboard':
      return <LayoutDashboard className={cls} />;
    case 'profile':
      return <UserCheck className={cls} />;
    case 'offers':
      return <FileText className={cls} />;
    case 'talent':
      return <Search className={cls} />;
    case 'hires':
      return <BriefcaseBusiness className={cls} />;
    case 'company':
      return <Building2 className={cls} />;
    case 'employees':
      return <Users className={cls} />;
    case 'employers':
      return <Building2 className={cls} />;
    case 'audit':
      return <ClipboardList className={cls} />;
  }
}

export interface SidebarProps {
  role: UserRole;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ role, mobileOpen, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const items = NAV_BY_ROLE[role];

  const navContent = (
    <div className="flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <BriefcaseBusiness className="h-4 w-4" />
          </div>
          <span className="text-base font-bold tracking-tight text-slate-900">
            PayPilot
          </span>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-md p-1 text-slate-500 hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 py-3">
        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
          <ShieldCheck className="h-4 w-4 text-indigo-600" />
          <span>{role} Portal</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Portal Navigation">
        {items.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              )}
            >
              {renderIcon(item.icon)}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-[80vw]">{navContent}</aside>
        </div>
      )}
    </>
  );
}
