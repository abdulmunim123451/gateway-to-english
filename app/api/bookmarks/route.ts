import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase/server';

const bookmarkSchema = z.object({
  documentId: z.string().uuid(),
});

export async function GET(request: NextRequest) {
  const documentId = request.nextUrl.searchParams.get('documentId');
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ bookmarked: false });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ bookmarked: false });
  }

  if (!documentId) {
    const { data } = await supabase
      .from('bookmarks')
      .select('document_id')
      .eq('user_id', user.id);
    return NextResponse.json({ bookmarks: data ?? [] });
  }

  const { data } = await supabase
    .from('bookmarks')
    .select('document_id')
    .eq('user_id', user.id)
    .eq('document_id', documentId)
    .maybeSingle();

  return NextResponse.json({ bookmarked: Boolean(data) });
}

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Authentication requires Supabase configuration.' },
      { status: 401 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid document ID' }, { status: 400 });
  }

  const { error } = await supabase.from('bookmarks').upsert({
    user_id: user.id,
    document_id: parsed.data.documentId,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookmarked: true });
}

export async function DELETE(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid document ID' }, { status: 400 });
  }

  await supabase
    .from('bookmarks')
    .delete()
    .eq('user_id', user.id)
    .eq('document_id', parsed.data.documentId);

  return NextResponse.json({ bookmarked: false });
}

