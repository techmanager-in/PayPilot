-- PayPilot Phase 2: Security Helpers, Column Protection Triggers, Strict RLS & Private Storage Policies

-- 1. SECURITY DEFINER helpers (prevent RLS recursion on public.profiles)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
      AND account_status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_active_user()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND account_status = 'active'
  );
$$;

CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS public.user_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role
  FROM public.profiles
  WHERE id = auth.uid()
  LIMIT 1;
$$;

-- 2. Column-level protection triggers so non-admins cannot tamper with privileged fields
CREATE OR REPLACE FUNCTION public.guard_profile_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      RAISE EXCEPTION 'Only administrators may modify profile roles' USING ERRCODE = '42501';
    END IF;
    IF NEW.account_status IS DISTINCT FROM OLD.account_status THEN
      RAISE EXCEPTION 'Only administrators may modify account status' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_guard_profile_updates
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_profile_updates();

CREATE OR REPLACE FUNCTION public.guard_verification_flag()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() AND NEW.is_verified IS DISTINCT FROM OLD.is_verified THEN
    RAISE EXCEPTION 'Only administrators may modify verification status' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_guard_employee_verification
  BEFORE UPDATE ON public.employee_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_verification_flag();

CREATE TRIGGER trg_guard_employer_verification
  BEFORE UPDATE ON public.employer_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_verification_flag();

CREATE OR REPLACE FUNCTION public.guard_hiring_request_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF public.is_admin() THEN
    RETURN NEW;
  END IF;

  -- Immutable parties & terms once created
  IF NEW.employer_id IS DISTINCT FROM OLD.employer_id
     OR NEW.employee_id IS DISTINCT FROM OLD.employee_id
     OR NEW.job_title IS DISTINCT FROM OLD.job_title
     OR NEW.contract_type IS DISTINCT FROM OLD.contract_type
     OR NEW.offered_compensation IS DISTINCT FROM OLD.offered_compensation
     OR NEW.currency IS DISTINCT FROM OLD.currency THEN
    RAISE EXCEPTION 'Hiring request terms cannot be altered after creation' USING ERRCODE = '42501';
  END IF;

  IF auth.uid() = OLD.employee_id THEN
    IF OLD.status <> 'pending' OR NEW.status NOT IN ('accepted', 'rejected') THEN
      RAISE EXCEPTION 'Employees may only accept or reject pending requests' USING ERRCODE = '42501';
    END IF;
  ELSIF auth.uid() = OLD.employer_id THEN
    IF NOT (
      (OLD.status = 'pending' AND NEW.status = 'withdrawn')
      OR (OLD.status = 'accepted' AND NEW.status = 'completed')
    ) THEN
      RAISE EXCEPTION 'Invalid employer status transition' USING ERRCODE = '42501';
    END IF;
  ELSE
    RAISE EXCEPTION 'Unauthorized hiring request update' USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_guard_hiring_request_updates
  BEFORE UPDATE ON public.hiring_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_hiring_request_updates();

-- 3. Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hiring_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update all profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Employee profiles policies
CREATE POLICY "Employees can view own profile"
  ON public.employee_profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Employees can update own profile"
  ON public.employee_profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid() AND public.is_active_user())
  WITH CHECK (id = auth.uid() AND public.is_active_user());

CREATE POLICY "Active employers can view discoverable employees"
  ON public.employee_profiles FOR SELECT
  TO authenticated
  USING (
    public.current_user_role() = 'employer'
    AND public.is_active_user()
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = employee_profiles.id
        AND p.account_status = 'active'
    )
    AND (
      employee_profiles.availability_status <> 'unavailable'
      OR EXISTS (
        SELECT 1 FROM public.hiring_requests hr
        WHERE hr.employee_id = employee_profiles.id
          AND hr.employer_id = auth.uid()
      )
    )
  );

CREATE POLICY "Admins can view all employee profiles"
  ON public.employee_profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update all employee profiles"
  ON public.employee_profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Employer profiles policies
CREATE POLICY "Employers can view own profile"
  ON public.employer_profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Employers can update own profile"
  ON public.employer_profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid() AND public.is_active_user())
  WITH CHECK (id = auth.uid() AND public.is_active_user());

CREATE POLICY "Employees can view employers with hiring requests"
  ON public.employer_profiles FOR SELECT
  TO authenticated
  USING (
    public.current_user_role() = 'employee'
    AND EXISTS (
      SELECT 1 FROM public.hiring_requests hr
      WHERE hr.employer_id = employer_profiles.id
        AND hr.employee_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all employer profiles"
  ON public.employer_profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update all employer profiles"
  ON public.employer_profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Hiring requests policies
CREATE POLICY "Employers can view own hiring requests"
  ON public.hiring_requests FOR SELECT
  TO authenticated
  USING (employer_id = auth.uid());

CREATE POLICY "Employees can view own hiring requests"
  ON public.hiring_requests FOR SELECT
  TO authenticated
  USING (employee_id = auth.uid());

CREATE POLICY "Active employers can create hiring requests"
  ON public.hiring_requests FOR INSERT
  TO authenticated
  WITH CHECK (
    employer_id = auth.uid()
    AND public.current_user_role() = 'employer'
    AND public.is_active_user()
    AND status = 'pending'
    AND EXISTS (
      SELECT 1
      FROM public.profiles p
      JOIN public.employee_profiles ep ON ep.id = p.id
      WHERE p.id = employee_id
        AND p.role = 'employee'
        AND p.account_status = 'active'
        AND ep.availability_status IN ('available', 'open_to_offers')
    )
  );

CREATE POLICY "Active employers can update own hiring requests"
  ON public.hiring_requests FOR UPDATE
  TO authenticated
  USING (employer_id = auth.uid() AND public.is_active_user())
  WITH CHECK (employer_id = auth.uid() AND public.is_active_user());

CREATE POLICY "Active employees can respond to own hiring requests"
  ON public.hiring_requests FOR UPDATE
  TO authenticated
  USING (employee_id = auth.uid() AND public.is_active_user())
  WITH CHECK (employee_id = auth.uid() AND public.is_active_user());

CREATE POLICY "Admins can view all hiring requests"
  ON public.hiring_requests FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- Admin audit logs policies (append-only for admins)
CREATE POLICY "Admins can view audit logs"
  ON public.admin_audit_logs FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can insert audit logs"
  ON public.admin_audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin() AND admin_id = auth.uid());

-- 4. Private Storage Buckets & RLS Policies
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'resumes',
    'resumes',
    false,
    5242880,
    ARRAY['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  ),
  (
    'avatars',
    'avatars',
    false,
    2097152,
    ARRAY['image/png', 'image/jpeg', 'image/webp']
  )
ON CONFLICT (id) DO NOTHING;

-- Storage RLS for resumes
CREATE POLICY "Users can manage own resume files"
  ON storage.objects FOR ALL
  TO authenticated
  USING (
    bucket_id = 'resumes'
    AND (storage.foldername(name))[1] = auth.uid()::text
  )
  WITH CHECK (
    bucket_id = 'resumes'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Active employers can read discoverable employee resumes"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'resumes'
    AND public.current_user_role() = 'employer'
    AND public.is_active_user()
    AND EXISTS (
      SELECT 1
      FROM public.employee_profiles ep
      JOIN public.profiles p ON p.id = ep.id
      WHERE ep.id::text = (storage.foldername(name))[1]
        AND p.account_status = 'active'
        AND ep.availability_status <> 'unavailable'
    )
  );

CREATE POLICY "Admins can read all resumes"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'resumes' AND public.is_admin());

-- Storage RLS for avatars/company logos
CREATE POLICY "Users can manage own avatar files"
  ON storage.objects FOR ALL
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  )
  WITH CHECK (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Authenticated active users can read avatars via signed URLs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (public.is_active_user() OR public.is_admin())
  );
