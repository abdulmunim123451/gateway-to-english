import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/sanitize';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ip = request.headers.get('x-forwarded-for') ?? 'anonymous';
  const rl = checkRateLimit(`download:${ip}`, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Download rate limit reached. Please wait a minute.' },
      { status: 429 }
    );
  }

  const { id } = await context.params;
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.rpc('increment_download_count', { doc_id: id });
  }

  return NextResponse.json({ ok: true });
}

