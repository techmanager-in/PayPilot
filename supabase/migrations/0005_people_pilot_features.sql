-- People Pilot: Extended Employee Fields, Job Requirements, Messaging, and Notifications

-- 1. Extend employee_profiles with agency screening fields
ALTER TABLE public.employee_profiles
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS age integer CHECK (age IS NULL OR (age >= 16 AND age <= 100)),
  ADD COLUMN IF NOT EXISTS industry text,
  ADD COLUMN IF NOT EXISTS past_experience text;

CREATE INDEX IF NOT EXISTS idx_employee_profiles_industry
  ON public.employee_profiles (industry);

CREATE INDEX IF NOT EXISTS idx_employee_profiles_age
  ON public.employee_profiles (age);

CREATE INDEX IF NOT EXISTS idx_employee_profiles_expected_salary
  ON public.employee_profiles (expected_salary);

-- 2. Update auth signup trigger to populate extended registration metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  requested_role text;
  safe_role public.user_role;
  fallback_name text;
  meta_full_name text;
  meta_phone text;
  meta_age integer;
  meta_industry text;
  meta_past_experience text;
  meta_experience_years integer;
  meta_expected_salary numeric(12, 2);
  meta_location text;
  meta_skills text[];
  meta_company_name text;
  meta_contact_name text;
  meta_emp_industry text;
BEGIN
  requested_role := lower(trim(coalesce(NEW.raw_user_meta_data ->> 'role', '')));

  IF requested_role = 'employer' THEN
    safe_role := 'employer';
  ELSE
    safe_role := 'employee';
  END IF;

  INSERT INTO public.profiles (id, email, role, account_status)
  VALUES (
    NEW.id,
    coalesce(NEW.email, ''),
    safe_role,
    'active'
  )
  ON CONFLICT (id) DO NOTHING;

  fallback_name := split_part(coalesce(NEW.email, 'User'), '@', 1);

  IF safe_role = 'employer' THEN
    meta_company_name := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'company_name', '')), '');
    meta_contact_name := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'contact_name', '')), '');
    meta_emp_industry := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'industry', '')), '');

    INSERT INTO public.employer_profiles (id, company_name, contact_name, industry)
    VALUES (
      NEW.id,
      coalesce(meta_company_name, fallback_name || ' Co.'),
      coalesce(meta_contact_name, fallback_name),
      meta_emp_industry
    )
    ON CONFLICT (id) DO NOTHING;
  ELSE
    meta_full_name := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'full_name', '')), '');
    meta_phone := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'phone', '')), '');
    meta_industry := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'industry', '')), '');
    meta_past_experience := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'past_experience', '')), '');
    meta_location := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'location', '')), '');

    BEGIN
      meta_age := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'age', '')), '')::integer;
      IF meta_age IS NOT NULL AND (meta_age < 16 OR meta_age > 100) THEN
        meta_age := NULL;
      END IF;
    EXCEPTION WHEN others THEN
      meta_age := NULL;
    END;

    BEGIN
      meta_experience_years := coalesce(nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'experience_years', '')), '')::integer, 0);
      IF meta_experience_years < 0 OR meta_experience_years > 70 THEN
        meta_experience_years := 0;
      END IF;
    EXCEPTION WHEN others THEN
      meta_experience_years := 0;
    END;

    BEGIN
      meta_expected_salary := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'expected_salary', '')), '')::numeric(12, 2);
      IF meta_expected_salary IS NOT NULL AND meta_expected_salary < 0 THEN
        meta_expected_salary := NULL;
      END IF;
    EXCEPTION WHEN others THEN
      meta_expected_salary := NULL;
    END;

    BEGIN
      IF jsonb_typeof(NEW.raw_user_meta_data -> 'skills') = 'array' THEN
        SELECT coalesce(array_agg(trim(value)), '{}')
        INTO meta_skills
        FROM jsonb_array_elements_text(NEW.raw_user_meta_data -> 'skills') AS value
        WHERE length(trim(value)) > 0;
      ELSE
        meta_skills := '{}';
      END IF;
    EXCEPTION WHEN others THEN
      meta_skills := '{}';
    END;

    INSERT INTO public.employee_profiles (
      id,
      full_name,
      phone,
      age,
      industry,
      past_experience,
      experience_years,
      expected_salary,
      location,
      skills
    )
    VALUES (
      NEW.id,
      coalesce(meta_full_name, fallback_name),
      meta_phone,
      meta_age,
      meta_industry,
      meta_past_experience,
      meta_experience_years,
      meta_expected_salary,
      meta_location,
      coalesce(meta_skills, '{}')
    )
    ON CONFLICT (id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

-- 3. Employer Job Requirements table
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'requirement_status') THEN
    CREATE TYPE public.requirement_status AS ENUM ('open', 'matched', 'closed');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.job_requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employer_profiles(id) ON DELETE CASCADE,
  job_title text NOT NULL,
  industry text,
  experience_min integer NOT NULL DEFAULT 0 CHECK (experience_min >= 0 AND experience_min <= 70),
  experience_max integer CHECK (experience_max IS NULL OR (experience_max >= experience_min AND experience_max <= 70)),
  age_min integer CHECK (age_min IS NULL OR (age_min >= 16 AND age_min <= 100)),
  age_max integer CHECK (age_max IS NULL OR (age_max >= age_min AND age_max <= 100)),
  salary_min numeric(12, 2) CHECK (salary_min IS NULL OR salary_min >= 0),
  salary_max numeric(12, 2) CHECK (salary_max IS NULL OR salary_max >= 0),
  currency text NOT NULL DEFAULT 'INR',
  contract_type public.contract_type NOT NULL DEFAULT 'full_time',
  skills_required text[] NOT NULL DEFAULT '{}',
  location text,
  description text,
  status public.requirement_status NOT NULL DEFAULT 'open',
  matched_count integer NOT NULL DEFAULT 0 CHECK (matched_count >= 0),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_job_requirements_employer_created
  ON public.job_requirements (employer_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_job_requirements_status_created
  ON public.job_requirements (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_job_requirements_skills
  ON public.job_requirements USING GIN (skills_required);

DROP TRIGGER IF EXISTS trg_job_requirements_updated_at ON public.job_requirements;
CREATE TRIGGER trg_job_requirements_updated_at
  BEFORE UPDATE ON public.job_requirements
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.job_requirements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Employers can view own job requirements"
  ON public.job_requirements FOR SELECT
  TO authenticated
  USING (employer_id = (SELECT auth.uid()));

CREATE POLICY "Active employers can create job requirements"
  ON public.job_requirements FOR INSERT
  TO authenticated
  WITH CHECK (
    employer_id = (SELECT auth.uid())
    AND public.current_user_role() = 'employer'
    AND public.is_active_user()
  );

CREATE POLICY "Active employers can update own job requirements"
  ON public.job_requirements FOR UPDATE
  TO authenticated
  USING (employer_id = (SELECT auth.uid()) AND public.is_active_user())
  WITH CHECK (employer_id = (SELECT auth.uid()) AND public.is_active_user());

CREATE POLICY "Active employees can view open job requirements"
  ON public.job_requirements FOR SELECT
  TO authenticated
  USING (
    public.current_user_role() = 'employee'
    AND public.is_active_user()
    AND status IN ('open', 'matched')
  );

CREATE POLICY "Admins can view all job requirements"
  ON public.job_requirements FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update all job requirements"
  ON public.job_requirements FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 4. Platform Messages table (Admin <-> Employers / Employees)
CREATE TABLE IF NOT EXISTS public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  recipient_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  requirement_id uuid REFERENCES public.job_requirements(id) ON DELETE SET NULL,
  subject text NOT NULL,
  body text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT chk_distinct_message_parties CHECK (sender_id <> recipient_id)
);

CREATE INDEX IF NOT EXISTS idx_messages_recipient_read_created
  ON public.messages (recipient_id, is_read, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_messages_sender_created
  ON public.messages (sender_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.guard_message_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF public.is_admin() THEN
    RETURN NEW;
  END IF;

  IF NEW.sender_id IS DISTINCT FROM OLD.sender_id
     OR NEW.recipient_id IS DISTINCT FROM OLD.recipient_id
     OR NEW.requirement_id IS DISTINCT FROM OLD.requirement_id
     OR NEW.subject IS DISTINCT FROM OLD.subject
     OR NEW.body IS DISTINCT FROM OLD.body
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Message content cannot be modified' USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_message_updates ON public.messages;
CREATE TRIGGER trg_guard_message_updates
  BEFORE UPDATE ON public.messages
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_message_updates();

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own messages"
  ON public.messages FOR SELECT
  TO authenticated
  USING (
    sender_id = (SELECT auth.uid())
    OR recipient_id = (SELECT auth.uid())
    OR public.is_admin()
  );

CREATE POLICY "Admins and active users can send messages"
  ON public.messages FOR INSERT
  TO authenticated
  WITH CHECK (
    sender_id = (SELECT auth.uid())
    AND public.is_active_user()
    AND (
      public.is_admin()
      OR EXISTS (
        SELECT 1
        FROM public.profiles p
        WHERE p.id = recipient_id
          AND p.role = 'admin'
          AND p.account_status = 'active'
      )
    )
  );

CREATE POLICY "Recipients can mark messages as read"
  ON public.messages FOR UPDATE
  TO authenticated
  USING (recipient_id = (SELECT auth.uid()) AND public.is_active_user())
  WITH CHECK (recipient_id = (SELECT auth.uid()) AND public.is_active_user());

-- 5. Notifications table (Requirement match alerts & message alerts)
CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type text NOT NULL DEFAULT 'info',
  title text NOT NULL,
  body text NOT NULL,
  link_href text,
  related_requirement_id uuid REFERENCES public.job_requirements(id) ON DELETE SET NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_read_created
  ON public.notifications (user_id, is_read, created_at DESC);

CREATE OR REPLACE FUNCTION public.guard_notification_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF public.is_admin() THEN
    RETURN NEW;
  END IF;

  IF NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.type IS DISTINCT FROM OLD.type
     OR NEW.title IS DISTINCT FROM OLD.title
     OR NEW.body IS DISTINCT FROM OLD.body
     OR NEW.link_href IS DISTINCT FROM OLD.link_href
     OR NEW.related_requirement_id IS DISTINCT FROM OLD.related_requirement_id
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Notification fields cannot be modified' USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_notification_updates ON public.notifications;
CREATE TRIGGER trg_guard_notification_updates
  BEFORE UPDATE ON public.notifications
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_notification_updates();

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON public.notifications FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_admin());

CREATE POLICY "Users can create own notifications and admins can notify anyone"
  ON public.notifications FOR INSERT
  TO authenticated
  WITH CHECK (
    public.is_admin()
    OR (user_id = (SELECT auth.uid()) AND public.is_active_user())
  );

CREATE POLICY "Users can mark own notifications read"
  ON public.notifications FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()) AND public.is_active_user())
  WITH CHECK (user_id = (SELECT auth.uid()) AND public.is_active_user());

-- 6. Update Admin Dashboard Metrics RPC to include requirements and messages
DROP FUNCTION IF EXISTS public.get_admin_dashboard_metrics();

CREATE OR REPLACE FUNCTION public.get_admin_dashboard_metrics()
RETURNS TABLE (
  total_employees bigint,
  verified_employees bigint,
  available_employees bigint,
  total_employers bigint,
  verified_employers bigint,
  total_hiring_requests bigint,
  accepted_hires bigint,
  recent_signups_30d bigint,
  total_requirements bigint,
  open_requirements bigint,
  total_messages bigint
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Unauthorized: admin privileges required' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT
    (SELECT count(*) FROM public.employee_profiles)::bigint AS total_employees,
    (SELECT count(*) FROM public.employee_profiles WHERE is_verified = true)::bigint AS verified_employees,
    (SELECT count(*) FROM public.employee_profiles WHERE availability_status IN ('available', 'open_to_offers'))::bigint AS available_employees,
    (SELECT count(*) FROM public.employer_profiles)::bigint AS total_employers,
    (SELECT count(*) FROM public.employer_profiles WHERE is_verified = true)::bigint AS verified_employers,
    (SELECT count(*) FROM public.hiring_requests)::bigint AS total_hiring_requests,
    (SELECT count(*) FROM public.hiring_requests WHERE status IN ('accepted', 'completed'))::bigint AS accepted_hires,
    (SELECT count(*) FROM public.profiles WHERE created_at >= timezone('utc', now()) - interval '30 days')::bigint AS recent_signups_30d,
    (SELECT count(*) FROM public.job_requirements)::bigint AS total_requirements,
    (SELECT count(*) FROM public.job_requirements WHERE status IN ('open', 'matched'))::bigint AS open_requirements,
    (SELECT count(*) FROM public.messages)::bigint AS total_messages;
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_dashboard_metrics() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_admin_dashboard_metrics() TO authenticated;
