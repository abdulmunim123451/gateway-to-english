import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { ShieldAlert } from 'lucide-react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getAllCategories, getAllDocuments } from '@/lib/data';
import { AdminPanelClient } from '@/components/AdminPanelClient';
import { SkeletonCard } from '@/components/SkeletonCard';

export const metadata: Metadata = {
  title: 'Admin Panel',
  robots: { index: false, follow: false },
};

async function AdminContent() {
  await connection();
  const supabase = await createServerSupabaseClient();
  let isAdmin = false;
  let signedInEmail: string | null = null;

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      signedInEmail = user.email ?? null;
      const { data: profile } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      isAdmin = profile?.role === 'admin';
    }
  }

  if (!isAdmin) {
    return (
      <div className="sticker-card bg-white dark:bg-[#212142] p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto">
        <ShieldAlert className="h-10 w-10 mx-auto text-[#FF5A4E]" />
        <h1 className="font-display font-black text-3xl">Admin Access Required</h1>
        <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
          {signedInEmail
            ? `Signed in as ${signedInEmail}, which does not have administrator privileges.`
            : 'This panel is protected by Supabase Row Level Security. Please sign in with an administrator account.'}
        </p>
        <div className="pt-2 flex justify-center gap-3">
          {!signedInEmail ? (
            <Link
              href="/login?redirect=/admin"
              className="sticker-btn inline-block rounded-xl bg-[#FF5A4E] px-6 py-2.5 text-sm font-black text-white"
            >
              Sign In as Admin
            </Link>
          ) : (
            <Link
              href="/dashboard"
              className="sticker-btn inline-block rounded-xl bg-[#FFC933] px-6 py-2.5 text-sm font-black text-[#1B1B3A]"
            >
              Go to My Dashboard
            </Link>
          )}
        </div>
      </div>
    );
  }

  const [docs, categories] = await Promise.all([
    getAllDocuments(),
    getAllCategories(),
  ]);

  return (
    <div className="space-y-8">
      <div className="sticker-card bg-[#B9A3FF] text-[#1B1B3A] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider">
            Protected Workspace • {signedInEmail}
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl mt-1">
            Gateway to English — Admin Studio
          </h1>
        </div>
        <Link
          href="/admin/content"
          className="sticker-btn rounded-xl bg-[#FFC933] px-5 py-2.5 text-sm font-black text-[#1B1B3A]"
        >
          Open Content Manager →
        </Link>
      </div>
      <AdminPanelClient initialDocs={docs} initialCategories={categories} />
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        }
      >
        <AdminContent />
      </Suspense>
    </div>
  );
}
