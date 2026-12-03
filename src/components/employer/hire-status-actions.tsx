'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { updateHiringRequestStatusAction } from '@/actions/employer.actions';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toaster';
import type { HiringStatus } from '@/types/domain.types';

export interface HireStatusActionsProps {
  requestId: string;
  currentStatus: HiringStatus;
}

export function HireStatusActions({
  requestId,
  currentStatus,
}: HireStatusActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  if (currentStatus !== 'pending' && currentStatus !== 'accepted') {
    return <span className="text-xs text-slate-400">No actions</span>;
  }

  const nextStatus: 'withdrawn' | 'completed' =
    currentStatus === 'pending' ? 'withdrawn' : 'completed';

  const handleTransition = () => {
    startTransition(async () => {
      const result = await updateHiringRequestStatusAction({
        request_id: requestId,
        status: nextStatus,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        nextStatus === 'withdrawn'
          ? 'Hiring request withdrawn.'
          : 'Engagement marked as completed.'
      );
      router.refresh();
    });
  };

  return (
    <Button
      size="sm"
      variant={nextStatus === 'withdrawn' ? 'outline' : 'secondary'}
      isLoading={isPending}
      onClick={handleTransition}
    >
      {nextStatus === 'withdrawn' ? 'Withdraw' : 'Mark Completed'}
    </Button>
  );
}
