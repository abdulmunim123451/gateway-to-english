import { NextResponse, type NextRequest } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/dashboard';
  const safeNext = next.startsWith('/') ? next : '/dashboard';

  if (code) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error && data.user) {
        // Ensure public.users profile row exists without altering existing role
        await supabase.from('users').upsert(
          {
            id: data.user.id,
            email: data.user.email ?? '',
            name:
              (data.user.user_metadata?.name as string | undefined) ||
              data.user.email?.split('@')[0] ||
              'Learner',
          },
          { onConflict: 'id', ignoreDuplicates: true }
        );
        return NextResponse.redirect(`${origin}${safeNext}`);
      }
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}

