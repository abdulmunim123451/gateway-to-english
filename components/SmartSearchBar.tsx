'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, FileText, ArrowRight, Loader2 } from 'lucide-react';
import type { DocumentItem } from '@/types/database';

const TOPIC_CHIPS = ['Noun', 'Verb', 'Tenses', 'Essay', 'Idioms'];

export function SmartSearchBar({
  initialQuery = '',
  showChips = true,
}: {
  initialQuery?: string;
  showChips?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}&limit=5`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.results ?? []);
          setOpen(true);
        }
      } catch {
        // Ignore transient network errors during typing
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  }

  function handleChipClick(chip: string) {
    setQuery(chip);
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(chip)}`);
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search English PDFs"
        className="flex items-center rounded-2xl border-[3px] border-[#1B1B3A] bg-white dark:bg-[#212142] p-1.5 shadow-[6px_6px_0_#1B1B3A] dark:shadow-[6px_6px_0_#0B0B19]"
      >
        <Search className="ml-3 h-5 w-5 shrink-0 text-[#52527A] dark:text-[#B8B5D0]" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (!val.trim()) {
              setSuggestions([]);
              setOpen(false);
            }
          }}
          onFocus={() => {
            if (suggestions.length > 0) setOpen(true);
          }}
          placeholder="Search noun, tenses, essay, idioms..."
          aria-label="Search notes and PDFs"
          className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base font-medium text-[#1B1B3A] dark:text-[#F6F1E6] placeholder:text-[#52527A]/70 dark:placeholder:text-[#B8B5D0]/60 focus:outline-none"
        />
        {loading && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#FF5A4E] shrink-0" />
        )}
        <button
          type="submit"
          className="sticker-btn shrink-0 rounded-xl bg-[#FF5A4E] px-5 py-2.5 text-sm font-black text-white cursor-pointer"
        >
          Search
        </button>
      </form>

      {/* Live Suggestions Dropdown */}
      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 rounded-2xl border-[2.5px] border-[#1B1B3A] bg-white dark:bg-[#212142] p-2 shadow-[6px_6px_0_#1B1B3A] dark:shadow-[6px_6px_0_#0B0B19]">
          <ul role="listbox" aria-label="Search suggestions" className="divide-y divide-[#1B1B3A]/10 dark:divide-white/10">
            {suggestions.map((doc) => (
              <li key={doc.id}>
                <Link
                  href={`/notes/${doc.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-[#FFF6E5] dark:hover:bg-[#15152B] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-4 w-4 shrink-0 text-[#FF5A4E]" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#1B1B3A] dark:text-[#F6F1E6]">
                        {doc.title}
                      </p>
                      <p className="truncate text-xs text-[#52527A] dark:text-[#B8B5D0]">
                        {doc.category?.name ?? 'English Notes'} • {doc.pages} pages
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#52527A]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Topic Chips */}
      {showChips && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#52527A] dark:text-[#B8B5D0] mr-1">
            Popular:
          </span>
          {TOPIC_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleChipClick(chip)}
              className="sticker-pill rounded-full bg-white dark:bg-[#212142] px-3.5 py-1 text-xs font-bold text-[#1B1B3A] dark:text-[#F6F1E6] hover:bg-[#FFC933] hover:text-[#1B1B3A] transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

