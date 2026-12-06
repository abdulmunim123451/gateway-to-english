import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/sanitize';

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(160),
});

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'anonymous';
  const rl = checkRateLimit(`newsletter:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid email.' },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({
        message: 'Subscribed (demo mode)! Weekly PDFs are on their way.',
      });
    }

    const { error } = await supabase
      .from('newsletter')
      .insert({ email: parsed.data.email.toLowerCase() });

    if (error && error.code !== '23505') {
      return NextResponse.json(
        { error: 'Could not save subscription.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message:
        error?.code === '23505'
          ? 'You are already subscribed!'
          : 'Subscribed! Weekly PDFs are on their way.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}

