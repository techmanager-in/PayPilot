'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { BellRing, CheckCircle2 } from 'lucide-react';
import { adminNotifyRequirementMatchAction } from '@/actions/messaging.actions';
import { updateRequirementStatusAction } from '@/actions/requirement.actions';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/toaster';

export interface RequirementMatchActionsProps {
  requirementId: string;
  jobTitle: string;
  currentStatus: 'open' | 'matched' | 'closed';
}

export function RequirementMatchActions({
  requirementId,
  jobTitle,
  currentStatus,
}: RequirementMatchActionsProps) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [note, setNote] = React.useState('');
  const [isSending, startSending] = React.useTransition();

  const handleNotifyMatch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startSending(async () => {
      const result = await adminNotifyRequirementMatchAction({
        requirement_id: requirementId,
        note,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        `Match notification & message sent (${result.data.matchedCount} candidate(s) matched).`
      );
      setOpen(false);
      setNote('');
      router.refresh();
    });
  };

  const handleClose = async () => {
    const result = await updateRequirementStatusAction({
      requirement_id: requirementId,
      status: currentStatus === 'closed' ? 'open' : 'closed',
    });
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(
      `Requirement marked as ${result.data.status}.`
    );
    router.refresh();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        size="sm"
        className="bg-[#0F2B5B] hover:bg-[#173b7a]"
        onClick={() => setOpen(true)}
      >
        <BellRing className="h-3.5 w-3.5" />
        <span>Notify Match &amp; Message</span>
      </Button>

      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={handleClose}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        <span>{currentStatus === 'closed' ? 'Reopen' : 'Close'}</span>
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={`Notify Match: ${jobTitle}`}
        description='Send a "Match Found — we will connect you soon" notification and direct message to this employer.'
      >
        <form onSubmit={handleNotifyMatch} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor={`note-${requirementId}`}
              className="block text-sm font-medium text-slate-700"
            >
              Optional Note for Employer
            </label>
            <Textarea
              id={`note-${requirementId}`}
              rows={3}
              placeholder="e.g. We have shortlisted 3 profiles matching your Python & Django criteria and will arrange introductions tomorrow."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#0F2B5B] hover:bg-[#173b7a]"
              isLoading={isSending}
            >
              Send Match Notification
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
