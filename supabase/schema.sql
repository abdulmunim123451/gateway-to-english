-- ============================================================================
-- Gateway to English - Complete Supabase Schema & RLS Policies
-- ============================================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- 1. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  short_form text,
  color text,
  parent_id uuid references public.categories(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_categories_slug on public.categories(slug);
create index if not exists idx_categories_parent on public.categories(parent_id);

-- 2. USERS (Profile table synced with auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

-- Automatically create a profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (id, email, name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3. DOCUMENTS (PDF Notes)
create table if not exists public.documents (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  description text not null,
  body_html text not null,
  category_id uuid not null references public.categories(id) on delete cascade,
  file_url text not null,
  thumbnail_url text,
  level text not null default 'beginner' check (level in ('beginner', 'medium', 'advanced')),
  pages integer not null default 1 check (pages > 0),
  file_size text not null default '1.2 MB',
  tags text[] not null default '{}',
  download_count integer not null default 0,
  view_count integer not null default 0,
  is_featured boolean not null default false,
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(description, '')), 'B') ||
    setweight(to_tsvector('english', array_to_string(tags, ' ')), 'A')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_documents_slug on public.documents(slug);
create index if not exists idx_documents_category on public.documents(category_id);
create index if not exists idx_documents_featured on public.documents(is_featured);
create index if not exists idx_documents_search on public.documents using gin(search_vector);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_documents_updated_at on public.documents;
create trigger trg_documents_updated_at
  before update on public.documents
  for each row execute procedure public.set_updated_at();

-- 4. BOOKMARKS
create table if not exists public.bookmarks (
  user_id uuid not null references public.users(id) on delete cascade,
  document_id uuid not null references public.documents(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, document_id)
);

-- 5. NEWSLETTER
create table if not exists public.newsletter (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- 6. QUIZ QUESTIONS
create table if not exists public.quiz_questions (
  id uuid primary key default uuid_generate_v4(),
  document_id uuid not null references public.documents(id) on delete cascade,
  question text not null,
  options jsonb not null,
  answer integer not null check (answer >= 0)
);

create index if not exists idx_quiz_document on public.quiz_questions(document_id);

-- 7. RPC FUNCTIONS FOR COUNTERS
create or replace function public.increment_view_count(doc_id uuid)
returns void
language sql
security definer
as $$
  update public.documents set view_count = view_count + 1 where id = doc_id;
$$;

create or replace function public.increment_download_count(doc_id uuid)
returns void
language sql
security definer
as $$
  update public.documents set download_count = download_count + 1 where id = doc_id;
$$;

-- Helper function to check if current user is admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.categories enable row level security;
alter table public.users enable row level security;
alter table public.documents enable row level security;
alter table public.bookmarks enable row level security;
alter table public.newsletter enable row level security;
alter table public.quiz_questions enable row level security;

-- Categories: public read, admin write
create policy "Public can view categories" on public.categories
  for select using (true);
create policy "Admins can insert categories" on public.categories
  for insert with check (public.is_admin());
create policy "Admins can update categories" on public.categories
  for update using (public.is_admin());
create policy "Admins can delete categories" on public.categories
  for delete using (public.is_admin());

-- Users: users can view/update own profile; admins can view all
create policy "Users can view own profile" on public.users
  for select using (auth.uid() = id or public.is_admin());
create policy "Users can update own name" on public.users
  for update using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.users where id = auth.uid()));

-- Documents: public read, admin write
create policy "Public can view documents" on public.documents
  for select using (true);
create policy "Admins can insert documents" on public.documents
  for insert with check (public.is_admin());
create policy "Admins can update documents" on public.documents
  for update using (public.is_admin());
create policy "Admins can delete documents" on public.documents
  for delete using (public.is_admin());

-- Bookmarks: users manage their own bookmarks
create policy "Users can view own bookmarks" on public.bookmarks
  for select using (auth.uid() = user_id);
create policy "Users can insert own bookmarks" on public.bookmarks
  for insert with check (auth.uid() = user_id);
create policy "Users can delete own bookmarks" on public.bookmarks
  for delete using (auth.uid() = user_id);

-- Newsletter: anyone can subscribe, only admins can read/delete
create policy "Anyone can subscribe to newsletter" on public.newsletter
  for insert with check (true);
create policy "Admins can view newsletter subscribers" on public.newsletter
  for select using (public.is_admin());

-- Quiz questions: public read, admin write
create policy "Public can view quiz questions" on public.quiz_questions
  for select using (true);
create policy "Admins can manage quiz questions" on public.quiz_questions
  for all using (public.is_admin());

-- ============================================================================
-- STORAGE BUCKETS ("pdfs" and "thumbnails")
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('pdfs', 'pdfs', true, 20971520, array['application/pdf']),
  ('thumbnails', 'thumbnails', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'])
on conflict (id) do nothing;

-- Storage policies: public read, admin write
create policy "Public read access for pdfs" on storage.objects
  for select using (bucket_id = 'pdfs');
create policy "Admins can upload pdfs" on storage.objects
  for insert with check (bucket_id = 'pdfs' and public.is_admin());
create policy "Admins can update pdfs" on storage.objects
  for update using (bucket_id = 'pdfs' and public.is_admin());
create policy "Admins can delete pdfs" on storage.objects
  for delete using (bucket_id = 'pdfs' and public.is_admin());

create policy "Public read access for thumbnails" on storage.objects
  for select using (bucket_id = 'thumbnails');
create policy "Admins can upload thumbnails" on storage.objects
  for insert with check (bucket_id = 'thumbnails' and public.is_admin());
create policy "Admins can delete thumbnails" on storage.objects
  for delete using (bucket_id = 'thumbnails' and public.is_admin());

