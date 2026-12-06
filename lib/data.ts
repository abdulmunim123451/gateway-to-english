import { cacheLife, cacheTag } from 'next/cache';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import Fuse from 'fuse.js';
import {
  SEED_CATEGORIES,
  SEED_DOCUMENTS,
  SEED_QUIZ_QUESTIONS,
} from '@/lib/seed-data';
import type { Category, DocumentItem, DocumentLevel, QuizQuestion } from '@/types/database';

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes('your-project-ref')) {
    return null;
  }
  return createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function attachCategories(docs: DocumentItem[], categories: Category[]): DocumentItem[] {
  const catMap = new Map(categories.map((c) => [c.id, c]));
  return docs.map((d) => ({
    ...d,
    category: d.category || catMap.get(d.category_id),
  }));
}

export async function getAllCategories(): Promise<Category[]> {
  'use cache';
  cacheLife('minutes');
  cacheTag('categories');
  const supabase = getPublicClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });
    if (!error && data && data.length > 0) {
      return data as Category[];
    }
  }
  return SEED_CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getAllCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getChildCategories(parentId: string): Promise<Category[]> {
  const categories = await getAllCategories();
  return categories.filter((c) => c.parent_id === parentId);
}

export async function getAllDocuments(includeUnpublished = false): Promise<DocumentItem[]> {
  'use cache';
  cacheLife('minutes');
  cacheTag('documents');
  const categories = await getAllCategories();
  const supabase = getPublicClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      const docs = attachCategories(data as DocumentItem[], categories);
      return includeUnpublished ? docs : docs.filter((d) => d.is_published !== false);
    }
  }
  return attachCategories(SEED_DOCUMENTS, categories);
}

export async function getTrendingDocuments(limit = 6): Promise<DocumentItem[]> {
  const docs = await getAllDocuments();
  return [...docs]
    .sort((a, b) => b.download_count * 2 + b.view_count - (a.download_count * 2 + a.view_count))
    .slice(0, limit);
}

export async function getFeaturedDocuments(limit = 4): Promise<DocumentItem[]> {
  const docs = await getAllDocuments();
  return docs.filter((d) => d.is_featured).slice(0, limit);
}

export async function getDocumentsByCategorySlug(
  slug: string,
  options?: {
    level?: DocumentLevel | 'all';
    sort?: 'newest' | 'popular' | 'title';
    page?: number;
    pageSize?: number;
  }
): Promise<{
  category: Category | null;
  subcategories: Category[];
  documents: DocumentItem[];
  total: number;
  page: number;
  totalPages: number;
}> {
  const categories = await getAllCategories();
  const category = categories.find((c) => c.slug === slug) ?? null;

  if (!category) {
    return {
      category: null,
      subcategories: [],
      documents: [],
      total: 0,
      page: 1,
      totalPages: 1,
    };
  }

  // Collect category ID + all descendant category IDs (e.g. Grammar -> Parts of Speech -> Noun)
  const descendantIds = new Set<string>([category.id]);
  let added = true;
  while (added) {
    added = false;
    for (const c of categories) {
      if (c.parent_id && descendantIds.has(c.parent_id) && !descendantIds.has(c.id)) {
        descendantIds.add(c.id);
        added = true;
      }
    }
  }

  const subcategories = categories.filter((c) => c.parent_id === category.id);
  const allDocs = await getAllDocuments();

  let filtered = allDocs.filter((d) => descendantIds.has(d.category_id));

  if (options?.level && options.level !== 'all') {
    filtered = filtered.filter((d) => d.level === options.level);
  }

  const sort = options?.sort ?? 'popular';
  if (sort === 'newest') {
    filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } else if (sort === 'title') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    filtered.sort((a, b) => b.download_count - a.download_count);
  }

  const pageSize = options?.pageSize ?? 9;
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, options?.page ?? 1), totalPages);
  const start = (page - 1) * pageSize;

  return {
    category,
    subcategories,
    documents: filtered.slice(start, start + pageSize),
    total,
    page,
    totalPages,
  };
}

export async function getDocumentBySlug(slug: string): Promise<DocumentItem | null> {
  const docs = await getAllDocuments();
  return docs.find((d) => d.slug === slug) ?? null;
}

export async function getRelatedDocuments(
  doc: DocumentItem,
  limit = 4
): Promise<DocumentItem[]> {
  const docs = await getAllDocuments();
  const tagSet = new Set(doc.tags.map((t) => t.toLowerCase()));

  return docs
    .filter((d) => d.id !== doc.id)
    .map((d) => {
      let score = 0;
      if (d.category_id === doc.category_id) score += 5;
      for (const t of d.tags) {
        if (tagSet.has(t.toLowerCase())) score += 2;
      }
      return { doc: d, score };
    })
    .sort((a, b) => b.score - a.score || b.doc.download_count - a.doc.download_count)
    .slice(0, limit)
    .map((item) => item.doc);
}

export async function getQuizByDocumentId(documentId: string): Promise<QuizQuestion[]> {
  'use cache';
  cacheLife('minutes');
  cacheTag('quizzes');
  const supabase = getPublicClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .eq('document_id', documentId);
    if (!error && data && data.length > 0) {
      return data as QuizQuestion[];
    }
  }
  return SEED_QUIZ_QUESTIONS.filter((q) => q.document_id === documentId);
}

export async function searchDocuments(query: string): Promise<DocumentItem[]> {
  const trimmed = query.trim();
  const allDocs = await getAllDocuments();

  if (!trimmed) {
    return allDocs.slice(0, 12);
  }

  // Exact / prefix / tag priority + Fuse.js fuzzy matching
  const qLower = trimmed.toLowerCase();
  const fuse = new Fuse(allDocs, {
    keys: [
      { name: 'title', weight: 0.5 },
      { name: 'tags', weight: 0.3 },
      { name: 'description', weight: 0.2 },
    ],
    threshold: 0.38,
    includeScore: true,
    ignoreLocation: true,
  });

  const fuseResults = fuse.search(trimmed);

  // Boost exact title or tag matches to the top
  const scored = fuseResults.map((r) => {
    const doc = r.item;
    let boost = 0;
    if (doc.title.toLowerCase().includes(qLower)) boost += 0.35;
    if (doc.tags.some((t) => t.toLowerCase().includes(qLower))) boost += 0.25;
    return {
      doc,
      finalScore: (r.score ?? 0.5) - boost,
    };
  });

  scored.sort((a, b) => a.finalScore - b.finalScore);
  return scored.map((s) => s.doc);
}

