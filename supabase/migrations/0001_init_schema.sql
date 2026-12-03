-- PayPilot Phase 2: Initial Schema, Enums, Indexes, and updated_at Triggers

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
CREATE TYPE public.user_role AS ENUM ('employee', 'employer', 'admin');
CREATE TYPE public.account_status AS ENUM ('active', 'suspended');
CREATE TYPE public.availability_status AS ENUM (
  'available',
  'open_to_offers',
  'hired',
  'unavailable'
);
CREATE TYPE public.contract_type AS ENUM ('full_time', 'part_time', 'contract');
CREATE TYPE public.hiring_status AS ENUM (
  'pending',
  'accepted',
  'rejected',
  'withdrawn',
  'completed'
);

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

-- Core profiles table (single source of truth for RBAC)
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role public.user_role NOT NULL DEFAULT 'employee',
  account_status public.account_status NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX idx_profiles_role_status
  ON public.profiles (role, account_status);

CREATE INDEX idx_profiles_created_at
  ON public.profiles (created_at DESC);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Employee profiles
CREATE TABLE public.employee_profiles (
  id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  headline text,
  bio text,
  skills text[] NOT NULL DEFAULT '{}',
  experience_years integer NOT NULL DEFAULT 0 CHECK (experience_years >= 0 AND experience_years <= 70),
  expected_salary numeric(12, 2) CHECK (expected_salary IS NULL OR expected_salary >= 0),
  currency text NOT NULL DEFAULT 'INR',
  availability_status public.availability_status NOT NULL DEFAULT 'available',
  location text,
  resume_path text,
  is_verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX idx_employee_profiles_skills
  ON public.employee_profiles USING GIN (skills);

CREATE INDEX idx_employee_profiles_availability_verified
  ON public.employee_profiles (availability_status, is_verified);

CREATE INDEX idx_employee_profiles_experience
  ON public.employee_profiles (experience_years);

CREATE TRIGGER trg_employee_profiles_updated_at
  BEFORE UPDATE ON public.employee_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Employer profiles
CREATE TABLE public.employer_profiles (
  id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name text NOT NULL DEFAULT '',
  contact_name text NOT NULL DEFAULT '',
  website_url text,
  industry text,
  company_size text,
  location text,
  logo_path text,
  is_verified boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX idx_employer_profiles_verified
  ON public.employer_profiles (is_verified);

CREATE TRIGGER trg_employer_profiles_updated_at
  BEFORE UPDATE ON public.employer_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Hiring requests
CREATE TABLE public.hiring_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid NOT NULL REFERENCES public.employer_profiles(id) ON DELETE CASCADE,
  employee_id uuid NOT NULL REFERENCES public.employee_profiles(id) ON DELETE CASCADE,
  job_title text NOT NULL,
  contract_type public.contract_type NOT NULL DEFAULT 'full_time',
  offered_compensation numeric(12, 2) NOT NULL CHECK (offered_compensation > 0),
  currency text NOT NULL DEFAULT 'INR',
  message text,
  status public.hiring_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  CONSTRAINT chk_distinct_parties CHECK (employer_id <> employee_id)
);

CREATE INDEX idx_hiring_requests_employer_status
  ON public.hiring_requests (employer_id, status, created_at DESC);

CREATE INDEX idx_hiring_requests_employee_status
  ON public.hiring_requests (employee_id, status, created_at DESC);

CREATE TRIGGER trg_hiring_requests_updated_at
  BEFORE UPDATE ON public.hiring_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Immutable Admin Audit Logs
CREATE TABLE public.admin_audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  action text NOT NULL,
  target_table text NOT NULL,
  target_id uuid NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX idx_admin_audit_logs_created_at
  ON public.admin_audit_logs (created_at DESC);

CREATE INDEX idx_admin_audit_logs_target
  ON public.admin_audit_logs (target_table, target_id);
