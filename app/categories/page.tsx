import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllCategories } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Categories — Free English PDFs',
  description:
    'Browse all English grammar, creative writing, vocabulary, exam prep, speaking, and worksheet PDF categories.',
  alternates: { canonical: '/categories' },
};

const BG_CYCLE = [
  'bg-[#FF5A4E] text-white',
  'bg-[#FFC933] text-[#1B1B3A]',
  'bg-[#3DDC97] text-[#1B1B3A]',
  'bg-[#6BB6FF] text-[#1B1B3A]',
  'bg-[#B9A3FF] text-[#1B1B3A]',
];

export default async function CategoriesPage() {
  const categories = await getAllCategories();
  const topLevel = categories.filter((c) => !c.parent_id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
      <div className="space-y-3">
        <span className="sticker-pill inline-block rounded-full bg-[#FFC933] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#1B1B3A]">
          Full Library
        </span>
        <h1 className="font-display font-black text-4xl sm:text-5xl">
          All Study Categories
        </h1>
        <p className="text-base text-[#52527A] dark:text-[#B8B5D0] max-w-2xl">
          Explore every shelf in Gateway to English—from foundational parts of speech to IELTS Band 8+ writing blueprints.
        </p>
      </div>

      <div className="space-y-10">
        {topLevel.map((parent, idx) => {
          const children = categories.filter((c) => c.parent_id === parent.id);
          return (
            <section
              key={parent.id}
              className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border-[2.5px] border-[#1B1B3A] shadow-[3px_3px_0_#1B1B3A] font-display font-black text-2xl ${
                      BG_CYCLE[idx % BG_CYCLE.length]
                    }`}
                  >
                    {parent.icon || '📚'}
                  </span>
                  <div>
                    <Link href={`/category/${parent.slug}`} className="hover:text-[#FF5A4E]">
                      <h2 className="font-display font-black text-2xl sm:text-3xl">
                        {parent.name}
                      </h2>
                    </Link>
                    {parent.description && (
                      <p className="text-sm text-[#52527A] dark:text-[#B8B5D0] mt-0.5">
                        {parent.description}
                      </p>
                    )}
                  </div>
                </div>
                <Link
                  href={`/category/${parent.slug}`}
                  className="sticker-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFC933] px-4 py-2 text-xs font-black text-[#1B1B3A]"
                >
                  Open Shelf <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {children.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {children.map((sub) => (
                    <Link
                      key={sub.id}
                      href={`/category/${sub.slug}`}
                      className="rounded-xl border-2 border-[#1B1B3A] dark:border-[#0B0B19] bg-[#FFF6E5] dark:bg-[#15152B] p-3.5 hover:bg-[#FFC933] hover:text-[#1B1B3A] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="font-bold text-sm truncate">
                        {sub.icon ? `${sub.icon} ` : ''}
                        {sub.name}
                      </span>
                      {sub.short_form && (
                        <span className="rounded-full border border-[#1B1B3A] bg-white px-2 py-0.5 text-[10px] font-black text-[#1B1B3A]">
                          {sub.short_form}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

