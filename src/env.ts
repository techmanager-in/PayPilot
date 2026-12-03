import { z } from 'zod';

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url({
    error: 'NEXT_PUBLIC_SUPABASE_URL must be a valid URL',
  }),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(1, { error: 'NEXT_PUBLIC_SUPABASE_ANON_KEY is required' }),
  NEXT_PUBLIC_APP_URL: z
    .url({ error: 'NEXT_PUBLIC_APP_URL must be a valid URL' })
    .default('http://localhost:3000'),
});

const serverEnvSchema = publicEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(1, { error: 'SUPABASE_SERVICE_ROLE_KEY is required' }),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

function isPlaceholderValue(value: string | undefined): boolean {
  if (!value) return true;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return true;
  return (
    normalized.includes('your-project-ref') ||
    normalized.includes('your-supabase-') ||
    normalized === 'replace-me'
  );
}

function formatEnvErrors(error: z.ZodError): string {
  const flattened = z.flattenError(error);
  const details = Object.entries(flattened.fieldErrors)
    .map(([key, messages]) => {
      const text = Array.isArray(messages) ? messages.join(', ') : 'Invalid value';
      return `${key}: ${text}`;
    })
    .join('; ');
  return `Invalid environment configuration -> ${details}`;
}

export function getPublicEnv(): PublicEnv {
  // Literal property access is required so Next.js inlines NEXT_PUBLIC_* in client bundles.
  const raw = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_APP_URL:
      process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  };

  const parsed = publicEnvSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(formatEnvErrors(parsed.error));
  }
  return parsed.data;
}

export function getServerEnv(): ServerEnv {
  if (typeof window !== 'undefined') {
    throw new Error('getServerEnv() must only be called on the server');
  }

  const raw = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_APP_URL:
      process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };

  const parsed = serverEnvSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(formatEnvErrors(parsed.error));
  }
  return parsed.data;
}

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (isPlaceholderValue(url) || isPlaceholderValue(anonKey)) {
    return false;
  }

  return publicEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: url,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: anonKey,
    NEXT_PUBLIC_APP_URL:
      process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  }).success;
}

export function isAdminSupabaseConfigured(): boolean {
  if (typeof window !== 'undefined') return false;
  return (
    isSupabaseConfigured() &&
    !isPlaceholderValue(process.env.SUPABASE_SERVICE_ROLE_KEY)
  );
}

export function getStorageBuckets(): { resumes: string; avatars: string } {
  return {
    resumes: process.env.SUPABASE_RESUMES_BUCKET?.trim() || 'resumes',
    avatars: process.env.SUPABASE_AVATARS_BUCKET?.trim() || 'avatars',
  };
}
