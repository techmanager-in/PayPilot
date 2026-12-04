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

const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for('__cloudflare-context__');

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

function readCloudflareEnv(key: string): string | undefined {
  try {
    const globalObj = globalThis as Record<PropertyKey, unknown>;
    const cfContext = globalObj[CLOUDFLARE_CONTEXT_SYMBOL] as
      | { env?: Record<string, unknown> }
      | undefined;
    const value = cfContext?.env?.[key];
    return typeof value === 'string' && value.trim().length > 0
      ? value.trim()
      : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Reads runtime environment variables on the server without triggering
 * Next.js/webpack static build-time inlining of `process.env.NEXT_PUBLIC_*`.
 * Checks both Node `process.env` (populated by `.env*` / `nodejs_compat`) and
 * OpenNext Cloudflare Workers context (`Symbol.for('__cloudflare-context__')`).
 */
function readServerRuntimeEnv(key: string): string | undefined {
  if (typeof window !== 'undefined') return undefined;

  const runtimeEnv =
    typeof process !== 'undefined' && process.env
      ? (process.env as Record<string, string | undefined>)
      : undefined;

  const fromProcess = runtimeEnv?.[key];
  if (typeof fromProcess === 'string' && fromProcess.trim().length > 0) {
    return fromProcess.trim();
  }

  return readCloudflareEnv(key);
}

function firstValidValue(
  ...candidates: (string | undefined)[]
): string | undefined {
  for (const candidate of candidates) {
    if (!isPlaceholderValue(candidate)) {
      return candidate?.trim();
    }
  }
  return undefined;
}

function resolvePublicEnvRaw() {
  // Literal access preserves Next.js build-time inlining for browser bundles.
  const buildUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const buildAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const buildAppUrl = process.env.NEXT_PUBLIC_APP_URL;

  const url = firstValidValue(
    buildUrl,
    readServerRuntimeEnv('NEXT_PUBLIC_SUPABASE_URL'),
    readServerRuntimeEnv('SUPABASE_URL')
  );

  const anonKey = firstValidValue(
    buildAnonKey,
    readServerRuntimeEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
    readServerRuntimeEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'),
    readServerRuntimeEnv('SUPABASE_ANON_KEY')
  );

  const appUrl =
    firstValidValue(
      buildAppUrl,
      readServerRuntimeEnv('NEXT_PUBLIC_APP_URL'),
      readServerRuntimeEnv('APP_URL')
    ) ?? 'http://localhost:3000';

  return {
    NEXT_PUBLIC_SUPABASE_URL: url,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: anonKey,
    NEXT_PUBLIC_APP_URL: appUrl,
  };
}

function resolveServerEnvRaw() {
  const publicRaw = resolvePublicEnvRaw();
  const serviceRoleKey = firstValidValue(
    readServerRuntimeEnv('SUPABASE_SERVICE_ROLE_KEY'),
    readServerRuntimeEnv('SUPABASE_SECRET_KEY')
  );

  return {
    ...publicRaw,
    SUPABASE_SERVICE_ROLE_KEY: serviceRoleKey,
  };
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
  const parsed = publicEnvSchema.safeParse(resolvePublicEnvRaw());
  if (!parsed.success) {
    throw new Error(formatEnvErrors(parsed.error));
  }
  return parsed.data;
}

export function getServerEnv(): ServerEnv {
  if (typeof window !== 'undefined') {
    throw new Error('getServerEnv() must only be called on the server');
  }

  const parsed = serverEnvSchema.safeParse(resolveServerEnvRaw());
  if (!parsed.success) {
    throw new Error(formatEnvErrors(parsed.error));
  }
  return parsed.data;
}

export function isSupabaseConfigured(): boolean {
  return publicEnvSchema.safeParse(resolvePublicEnvRaw()).success;
}

export function isAdminSupabaseConfigured(): boolean {
  if (typeof window !== 'undefined') return false;
  return serverEnvSchema.safeParse(resolveServerEnvRaw()).success;
}

export function getStorageBuckets(): { resumes: string; avatars: string } {
  return {
    resumes:
      readServerRuntimeEnv('SUPABASE_RESUMES_BUCKET') || 'resumes',
    avatars:
      readServerRuntimeEnv('SUPABASE_AVATARS_BUCKET') || 'avatars',
  };
}
