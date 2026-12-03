-- PayPilot Phase 2: Auth Signup Trigger (Blocks Self-Registered Admins)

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
  meta_company_name text;
  meta_contact_name text;
BEGIN
  requested_role := lower(trim(coalesce(NEW.raw_user_meta_data ->> 'role', '')));

  -- Strictly sanitize role from signup metadata: ONLY 'employee' or 'employer' allowed.
  -- Any unexpected value (including 'admin' or empty) defaults to 'employee'.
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

    INSERT INTO public.employer_profiles (id, company_name, contact_name)
    VALUES (
      NEW.id,
      coalesce(meta_company_name, fallback_name || ' Co.'),
      coalesce(meta_contact_name, fallback_name)
    )
    ON CONFLICT (id) DO NOTHING;
  ELSE
    meta_full_name := nullif(trim(coalesce(NEW.raw_user_meta_data ->> 'full_name', '')), '');

    INSERT INTO public.employee_profiles (id, full_name)
    VALUES (
      NEW.id,
      coalesce(meta_full_name, fallback_name)
    )
    ON CONFLICT (id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
