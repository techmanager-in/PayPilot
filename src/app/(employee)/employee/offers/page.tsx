import { Inbox } from 'lucide-react';
import { OfferCard } from '@/components/employee/offer-card';
import { requireRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import type { HiringRequestWithPartiesDTO } from '@/types/domain.types';

export default async function EmployeeOffersPage() {
  const { user } = await requireRole(['employee']);
  const supabase = await createClient();

  const { data: offers } = await supabase
    .from('hiring_requests')
    .select(
      '*, employer_profiles(id, company_name, contact_name, industry, location, is_verified, logo_path), employee_profiles(id, full_name, headline, skills, location, is_verified, availability_status)'
    )
    .eq('employee_id', user.id)
    .order('created_at', { ascending: false });

  const typedOffers = (offers ?? []) as unknown as HiringRequestWithPartiesDTO[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Incoming Hiring Offers
        </h2>
        <p className="text-sm text-slate-600">
          Review compensation, contract terms, and respond to employer requests.
        </p>
      </div>

      {typedOffers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <Inbox className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            No offers received yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Once employers send you a hiring request, it will appear here for
            your approval.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {typedOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}
    </div>
  );
}
