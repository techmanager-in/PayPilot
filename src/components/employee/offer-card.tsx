'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Check, MapPin, ShieldCheck, X } from 'lucide-react';
import { respondToOfferAction } from '@/actions/employee.actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toast } from '@/components/ui/toaster';
import {
  formatContractType,
  formatCurrency,
  formatDate,
  formatHiringStatus,
  getHiringStatusBadgeVariant,
} from '@/lib/utils/format';
import type { HiringRequestWithPartiesDTO } from '@/types/domain.types';

export interface OfferCardProps {
  offer: HiringRequestWithPartiesDTO;
}

export function OfferCard({ offer }: OfferCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  const handleDecision = (decision: 'accepted' | 'rejected') => {
    startTransition(async () => {
      const result = await respondToOfferAction({
        request_id: offer.id,
        decision,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        decision === 'accepted'
          ? 'Offer accepted! Your availability has been updated to Hired.'
          : 'Offer declined.'
      );
      router.refresh();
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle>{offer.job_title}</CardTitle>
              <Badge variant={getHiringStatusBadgeVariant(offer.status)}>
                {formatHiringStatus(offer.status)}
              </Badge>
            </div>
            <CardDescription className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <Building2 className="h-3.5 w-3.5 text-slate-400" />
                {offer.employer_profiles?.company_name ?? 'Employer'}
                {offer.employer_profiles?.is_verified && (
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-emerald-600"
                    aria-label="Verified Employer"
                  />
                )}
              </span>
              {offer.employer_profiles?.location && (
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {offer.employer_profiles.location}
                </span>
              )}
              <span className="text-slate-400">
                Received {formatDate(offer.created_at)}
              </span>
            </CardDescription>
          </div>

          <div className="text-right">
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(offer.offered_compensation, offer.currency)}
            </p>
            <p className="text-xs font-medium text-slate-500">
              {formatContractType(offer.contract_type)}
            </p>
          </div>
        </div>
      </CardHeader>

      {offer.message && (
        <CardContent>
          <div className="rounded-lg bg-slate-50 p-3.5 text-sm text-slate-700">
            {offer.message}
          </div>
        </CardContent>
      )}

      {offer.status === 'pending' && (
        <CardFooter className="justify-end gap-2.5 border-t border-slate-100 pt-4">
          <Button
            variant="outline"
            size="sm"
            isLoading={isPending}
            onClick={() => handleDecision('rejected')}
          >
            <X className="h-4 w-4" />
            Decline
          </Button>
          <Button
            variant="primary"
            size="sm"
            isLoading={isPending}
            onClick={() => handleDecision('accepted')}
          >
            <Check className="h-4 w-4" />
            Accept Offer
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
