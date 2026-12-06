import { NextRequest, NextResponse } from 'next/server';
import { searchDocuments } from '@/lib/data';
import { checkRateLimit, sanitizePlainText } from '@/lib/sanitize';

export async function GET(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'anonymous';
  const rl = checkRateLimit(`search:${ip}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many search requests. Please wait a moment.' },
      { status: 429 }
    );
  }

  const rawQuery = request.nextUrl.searchParams.get('q') ?? '';
  const limit = Math.min(20, Math.max(1, Number(request.nextUrl.searchParams.get('limit') ?? '10') || 10));
  const query = sanitizePlainText(rawQuery, 120);

  const results = await searchDocuments(query);
  return NextResponse.json({ results: results.slice(0, limit) });
}

