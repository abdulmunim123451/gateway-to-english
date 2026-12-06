import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { slugify, sanitizePlainText } from '@/lib/sanitize';

const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(300).optional(),
  icon: z.string().trim().max(12).optional(),
  short_form: z.string().trim().max(16).optional(),
  parent_id: z.string().uuid().nullable().optional(),
});

const updateCategorySchema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().max(300).nullable().optional(),
  icon: z.string().trim().max(12).nullable().optional(),
  short_form: z.string().trim().max(16).nullable().optional(),
  parent_id: z.string().uuid().nullable().optional(),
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
    return { error: 'Forbidden', status: 403 as const };
  }
  return { supabase };
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await request.json();
  const parsed = createCategorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid category input' }, { status: 400 });
  }

  const name = sanitizePlainText(parsed.data.name, 80);
  const baseSlug = slugify(name) || 'category';
  const { data: existing } = await auth.supabase
    .from('categories')
    .select('id')
    .eq('slug', baseSlug)
    .maybeSingle();

  const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const { data, error } = await auth.supabase
    .from('categories')
    .insert({
      name,
      slug,
      description: parsed.data.description
        ? sanitizePlainText(parsed.data.description, 300)
        : null,
      icon: parsed.data.icon || '📚',
      short_form: parsed.data.short_form
        ? sanitizePlainText(parsed.data.short_form, 16)
        : null,
      parent_id: parsed.data.parent_id || null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidateTag('categories', 'max');
  revalidatePath('/');
  revalidatePath('/categories');
  return NextResponse.json({ category: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await request.json();
  const parsed = updateCategorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid category update payload' }, { status: 400 });
  }

  const { id, name, description, icon, short_form, parent_id } = parsed.data;
  const updates: Record<string, string | null> = {};
  if (name !== undefined) updates.name = sanitizePlainText(name, 80);
  if (description !== undefined) {
    updates.description = description ? sanitizePlainText(description, 300) : null;
  }
  if (icon !== undefined) updates.icon = icon ? sanitizePlainText(icon, 12) : null;
  if (short_form !== undefined) {
    updates.short_form = short_form ? sanitizePlainText(short_form, 16) : null;
  }
  if (parent_id !== undefined) updates.parent_id = parent_id === id ? null : parent_id;

  const { data, error } = await auth.supabase
    .from('categories')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidateTag('categories', 'max');
  revalidatePath('/');
  revalidatePath('/categories');
  if (data?.slug) {
    revalidatePath(`/category/${data.slug}`);
  }
  return NextResponse.json({ category: data });
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const id = request.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Category ID required' }, { status: 400 });
  }

  const { error } = await auth.supabase.from('categories').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidateTag('categories', 'max');
  revalidatePath('/');
  revalidatePath('/categories');
  return NextResponse.json({ deleted: true });
}
