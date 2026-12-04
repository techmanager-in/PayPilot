-- People Pilot Local Development Seed & Admin Promotion Guide
-- ---------------------------------------------------------------------------
-- 1. Promoting your first Admin account (run in Supabase SQL Editor after signup):
--    Register a normal account via /register first, then run:
--
--    UPDATE public.profiles
--    SET role = 'admin', account_status = 'active'
--    WHERE email = 'admin@peoplepilot.example';
--
-- 2. Optional local dev sample data (safe when auth.users contains matching UUIDs):
--    In local Supabase dev (`supabase start`), you can seed auth.users directly
--    or register two test accounts (1 employee, 1 employer) and enrich them below.

DO $$
DECLARE
  v_employee_id uuid;
  v_employer_id uuid;
BEGIN
  SELECT id INTO v_employee_id
  FROM public.profiles
  WHERE role = 'employee'
  ORDER BY created_at ASC
  LIMIT 1;

  SELECT id INTO v_employer_id
  FROM public.profiles
  WHERE role = 'employer'
  ORDER BY created_at ASC
  LIMIT 1;

  IF v_employee_id IS NOT NULL THEN
    UPDATE public.employee_profiles
    SET
      full_name = coalesce(nullif(full_name, ''), 'Aarav Sharma'),
      phone = coalesce(phone, '+91 98765 43210'),
      age = coalesce(age, 28),
      industry = coalesce(industry, 'IT & Software'),
      past_experience = coalesce(past_experience, 'Led full-stack platform development at a Series B SaaS startup; built payment APIs and internal recruitment tools.'),
      headline = coalesce(headline, 'Senior Full-Stack Engineer (TypeScript & Next.js)'),
      bio = coalesce(bio, '7+ years building multi-tenant SaaS platforms, fintech ledgers, and high-throughput APIs.'),
      skills = CASE WHEN cardinality(skills) = 0 THEN ARRAY['TypeScript', 'Next.js', 'PostgreSQL', 'Supabase', 'Node.js'] ELSE skills END,
      experience_years = GREATEST(experience_years, 6),
      expected_salary = coalesce(expected_salary, 1200000),
      location = coalesce(location, 'Bengaluru, India'),
      availability_status = 'available'
    WHERE id = v_employee_id;
  END IF;

  IF v_employer_id IS NOT NULL THEN
    UPDATE public.employer_profiles
    SET
      company_name = coalesce(nullif(company_name, ''), 'FinScale Technologies'),
      contact_name = coalesce(nullif(contact_name, ''), 'Priya Nair'),
      industry = coalesce(industry, 'Fintech & Payments'),
      company_size = coalesce(company_size, '51-200'),
      location = coalesce(location, 'Mumbai, India'),
      website_url = coalesce(website_url, 'https://finscale.example.com')
    WHERE id = v_employer_id;
  END IF;

  IF v_employee_id IS NOT NULL AND v_employer_id IS NOT NULL THEN
    INSERT INTO public.hiring_requests (
      employer_id,
      employee_id,
      job_title,
      contract_type,
      offered_compensation,
      currency,
      message,
      status
    )
    SELECT
      v_employer_id,
      v_employee_id,
      'Staff Platform Engineer',
      'full_time',
      3200000,
      'INR',
      'We would love to have you lead our core payments dashboard team.',
      'pending'
    WHERE NOT EXISTS (
      SELECT 1 FROM public.hiring_requests
      WHERE employer_id = v_employer_id AND employee_id = v_employee_id
    );
  END IF;
END $$;
