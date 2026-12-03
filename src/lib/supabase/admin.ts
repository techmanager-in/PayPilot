import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { getServerEnv } from '@/env';
import type { Database } from '@/types/database.types';

/**
 * Isolated Service-Role Supabase client that bypasses RLS.
 * ONLY invoke inside verified admin Server Actions or trusted system webhooks.
 */
export function createAdminClient() {
  const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } =
    getServerEnv();

  return createClient<Database>(
    NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
