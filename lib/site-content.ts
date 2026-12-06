import { cacheLife, cacheTag } from 'next/cache';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { SiteContentItem } from '@/types/database';

export const DEFAULT_SITE_CONTENT: SiteContentItem[] = [
  {
    key: 'hero_badge',
    label: 'Hero Badge Text',
    section: 'Hero',
    content: '100% free PDFs',
  },
  {
    key: 'hero_title_prefix',
    label: 'Hero Headline (Main)',
    section: 'Hero',
    content: 'Learn English',
  },
  {
    key: 'hero_title_highlight',
    label: 'Hero Headline (Highlighted)',
    section: 'Hero',
    content: 'your way.',
  },
  {
    key: 'hero_subtitle',
    label: 'Hero Subheading',
    section: 'Hero',
    content:
      'Crisp grammar charts, creative writing blueprints, idioms, and exam prep notes—ready to read online or download as printable PDFs. No paywalls, ever.',
  },
  {
    key: 'shelves_heading',
    label: 'Shelves Section Heading',
    section: 'Home Sections',
    content: 'Pick a shelf',
  },
  {
    key: 'shelves_subheading',
    label: 'Shelves Section Subheading',
    section: 'Home Sections',
    content: 'Jump straight into organized, downloadable study notes.',
  },
  {
    key: 'pos_heading',
    label: 'Parts of Speech Heading',
    section: 'Home Sections',
    content: 'The 8 parts of speech',
  },
  {
    key: 'pos_subheading',
    label: 'Parts of Speech Subheading',
    section: 'Home Sections',
    content: 'Click any tile to explore rules, examples, and free PDFs.',
  },
  {
    key: 'trending_heading',
    label: 'Trending PDFs Heading',
    section: 'Home Sections',
    content: 'Trending PDFs',
  },
  {
    key: 'trending_subheading',
    label: 'Trending PDFs Subheading',
    section: 'Home Sections',
    content: 'Most viewed & downloaded study notes this week.',
  },
  {
    key: 'footer_tagline',
    label: 'Footer Tagline',
    section: 'Footer',
    content:
      '100% free, printable English grammar, creative writing, and exam prep PDFs—crafted for students, teachers, and lifelong learners.',
  },
];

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

export async function getSiteContentList(): Promise<{
  items: SiteContentItem[];
  tableReady: boolean;
}> {
  'use cache';
  cacheLife('minutes');
  cacheTag('site_content');

  const supabase = getPublicClient();
  if (!supabase) {
    return { items: DEFAULT_SITE_CONTENT, tableReady: false };
  }

  const { data, error } = await supabase
    .from('site_content')
    .select('key, label, section, content, updated_at');

  if (error || !data) {
    return { items: DEFAULT_SITE_CONTENT, tableReady: false };
  }

  const dbMap = new Map((data as SiteContentItem[]).map((item) => [item.key, item]));
  const merged = DEFAULT_SITE_CONTENT.map((def) => dbMap.get(def.key) ?? def);

  return { items: merged, tableReady: true };
}

export async function getSiteContentMap(): Promise<Record<string, string>> {
  const { items } = await getSiteContentList();
  return Object.fromEntries(items.map((item) => [item.key, item.content]));
}
