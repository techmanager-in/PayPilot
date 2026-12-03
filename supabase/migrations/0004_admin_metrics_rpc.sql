-- PayPilot Phase 2: Single-Query Admin Dashboard Metrics RPC

CREATE OR REPLACE FUNCTION public.get_admin_dashboard_metrics()
RETURNS TABLE (
  total_employees bigint,
  verified_employees bigint,
  available_employees bigint,
  total_employers bigint,
  verified_employers bigint,
  total_hiring_requests bigint,
  accepted_hires bigint,
  recent_signups_30d bigint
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
    (SELECT count(*) FROM public.profiles WHERE created_at >= timezone('utc', now()) - interval '30 days')::bigint AS recent_signups_30d;
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_dashboard_metrics() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_admin_dashboard_metrics() TO authenticated;
