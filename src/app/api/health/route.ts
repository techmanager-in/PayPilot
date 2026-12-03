import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/env';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        status: 'degraded',
        supabase: 'unconfigured',
        timestamp,
      },
      { status: 503 }
    );
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from('profiles')
      .select('id', { count: 'exact', head: true });

    if (error) {
      return NextResponse.json(
        {
          status: 'degraded',
          supabase: 'error',
          message: error.message,
          timestamp,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      status: 'ok',
      supabase: 'connected',
      timestamp,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      {
        status: 'error',
        supabase: 'unreachable',
        message,
        timestamp,
      },
      { status: 500 }
    );
  }
}
