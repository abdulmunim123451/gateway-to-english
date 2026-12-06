'use client';

import Link from 'next/link';
import { Download, FileText, Eye } from 'lucide-react';
import type { DocumentItem } from '@/types/database';

const LEVEL_STYLES: Record<string, string> = {
  beginner: 'bg-[#3DDC97] text-[#1B1B3A]',
  medium: 'bg-[#FFC933] text-[#1B1B3A]',
  advanced: 'bg-[#B9A3FF] text-[#1B1B3A]',
};

export function NoteCard({ doc }: { doc: DocumentItem }) {
  const levelClass = LEVEL_STYLES[doc.level] ?? 'bg-[#6BB6FF] text-[#1B1B3A]';

  async function handleQuickDownload(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await fetch(`/api/documents/${doc.id}/download`, { method: 'POST' });
    } catch {
      // Proceed with download even if counter request fails
    }
    const link = document.createElement('a');
    link.href = doc.file_url;
    link.download = `${doc.slug}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <article className="sticker-card sticker-card-hover bg-white dark:bg-[#212142] p-5 flex flex-col justify-between gap-4">
      <div>
        {/* Mini Paper Preview + Badges */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <Link
            href={`/notes/${doc.slug}`}
            aria-label={`Preview ${doc.title}`}
            className="relative flex h-20 w-16 shrink-0 flex-col justify-between rounded-lg border-2 border-[#1B1B3A] bg-[#FFF6E5] p-2 shadow-[3px_3px_0_#1B1B3A]"
          >
            <div className="space-y-1">
              <div className="h-1.5 w-8 rounded bg-[#FF5A4E]" />
              <div className="h-1 w-full rounded bg-[#1B1B3A]/25" />
              <div className="h-1 w-5/6 rounded bg-[#1B1B3A]/25" />
              <div className="h-1 w-4/6 rounded bg-[#1B1B3A]/25" />
            </div>
            <span className="self-end text-[9px] font-black uppercase tracking-wider text-[#1B1B3A]">
              PDF
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span
              className={`rounded-full border-2 border-[#1B1B3A] px-2.5 py-0.5 text-xs font-extrabold capitalize ${levelClass}`}
            >
              {doc.level}
            </span>
            <span className="rounded-full border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-2.5 py-0.5 text-xs font-bold">
              {doc.pages} pgs
            </span>
          </div>
        </div>

        {/* Category Pill */}
        {doc.category && (
          <Link
            href={`/category/${doc.category.slug}`}
            className="inline-block text-xs font-bold uppercase tracking-wider text-[#FF5A4E] hover:underline mb-1"
          >
            {doc.category.name}
          </Link>
        )}

        {/* Title & Description */}
        <Link href={`/notes/${doc.slug}`} className="block group">
          <h3 className="font-display font-black text-lg leading-snug text-[#1B1B3A] dark:text-[#F6F1E6] group-hover:text-[#FF5A4E] transition-colors line-clamp-2">
            {doc.title}
          </h3>
        </Link>
        <p className="mt-1.5 text-sm text-[#52527A] dark:text-[#B8B5D0] line-clamp-2 leading-relaxed">
          {doc.description}
        </p>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t-2 border-dashed border-[#1B1B3A]/15 dark:border-[#F6F1E6]/15 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-semibold text-[#52527A] dark:text-[#B8B5D0]">
          <span className="inline-flex items-center gap-1" title="Downloads">
            <FileText className="h-3.5 w-3.5" />
            {doc.download_count.toLocaleString()}
          </span>
          <span className="inline-flex items-center gap-1" title="Views">
            <Eye className="h-3.5 w-3.5" />
            {doc.view_count.toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          onClick={handleQuickDownload}
          aria-label={`Download ${doc.title} PDF`}
          className="sticker-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFC933] px-3.5 py-1.5 text-xs font-black text-[#1B1B3A] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </button>
      </div>
    </article>
  );
}

