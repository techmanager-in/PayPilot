'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPublicEnv, isSupabaseConfigured } from '@/env';
import { getDashboardPathForRole } from '@/lib/auth/guards';
import { createClient } from '@/lib/supabase/server';
import {
  fail,
  fromZodError,
  ok,
  type ActionResult,
} from '@/lib/utils/action-response';
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
  type ForgotPasswordInput,
  type ResetPasswordInput,
  type SignInInput,
  type SignUpInput,
} from '@/validations/auth.schema';

export interface AuthRedirectPayload {
  redirectTo: string;
  requiresEmailVerification?: boolean;
}

async function resolveAppBaseUrl(): Promise<string> {
  const { NEXT_PUBLIC_APP_URL } = getPublicEnv();
  const reqHeaders = await headers();
  const forwardedHost =
    reqHeaders.get('x-forwarded-host') || reqHeaders.get('host');
  const rawProto = reqHeaders.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const hostValue = forwardedHost?.split(',')[0]?.trim();
  const proto =
    rawProto === 'http' || rawProto === 'https'
      ? rawProto
      : hostValue?.startsWith('localhost') || hostValue?.startsWith('127.0.0.1')
        ? 'http'
        : 'https';

  let baseUrl = NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
  if (hostValue && !hostValue.includes(' ')) {
    try {
      const candidate = new URL(`${proto}://${hostValue}`);
      baseUrl = candidate.origin;
    } catch {
      // Keep validated NEXT_PUBLIC_APP_URL fallback
    }
  }
  return baseUrl;
}

export async function signUpAction(
  input: SignUpInput
): Promise<ActionResult<AuthRedirectPayload>> {
  if (!isSupabaseConfigured()) {
    return fail(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.'
    );
  }

  const parsed = signUpSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const {
    email,
    password,
    role,
    full_name,
    phone,
    age,
    industry,
    experience_years,
    expected_salary,
    past_experience,
    location,
    skills,
    company_name,
    contact_name,
  } = parsed.data;

  const supabase = await createClient();
  const baseUrl = await resolveAppBaseUrl();

  const metadata =
    role === 'employer'
      ? {
          role: 'employer',
          company_name: company_name ?? '',
          contact_name: contact_name ?? '',
          industry: industry ?? '',
        }
      : {
          role: 'employee',
          full_name: full_name ?? '',
          phone: phone ?? '',
          age: age === '' || age === null || age === undefined ? '' : String(age),
          industry: industry ?? '',
          experience_years:
            experience_years === '' ||
            experience_years === null ||
            experience_years === undefined
              ? '0'
              : String(experience_years),
          expected_salary:
            expected_salary === '' ||
            expected_salary === null ||
            expected_salary === undefined
              ? ''
              : String(expected_salary),
          past_experience: past_experience ?? '',
          location: location ?? '',
          skills: Array.isArray(skills) ? skills : [],
        };

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${baseUrl}/auth/callback`,
      data: metadata,
    },
  });

  if (error) {
    return fail(error.message);
  }

  // If email confirmation is required, session is null until callback completes.
  if (!data.session) {
    return ok({
      redirectTo: '/login',
      requiresEmailVerification: true,
    });
  }

  return ok({
    redirectTo: getDashboardPathForRole(role),
    requiresEmailVerification: false,
  });
}

export async function signInAction(
  input: SignInInput
): Promise<ActionResult<AuthRedirectPayload>> {
  if (!isSupabaseConfigured()) {
    return fail(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.'
    );
  }

  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return fail(error?.message ?? 'Invalid email or password.');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, account_status')
    .eq('id', data.user.id)
    .maybeSingle();

  if (profileError || !profile) {
    return fail('Profile record not found. Please contact support.');
  }

  if (profile.account_status === 'suspended') {
    await supabase.auth.signOut();
    return fail(
      'Your account has been suspended by an administrator. Contact support for assistance.'
    );
  }

  return ok({
    redirectTo: getDashboardPathForRole(profile.role),
  });
}

export async function adminSignInAction(
  input: SignInInput
): Promise<ActionResult<AuthRedirectPayload>> {
  if (!isSupabaseConfigured()) {
    return fail(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.'
    );
  }

  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return fail(error?.message ?? 'Invalid administrator credentials.');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role, account_status')
    .eq('id', data.user.id)
    .maybeSingle();

  if (profileError || !profile) {
    await supabase.auth.signOut();
    return fail('Administrator profile record not found.');
  }

  if (profile.account_status === 'suspended') {
    await supabase.auth.signOut();
    return fail('This administrator account has been suspended.');
  }

  if (profile.role !== 'admin') {
    await supabase.auth.signOut();
    return fail(
      'Access denied. This login is restricted to People Pilot Administrators.'
    );
  }

  return ok({
    redirectTo: '/admin/dashboard',
  });
}

export async function requestPasswordResetAction(
  input: ForgotPasswordInput
): Promise<ActionResult<{ sent: boolean }>> {
  if (!isSupabaseConfigured()) {
    return fail(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.'
    );
  }

  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const supabase = await createClient();
  const baseUrl = await resolveAppBaseUrl();

  const { error } = await supabase.auth.resetPasswordForEmail(
    parsed.data.email,
    {
      redirectTo: `${baseUrl}/auth/callback?next=/reset-password`,
    }
  );

  if (error) {
    return fail(error.message);
  }

  return ok({ sent: true });
}

export async function updatePasswordAction(
  input: ResetPasswordInput
): Promise<ActionResult<AuthRedirectPayload>> {
  if (!isSupabaseConfigured()) {
    return fail(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables.'
    );
  }

  const parsed = resetPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return fromZodError(parsed.error);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return fail(
      error?.message ??
        'Your password reset link has expired or is invalid. Request a new one.'
    );
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, account_status')
    .eq('id', data.user.id)
    .maybeSingle();

  if (profile?.account_status === 'suspended') {
    await supabase.auth.signOut();
    return fail(
      'Your account has been suspended by an administrator. Contact support for assistance.'
    );
  }

  return ok({
    redirectTo: profile ? getDashboardPathForRole(profile.role) : '/login',
  });
}

export async function signOutAction(): Promise<void> {
  if (!isSupabaseConfigured()) {
    redirect('/login');
  }
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}
