'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';
import { createHiringRequestAction } from '@/actions/employer.actions';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/toaster';
import type { ContractType } from '@/types/domain.types';

export interface HireRequestModalProps {
  employeeId: string;
  employeeName: string;
  defaultCurrency?: string;
  disabled?: boolean;
}

export function HireRequestModal({
  employeeId,
  employeeName,
  defaultCurrency = 'INR',
  disabled = false,
}: HireRequestModalProps) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [jobTitle, setJobTitle] = React.useState('');
  const [contractType, setContractType] =
    React.useState<ContractType>('full_time');
  const [offeredCompensation, setOfferedCompensation] = React.useState('');
  const [currency, setCurrency] = React.useState<'INR' | 'USD' | 'EUR' | 'GBP'>(
    (['INR', 'USD', 'EUR', 'GBP'].includes(defaultCurrency)
      ? defaultCurrency
      : 'INR') as 'INR' | 'USD' | 'EUR' | 'GBP'
  );
  const [message, setMessage] = React.useState('');
  const [isPending, startTransition] = React.useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      const result = await createHiringRequestAction({
        employee_id: employeeId,
        job_title: jobTitle,
        contract_type: contractType,
        offered_compensation: Number(offeredCompensation),
        currency,
        message,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(`Hiring request sent to ${employeeName}.`);
      setOpen(false);
      setJobTitle('');
      setOfferedCompensation('');
      setMessage('');
      router.refresh();
    });
  };

  return (
    <>
      <Button disabled={disabled} onClick={() => setOpen(true)}>
        <Send className="h-4 w-4" />
        <span>Send Hiring Request</span>
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={`Send Hiring Request to ${employeeName}`}
        description="Specify role details, contract type, and compensation."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="job_title"
              className="block text-sm font-medium text-slate-700"
            >
              Role / Job Title
            </label>
            <Input
              id="job_title"
              required
              placeholder="Staff Backend Engineer"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="contract_type"
                className="block text-sm font-medium text-slate-700"
              >
                Contract Type
              </label>
              <Select
                id="contract_type"
                value={contractType}
                onChange={(e) =>
                  setContractType(e.target.value as ContractType)
                }
              >
                <option value="full_time">Full-Time</option>
                <option value="part_time">Part-Time</option>
                <option value="contract">Contract</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="offered_compensation"
                className="block text-sm font-medium text-slate-700"
              >
                Compensation
              </label>
              <Input
                id="offered_compensation"
                type="number"
                required
                min={1}
                placeholder="3000000"
                value={offeredCompensation}
                onChange={(e) => setOfferedCompensation(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="offer_currency"
                className="block text-sm font-medium text-slate-700"
              >
                Currency
              </label>
              <Select
                id="offer_currency"
                value={currency}
                onChange={(e) =>
                  setCurrency(
                    e.target.value as 'INR' | 'USD' | 'EUR' | 'GBP'
                  )
                }
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="offer_message"
              className="block text-sm font-medium text-slate-700"
            >
              Message to Candidate (optional)
            </label>
            <Textarea
              id="offer_message"
              rows={3}
              placeholder="Share team context, start timeline, and key responsibilities..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isPending}>
              Send Offer
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
