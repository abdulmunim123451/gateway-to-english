-- ============================================================================
-- Gateway to English - Content Manager Migration
-- Run this in Supabase SQL Editor to enable:
--   1. Click-to-edit website text (public.site_content)
--   2. Publish/Unpublish toggle for PDFs (public.documents.is_published)
-- ============================================================================

-- 1. Add is_published column to documents
alter table public.documents
  add column if not exists is_published boolean not null default true;

create index if not exists idx_documents_published on public.documents(is_published);

-- 2. Create site_content table for editable website text slots
create table if not exists public.site_content (
  key text primary key,
  label text not null,
  section text not null,
  content text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read site_content" on public.site_content;
create policy "Public can read site_content" on public.site_content
  for select using (true);

drop policy if exists "Admins can manage site_content" on public.site_content;
create policy "Admins can manage site_content" on public.site_content
  for all using (public.is_admin());

-- 3. Seed default editable text slots
insert into public.site_content (key, label, section, content) values
  ('hero_badge', 'Hero Badge Text', 'Hero', '100% free PDFs'),
  ('hero_title_prefix', 'Hero Headline (Main)', 'Hero', 'Learn English'),
  ('hero_title_highlight', 'Hero Headline (Highlighted)', 'Hero', 'your way.'),
  ('hero_subtitle', 'Hero Subheading', 'Hero', 'Crisp grammar charts, creative writing blueprints, idioms, and exam prep notes—ready to read online or download as printable PDFs. No paywalls, ever.'),
  ('shelves_heading', 'Shelves Section Heading', 'Home Sections', 'Pick a shelf'),
  ('shelves_subheading', 'Shelves Section Subheading', 'Home Sections', 'Jump straight into organized, downloadable study notes.'),
  ('pos_heading', 'Parts of Speech Heading', 'Home Sections', 'The 8 parts of speech'),
  ('pos_subheading', 'Parts of Speech Subheading', 'Home Sections', 'Click any tile to explore rules, examples, and free PDFs.'),
  ('trending_heading', 'Trending PDFs Heading', 'Home Sections', 'Trending PDFs'),
  ('trending_subheading', 'Trending PDFs Subheading', 'Home Sections', 'Most viewed & downloaded study notes this week.'),
  ('footer_tagline', 'Footer Tagline', 'Footer', '100% free, printable English grammar, creative writing, and exam prep PDFs—crafted for students, teachers, and lifelong learners.')
on conflict (key) do nothing;
