'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, FileSignature, ShieldAlert } from 'lucide-react';
import { submitEmploymentAgreementAction } from '@/actions/agreement.actions';
import { PENDING_AGREEMENT_STORAGE_KEY } from '@/components/employee/employment-agreement-view';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { toast } from '@/components/ui/toaster';

export interface AgreementRequiredModalProps {
  hasSignedAgreement: boolean;
  userEmail: string;
}

export function AgreementRequiredModal({
  hasSignedAgreement,
  userEmail,
}: AgreementRequiredModalProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [dismissed, setDismissed] = React.useState(false);
  const [syncingPending, setSyncingPending] = React.useState(false);

  // If the employee signed right after /register before confirming email,
  // auto-sync that captured signature once they enter the portal signed in.
  React.useEffect(() => {
    if (hasSignedAgreement || syncingPending) return;
    try {
      const raw = localStorage.getItem(PENDING_AGREEMENT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        email?: string;
        employee_name?: string;
        father_name?: string;
        employee_address?: string;
        signature_place?: string;
        signature_svg?: string;
        accepted_terms?: boolean;
      };
      if (
        parsed.email &&
        parsed.email.toLowerCase() !== userEmail.trim().toLowerCase()
      ) {
        return;
      }
      if (
        parsed.employee_name &&
        parsed.father_name &&
        parsed.employee_address &&
        parsed.signature_place &&
        parsed.signature_svg &&
        parsed.accepted_terms === true
      ) {
        setSyncingPending(true);
        void submitEmploymentAgreementAction({
          employee_name: parsed.employee_name,
          father_name: parsed.father_name,
          employee_address: parsed.employee_address,
          signature_place: parsed.signature_place,
          signature_svg: parsed.signature_svg,
          accepted_terms: true,
        }).then((res) => {
          if (res.success) {
            localStorage.removeItem(PENDING_AGREEMENT_STORAGE_KEY);
            toast.success('Your signed Employment Agreement is now verified.');
            router.refresh();
          } else {
            setSyncingPending(false);
          }
        });
      }
    } catch {
      // Ignore malformed storage
    }
  }, [hasSignedAgreement, router, syncingPending, userEmail]);

  const isAgreementPage =
    pathname === '/employee/agreement' || pathname === '/employment-agreement';

  if (hasSignedAgreement || isAgreementPage) {
    return null;
  }

  return (
    <Dialog
      open={!dismissed}
      onClose={() => setDismissed(true)}
      title="Employment Terms & E-Signature Required"
      description="Action required for new People Pilot employee accounts"
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            Before proceeding with deployments or job matching, you must review
            our <strong>Employment Agreement (Terms &amp; Conditions)</strong>{' '}
            and complete your <strong>e-signature</strong> at the bottom of the
            document.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setDismissed(true)}
          >
            Later
          </Button>
          <Button
            type="button"
            className="bg-[#08255A] text-white hover:bg-[#10347A]"
            onClick={() => router.push('/employee/agreement')}
          >
            <FileSignature className="h-4 w-4" aria-hidden="true" />
            <span>Accept Terms &amp; E-Sign</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
