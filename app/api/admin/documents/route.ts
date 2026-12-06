import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { slugify, stripDangerousHtml, sanitizePlainText } from '@/lib/sanitize';

const MAX_PDF_BYTES = 20 * 1024 * 1024; // 20MB
const MAX_THUMB_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_THUMB_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

const updateDocSchema = z.object({
  id: z.string().uuid(),
  title: z.string().trim().min(3).max(160).optional(),
  description: z.string().trim().min(5).max(400).optional(),
  category_id: z.string().uuid().optional(),
  level: z.enum(['beginner', 'medium', 'advanced']).optional(),
  tags: z.array(z.string().trim().max(40)).optional(),
  body_html: z.string().min(10).optional(),
  is_featured: z.boolean().optional(),
  is_published: z.boolean().optional(),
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

  return { supabase, user };
}

function extractStoragePath(publicUrl: string | null | undefined, bucket: 'pdfs' | 'thumbnails'): string | null {
  if (!publicUrl) return null;
  const marker = `/storage/v1/object/public/${bucket}/`;
  if (!publicUrl.includes(marker)) return null;
  const part = publicUrl.split(marker)[1];
  return part ? decodeURIComponent(part) : null;
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { supabase } = auth;

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const thumbnail = formData.get('thumbnail') as File | null;
    const title = sanitizePlainText(String(formData.get('title') ?? ''), 160);
    const categoryId = String(formData.get('category_id') ?? '');
    const level = String(formData.get('level') ?? 'beginner');
    const description = sanitizePlainText(String(formData.get('description') ?? ''), 400);
    const rawBody = String(formData.get('body_html') ?? '').trim();
    const bodyHtml = rawBody
      ? stripDangerousHtml(rawBody)
      : `<h2>Overview</h2><p>${description}</p><p>Download the complete <strong>${title}</strong> PDF using the viewer above for offline study and printable revision.</p>`;
    const tagsRaw = String(formData.get('tags') ?? '');
    const pages = Math.max(1, Number(formData.get('pages') ?? 1) || 1);
    const isFeatured = formData.get('is_featured') === 'true';

    if (!title || !categoryId || !description) {
      return NextResponse.json(
        { error: 'PDF title, category, and description are required.' },
        { status: 400 }
      );
    }

    if (!file || file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'Please upload a valid PDF file (application/pdf).' },
        { status: 400 }
      );
    }

    if (file.size > MAX_PDF_BYTES) {
      return NextResponse.json(
        { error: 'PDF file exceeds the 20MB maximum size limit.' },
        { status: 400 }
      );
    }

    if (thumbnail && thumbnail.size > 0) {
      if (!ALLOWED_THUMB_TYPES.has(thumbnail.type)) {
        return NextResponse.json(
          { error: 'Thumbnail must be PNG, JPEG, or WebP.' },
          { status: 400 }
        );
      }
      if (thumbnail.size > MAX_THUMB_BYTES) {
        return NextResponse.json(
          { error: 'Thumbnail exceeds the 5MB maximum size limit.' },
          { status: 400 }
        );
      }
    }

    const baseSlug = `${slugify(title) || 'english-notes'}-pdf`;
    const { data: existingSlug } = await supabase
      .from('documents')
      .select('id')
      .eq('slug', baseSlug)
      .maybeSingle();

    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-5)}` : baseSlug;
    const filePath = `${slug}-${Date.now()}.pdf`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from('pdfs')
      .upload(filePath, buffer, {
        contentType: 'application/pdf',
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('pdfs').getPublicUrl(filePath);

    let thumbnailUrl: string | null = null;
    if (thumbnail && thumbnail.size > 0) {
      const ext = thumbnail.type === 'image/png' ? 'png' : thumbnail.type === 'image/webp' ? 'webp' : 'jpg';
      const thumbPath = `${slug}-${Date.now()}.${ext}`;
      const thumbBuffer = Buffer.from(await thumbnail.arrayBuffer());
      const { error: thumbErr } = await supabase.storage
        .from('thumbnails')
        .upload(thumbPath, thumbBuffer, {
          contentType: thumbnail.type,
          upsert: false,
        });
      if (!thumbErr) {
        thumbnailUrl = supabase.storage.from('thumbnails').getPublicUrl(thumbPath).data.publicUrl;
      }
    }

    const fileSizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);
    const tags = tagsRaw
      .split(',')
      .map((t) => sanitizePlainText(t, 40).toLowerCase())
      .filter(Boolean);

    const { data: inserted, error: insertError } = await supabase
      .from('documents')
      .insert({
        title,
        slug,
        description,
        body_html: bodyHtml,
        category_id: categoryId,
        file_url: publicUrl,
        thumbnail_url: thumbnailUrl,
        level: ['beginner', 'medium', 'advanced'].includes(level) ? level : 'beginner',
        pages,
        file_size: `${fileSizeMb} MB`,
        tags,
        is_featured: isFeatured,
      })
      .select()
      .single();

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }

    revalidateTag('documents', 'max');
    revalidatePath('/');
    revalidatePath('/categories');
    return NextResponse.json({ document: inserted }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { supabase } = auth;

  const contentType = request.headers.get('content-type') || '';

  // Multipart formData: Replace PDF file for an existing document
  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    const id = String(formData.get('id') ?? '');
    const file = formData.get('file') as File | null;

    if (!id) {
      return NextResponse.json({ error: 'Document ID required' }, { status: 400 });
    }
    if (!file || file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Please upload a valid PDF file.' }, { status: 400 });
    }
    if (file.size > MAX_PDF_BYTES) {
      return NextResponse.json({ error: 'PDF exceeds 20MB limit.' }, { status: 400 });
    }

    const { data: existing } = await supabase
      .from('documents')
      .select('slug, file_url')
      .eq('id', id)
      .maybeSingle();

    if (!existing) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    const newPath = `${existing.slug}-${Date.now()}.pdf`;
    const buffer = Buffer.from(await file.arrayBuffer());
    const { error: upErr } = await supabase.storage
      .from('pdfs')
      .upload(newPath, buffer, { contentType: 'application/pdf', upsert: false });

    if (upErr) {
      return NextResponse.json({ error: upErr.message }, { status: 500 });
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('pdfs').getPublicUrl(newPath);
    const fileSizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);

    const { data: updated, error: dbErr } = await supabase
      .from('documents')
      .update({ file_url: publicUrl, file_size: `${fileSizeMb} MB` })
      .eq('id', id)
      .select()
      .single();

    if (dbErr) {
      return NextResponse.json({ error: dbErr.message }, { status: 500 });
    }

    const oldPath = extractStoragePath(existing.file_url, 'pdfs');
    if (oldPath && oldPath !== newPath) {
      await supabase.storage.from('pdfs').remove([oldPath]);
    }

    revalidateTag('documents', 'max');
    revalidatePath('/');
    revalidatePath(`/notes/${existing.slug}`);
    return NextResponse.json({ document: updated });
  }

  // JSON update: edit title, description, category, publish status, etc.
  const body = await request.json();
  const parsed = updateDocSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid update payload' }, { status: 400 });
  }

  const { id, body_html, ...rest } = parsed.data;
  const updateFields = {
    ...rest,
    ...(body_html ? { body_html: stripDangerousHtml(body_html) } : {}),
  };

  const { data, error } = await supabase
    .from('documents')
    .update(updateFields)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      {
        error: error.message.includes('is_published')
          ? 'is_published column missing. Run supabase/migration_content_manager.sql in Supabase SQL Editor.'
          : error.message,
      },
      { status: 500 }
    );
  }

  revalidateTag('documents', 'max');
  revalidatePath('/');
  revalidatePath('/categories');
  if (data?.slug) {
    revalidatePath(`/notes/${data.slug}`);
  }
  return NextResponse.json({ document: data });
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { supabase } = auth;

  const id = request.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Document ID required' }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from('documents')
    .select('file_url, thumbnail_url, slug')
    .eq('id', id)
    .maybeSingle();

  const { error } = await supabase.from('documents').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const pdfPath = extractStoragePath(existing?.file_url, 'pdfs');
  if (pdfPath) {
    await supabase.storage.from('pdfs').remove([pdfPath]);
  }

  const thumbPath = extractStoragePath(existing?.thumbnail_url, 'thumbnails');
  if (thumbPath) {
    await supabase.storage.from('thumbnails').remove([thumbPath]);
  }

  revalidateTag('documents', 'max');
  revalidatePath('/');
  revalidatePath('/categories');
  return NextResponse.json({ deleted: true });
}
