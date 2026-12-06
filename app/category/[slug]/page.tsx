import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ChevronRight, FolderOpen } from 'lucide-react';
import { getAllCategories, getCategoryBySlug, getDocumentsByCategorySlug } from '@/lib/data';
import { NoteCard } from '@/components/NoteCard';
import { SkeletonCard } from '@/components/SkeletonCard';
import type { DocumentLevel } from '@/types/database';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ level?: string; sort?: string; page?: string }>;
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return { title: 'Category Not Found' };
  }
  const title = `${category.name} Notes & Free PDFs`;
  const description =
    category.description?.slice(0, 155) ||
    `Download free ${category.name} study notes, examples, and printable PDFs on Gateway to English.`;

  return {
    title,
    description,
    alternates: { canonical: `/category/${slug}` },
    openGraph: { title, description },
  };
}

async function CategoryContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ level?: string; sort?: string; page?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const level = (['beginner', 'medium', 'advanced'].includes(sp.level || '')
    ? sp.level
    : 'all') as DocumentLevel | 'all';
  const sort = (['newest', 'popular', 'title'].includes(sp.sort || '')
    ? sp.sort
    : 'popular') as 'newest' | 'popular' | 'title';
  const page = Math.max(1, Number(sp.page || '1') || 1);

  const data = await getDocumentsByCategorySlug(slug, {
    level,
    sort,
    page,
    pageSize: 9,
  });

  if (!data.category) {
    notFound();
  }

  const { category, subcategories, documents, total, totalPages } = data;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gatewaytoenglish.com';

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${siteUrl}/categories` },
      { '@type': 'ListItem', position: 3, name: category.name, item: `${siteUrl}/category/${category.slug}` },
    ],
  };

  const buildUrl = (next: { level?: string; sort?: string; page?: number }) => {
    const p = new URLSearchParams();
    const l = next.level ?? level;
    const s = next.sort ?? sort;
    const pg = next.page ?? 1;
    if (l !== 'all') p.set('level', l);
    if (s !== 'popular') p.set('sort', s);
    if (pg > 1) p.set('page', String(pg));
    const qs = p.toString();
    return `/category/${slug}${qs ? `?${qs}` : ''}`;
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-bold text-[#52527A] dark:text-[#B8B5D0]">
        <Link href="/" className="hover:text-[#FF5A4E]">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/categories" className="hover:text-[#FF5A4E]">Categories</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-[#1B1B3A] dark:text-[#F6F1E6]">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="sticker-card bg-[#FFC933] text-[#1B1B3A] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B1B3A] bg-white px-3 py-0.5 text-xs font-black">
            <span>{category.icon || '📚'}</span>
            <span>{total} Free PDF{total === 1 ? '' : 's'}</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-sm sm:text-base font-medium opacity-90">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {/* Subcategory Pills */}
      {subcategories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-[#52527A] dark:text-[#B8B5D0] mr-1">
            Subtopics:
          </span>
          {subcategories.map((sub) => (
            <Link
              key={sub.id}
              href={`/category/${sub.slug}`}
              className="sticker-pill rounded-full bg-white dark:bg-[#212142] px-3.5 py-1 text-xs font-bold hover:bg-[#3DDC97] hover:text-[#1B1B3A] transition-colors"
            >
              {sub.name}
            </Link>
          ))}
        </div>
      )}

      {/* Filters & Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider mr-1">Level:</span>
          {(['all', 'beginner', 'medium', 'advanced'] as const).map((lv) => (
            <Link
              key={lv}
              href={buildUrl({ level: lv, page: 1 })}
              className={`rounded-full border-2 border-[#1B1B3A] px-3 py-1 text-xs font-bold capitalize transition-colors ${
                level === lv
                  ? 'bg-[#FF5A4E] text-white'
                  : 'bg-[#FFF6E5] dark:bg-[#15152B] hover:bg-[#FFC933] hover:text-[#1B1B3A]'
              }`}
            >
              {lv}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider mr-1">Sort:</span>
          {[
            { key: 'popular', label: 'Most Downloaded' },
            { key: 'newest', label: 'Newest' },
            { key: 'title', label: 'A–Z' },
          ].map((opt) => (
            <Link
              key={opt.key}
              href={buildUrl({ sort: opt.key, page: 1 })}
              className={`rounded-full border-2 border-[#1B1B3A] px-3 py-1 text-xs font-bold transition-colors ${
                sort === opt.key
                  ? 'bg-[#1B1B3A] text-[#FFF6E5]'
                  : 'bg-[#FFF6E5] dark:bg-[#15152B] hover:bg-[#FFC933] hover:text-[#1B1B3A]'
              }`}
            >
              {opt.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Document Grid or Empty State */}
      {documents.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <NoteCard key={doc.id} doc={doc} />
          ))}
        </div>
      ) : (
        <div className="sticker-card bg-white dark:bg-[#212142] p-10 text-center space-y-3">
          <FolderOpen className="h-10 w-10 mx-auto text-[#FF5A4E]" />
          <h2 className="font-display font-black text-2xl">No PDFs match this filter yet</h2>
          <p className="text-sm text-[#52527A] dark:text-[#B8B5D0] max-w-md mx-auto">
            Try clearing the level filter or browse another shelf in our free English library.
          </p>
          <div className="pt-2">
            <Link
              href={`/category/${slug}`}
              className="sticker-btn inline-block rounded-xl bg-[#FFC933] px-5 py-2 text-sm font-black text-[#1B1B3A]"
            >
              Reset Filters
            </Link>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
            <Link
              key={pNum}
              href={buildUrl({ page: pNum })}
              className={`sticker-btn rounded-xl px-4 py-2 text-sm font-black ${
                pNum === page
                  ? 'bg-[#FF5A4E] text-white'
                  : 'bg-white dark:bg-[#212142]'
              }`}
            >
              {pNum}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        }
      >
        <CategoryContent params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

