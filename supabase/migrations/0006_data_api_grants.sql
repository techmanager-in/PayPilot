-- People Pilot: Explicit Data API Schema & Table Grants (Principle 4)
-- Ensures anon, authenticated, and service_role can reach PostgREST-exposed tables
-- while PostgreSQL RLS continues to enforce row-level and column-level authorization.

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON
  public.profiles,
  public.employee_profiles,
  public.employer_profiles,
  public.hiring_requests,
  public.job_requirements,
  public.messages,
  public.notifications,
  public.admin_audit_logs
TO authenticated;

GRANT EXECUTE ON FUNCTION
  public.is_admin(),
  public.is_active_user(),
  public.current_user_role(),
  public.get_admin_dashboard_metrics()
TO authenticated;

-- Allows /api/health anonymous check against RLS-protected profiles (0 rows visible to anon)
GRANT SELECT (id) ON public.profiles TO anon;
