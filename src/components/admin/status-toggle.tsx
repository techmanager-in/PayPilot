'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  toggleVerificationAction,
  updateAccountStatusAction,
} from '@/actions/admin.actions';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toaster';
import type { AccountStatus } from '@/types/domain.types';

export interface StatusToggleProps {
  targetType: 'employee' | 'employer';
  targetId: string;
  isVerified: boolean;
  accountStatus: AccountStatus;
}

export function StatusToggle({
  targetType,
  targetId,
  isVerified,
  accountStatus,
}: StatusToggleProps) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  const handleToggleVerify = () => {
    startTransition(async () => {
      const result = await toggleVerificationAction({
        targetType,
        targetId,
        isVerified: !isVerified,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        result.data.isVerified ? 'Account verified.' : 'Verification removed.'
      );
      router.refresh();
    });
  };

  const handleToggleSuspend = () => {
    const nextStatus: AccountStatus =
      accountStatus === 'active' ? 'suspended' : 'active';

    startTransition(async () => {
      const result = await updateAccountStatusAction({
        targetUserId: targetId,
        accountStatus: nextStatus,
        targetType,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        nextStatus === 'suspended'
          ? 'Account suspended.'
          : 'Account reactivated.'
      );
      router.refresh();
    });
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        size="sm"
        variant={isVerified ? 'outline' : 'primary'}
        isLoading={isPending}
        onClick={handleToggleVerify}
      >
        {isVerified ? 'Unverify' : 'Verify'}
      </Button>

      <Button
        size="sm"
        variant={accountStatus === 'active' ? 'destructive' : 'secondary'}
        isLoading={isPending}
        onClick={handleToggleSuspend}
      >
        {accountStatus === 'active' ? 'Suspend' : 'Activate'}
      </Button>
    </div>
  );
}
