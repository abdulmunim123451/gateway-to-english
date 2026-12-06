import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { Bookmark, BookOpen, LogIn } from 'lucide-react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getAllDocuments } from '@/lib/data';
import { NoteCard } from '@/components/NoteCard';
import { SkeletonCard } from '@/components/SkeletonCard';
import { SignOutButton } from '@/components/SignOutButton';

export const metadata: Metadata = {
  title: 'My Study Dashboard',
  description: 'View your saved English grammar and creative writing PDFs.',
  robots: { index: false, follow: false },
};

async function DashboardContent() {
  await connection();
  const supabase = await createServerSupabaseClient();
  let userEmail: string | null = null;
  let savedIds = new Set<string>();

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      userEmail = user.email ?? null;
      const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('document_id')
        .eq('user_id', user.id);
      if (bookmarks) {
        savedIds = new Set(bookmarks.map((b) => b.document_id));
      }
    }
  }

  const allDocs = await getAllDocuments();
  const savedDocs = allDocs.filter((d) => savedIds.has(d.id));

  if (!userEmail) {
    return (
      <div className="sticker-card bg-white dark:bg-[#212142] p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto">
        <LogIn className="h-10 w-10 mx-auto text-[#FF5A4E]" />
        <h1 className="font-display font-black text-3xl">Sign in to view your saved notes</h1>
        <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
          Create a free account to bookmark your favorite grammar charts and creative writing PDFs across devices.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/login"
            className="sticker-btn rounded-xl bg-[#FF5A4E] px-5 py-2.5 text-sm font-black text-white"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="sticker-btn rounded-xl bg-[#FFC933] px-5 py-2.5 text-sm font-black text-[#1B1B3A]"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="sticker-card bg-[#FFC933] text-[#1B1B3A] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider">
            Student Dashboard
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl mt-1">
            Welcome, {userEmail}
          </h1>
        </div>
        <SignOutButton />
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Bookmark className="h-5 w-5 text-[#FF5A4E]" />
          <h2 className="font-display font-black text-2xl">
            Saved Notes ({savedDocs.length})
          </h2>
        </div>

        {savedDocs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedDocs.map((doc) => (
              <NoteCard key={doc.id} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="sticker-card bg-white dark:bg-[#212142] p-8 text-center space-y-3">
            <BookOpen className="h-9 w-9 mx-auto text-[#6BB6FF]" />
            <h3 className="font-display font-black text-xl">No saved notes yet</h3>
            <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
              Click the heart icon on any study note page to save it here for quick revision.
            </p>
            <Link
              href="/categories"
              className="sticker-btn inline-block rounded-xl bg-[#3DDC97] px-5 py-2 text-sm font-black text-[#1B1B3A]"
            >
              Explore PDFs
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default function DashboardPage() {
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
        <DashboardContent />
      </Suspense>
    </div>
  );
}

