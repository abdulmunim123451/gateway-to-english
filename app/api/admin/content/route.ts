import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { sanitizePlainText } from '@/lib/sanitize';
import { DEFAULT_SITE_CONTENT } from '@/lib/site-content';

const allowedMap = new Map(DEFAULT_SITE_CONTENT.map((item) => [item.key, item]));

const updateContentSchema = z.object({
  key: z.string().trim().min(1).max(80),
  content: z.string().trim().min(1, 'Text cannot be empty').max(600),
});

async function requireAdmin() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase not configured', status: 503 as const };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized', status: 401 as const };

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  if (profile?.role !== 'admin') {
    return { error: 'Forbidden: Admin access required', status: 403 as const };
  }

  return { supabase };
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const parsed = updateContentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid text content' },
        { status: 400 }
      );
    }

    const slot = allowedMap.get(parsed.data.key);
    if (!slot) {
      return NextResponse.json(
        { error: 'Unsupported text slot key' },
        { status: 400 }
      );
    }

    const cleanText = sanitizePlainText(parsed.data.content, 600);
    if (!cleanText) {
      return NextResponse.json(
        { error: 'Text cannot be empty' },
        { status: 400 }
      );
    }

    const { data, error } = await auth.supabase
      .from('site_content')
      .upsert(
        {
          key: slot.key,
          label: slot.label,
          section: slot.section,
          content: cleanText,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'key' }
      )
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          error: error.message.includes('site_content')
            ? 'site_content table not found. Run supabase/migration_content_manager.sql in Supabase SQL Editor first.'
            : error.message,
        },
        { status: 500 }
      );
    }

    revalidateTag('site_content', 'max');
    revalidatePath('/');
    return NextResponse.json({ item: data });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
