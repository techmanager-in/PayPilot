-- People Pilot: Allow trusted server service_role and SQL admin roles in column-protection triggers
-- Uses SECURITY INVOKER so current_user reflects the true Postgres session role
-- ('service_role' for Supabase Admin API/sb_secret_, 'postgres'/'supabase_admin' for SQL Editor).

CREATE OR REPLACE FUNCTION public.is_privileged_db_role()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT current_user IN ('postgres', 'supabase_admin', 'service_role')
      OR public.is_admin();
$$;

CREATE OR REPLACE FUNCTION public.guard_profile_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_privileged_db_role() THEN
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

CREATE OR REPLACE FUNCTION public.guard_verification_flag()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_privileged_db_role() AND NEW.is_verified IS DISTINCT FROM OLD.is_verified THEN
    RAISE EXCEPTION 'Only administrators may modify verification status' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.guard_hiring_request_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF public.is_privileged_db_role() THEN
    RETURN NEW;
  END IF;

  IF NEW.employer_id IS DISTINCT FROM OLD.employer_id
     OR NEW.employee_id IS DISTINCT FROM OLD.employee_id
     OR NEW.job_title IS DISTINCT FROM OLD.job_title
     OR NEW.contract_type IS DISTINCT FROM OLD.contract_type
     OR NEW.offered_compensation IS DISTINCT FROM OLD.offered_compensation
     OR NEW.currency IS DISTINCT FROM OLD.currency THEN
    RAISE EXCEPTION 'Hiring request terms cannot be altered after creation' USING ERRCODE = '42501';
  END IF;

  IF (SELECT auth.uid()) = OLD.employee_id THEN
    IF OLD.status <> 'pending' OR NEW.status NOT IN ('accepted', 'rejected') THEN
      RAISE EXCEPTION 'Employees may only accept or reject pending requests' USING ERRCODE = '42501';
    END IF;
  ELSIF (SELECT auth.uid()) = OLD.employer_id THEN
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

CREATE OR REPLACE FUNCTION public.guard_message_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF public.is_privileged_db_role() THEN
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

CREATE OR REPLACE FUNCTION public.guard_notification_updates()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF public.is_privileged_db_role() THEN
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

GRANT EXECUTE ON FUNCTION public.is_privileged_db_role() TO authenticated, service_role;
