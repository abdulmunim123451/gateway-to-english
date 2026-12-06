import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { SearchX } from 'lucide-react';
import { searchDocuments } from '@/lib/data';
import { SmartSearchBar } from '@/components/SmartSearchBar';
import { NoteCard } from '@/components/NoteCard';
import { SkeletonCard } from '@/components/SkeletonCard';

export const metadata: Metadata = {
  title: 'Search English PDFs & Study Notes',
  description:
    'Search free English grammar, parts of speech, tenses, creative writing, and exam prep PDFs.',
  alternates: { canonical: '/search' },
};

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const q = (sp.q ?? '').trim();
  const results = await searchDocuments(q);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="font-display font-black text-3xl sm:text-4xl">
          {q ? `Results for “${q}”` : 'Search the Library'}
        </h1>
        <SmartSearchBar initialQuery={q} showChips />
      </div>

      <p className="text-sm font-bold text-[#52527A] dark:text-[#B8B5D0]">
        Showing {results.length} matching PDF{results.length === 1 ? '' : 's'}
      </p>

      {results.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((doc) => (
            <NoteCard key={doc.id} doc={doc} />
          ))}
        </div>
      ) : (
        <div className="sticker-card bg-white dark:bg-[#212142] p-10 text-center space-y-3">
          <SearchX className="h-10 w-10 mx-auto text-[#FF5A4E]" />
          <h2 className="font-display font-black text-2xl">
            No notes found for “{q}”
          </h2>
          <p className="text-sm text-[#52527A] dark:text-[#B8B5D0] max-w-md mx-auto">
            Try a broader keyword like <strong>Noun</strong>, <strong>Tenses</strong>, <strong>Essay</strong>, or <strong>Idioms</strong>.
          </p>
          <div className="pt-2">
            <Link
              href="/categories"
              className="sticker-btn inline-block rounded-xl bg-[#FFC933] px-5 py-2 text-sm font-black text-[#1B1B3A]"
            >
              Browse All Categories
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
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
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

