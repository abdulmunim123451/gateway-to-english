import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ user: null, profile: null });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ user: null, profile: null });
  }

  let { data: profile } = await supabase
    .from('users')
    .select('id, email, name, role')
    .eq('id', user.id)
    .maybeSingle();

  // Backfill profile if missing (defaults to 'user', never 'admin')
  if (!profile && user.email) {
    const { data: created } = await supabase
      .from('users')
      .upsert(
        {
          id: user.id,
          email: user.email,
          name:
            (user.user_metadata?.name as string | undefined) ||
            user.email.split('@')[0],
          role: 'user',
        },
        { onConflict: 'id', ignoreDuplicates: true }
      )
      .select('id, email, name, role')
      .maybeSingle();
    profile = created ?? null;
  }

  return NextResponse.json({
    user: { id: user.id, email: user.email },
    profile,
  });
}

