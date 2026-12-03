'use client';

import { Menu } from 'lucide-react';
import { UserMenu } from '@/components/layout/user-menu';
import type { UserRole } from '@/types/domain.types';

export interface TopbarProps {
  title: string;
  email: string;
  role: UserRole;
  onOpenMobileMenu: () => void;
}

export function Topbar({
  title,
  email,
  role,
  onOpenMobileMenu,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
          {title}
        </h1>
      </div>

      <UserMenu email={email} role={role} />
    </header>
  );
}
