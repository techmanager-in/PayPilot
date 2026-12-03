'use client';

import { LogOut } from 'lucide-react';
import { signOutAction } from '@/actions/auth.actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { UserRole } from '@/types/domain.types';

export interface UserMenuProps {
  email: string;
  role: UserRole;
}

export function UserMenu({ email, role }: UserMenuProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-sm font-medium text-slate-900 leading-none">
          {email}
        </p>
        <div className="mt-1 flex justify-end">
          <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
            {role}
          </Badge>
        </div>
      </div>

      <form action={signOutAction}>
        <Button type="submit" variant="outline" size="sm">
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </Button>
      </form>
    </div>
  );
}
