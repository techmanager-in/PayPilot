-- People Pilot: Employment Agreement acceptance & e-signature storage

CREATE TABLE IF NOT EXISTS public.employment_agreements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid NOT NULL UNIQUE REFERENCES public.employee_profiles(id) ON DELETE CASCADE,
  employee_name text NOT NULL,
  father_name text NOT NULL,
  employee_address text NOT NULL,
  signature_place text NOT NULL,
  signature_svg text NOT NULL,
  agreement_version text NOT NULL DEFAULT 'v1.0',
  accepted_terms boolean NOT NULL DEFAULT true CHECK (accepted_terms = true),
  signed_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_employment_agreements_signed_at
  ON public.employment_agreements (signed_at DESC);

DROP TRIGGER IF EXISTS trg_employment_agreements_updated_at ON public.employment_agreements;
CREATE TRIGGER trg_employment_agreements_updated_at
  BEFORE UPDATE ON public.employment_agreements
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.employment_agreements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "employment_agreements_select_own_or_admin" ON public.employment_agreements;
CREATE POLICY "employment_agreements_select_own_or_admin"
  ON public.employment_agreements
  FOR SELECT
  TO authenticated
  USING (employee_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "employment_agreements_insert_own" ON public.employment_agreements;
CREATE POLICY "employment_agreements_insert_own"
  ON public.employment_agreements
  FOR INSERT
  TO authenticated
  WITH CHECK (
    employee_id = auth.uid()
    AND public.current_user_role() = 'employee'
    AND public.is_active_user()
  );

DROP POLICY IF EXISTS "employment_agreements_update_own" ON public.employment_agreements;
CREATE POLICY "employment_agreements_update_own"
  ON public.employment_agreements
  FOR UPDATE
  TO authenticated
  USING (
    employee_id = auth.uid()
    AND public.current_user_role() = 'employee'
    AND public.is_active_user()
  )
  WITH CHECK (
    employee_id = auth.uid()
    AND public.current_user_role() = 'employee'
    AND public.is_active_user()
  );

GRANT SELECT, INSERT, UPDATE ON public.employment_agreements TO authenticated;
GRANT ALL ON public.employment_agreements TO service_role;
