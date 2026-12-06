'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';

export function BookmarkButton({ documentId }: { documentId: string }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/bookmarks?documentId=${encodeURIComponent(documentId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.bookmarked === 'boolean') {
          setSaved(data.bookmarked);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [documentId]);

  async function toggleBookmark() {
    setLoading(true);
    try {
      const res = await fetch('/api/bookmarks', {
        method: saved ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentId }),
      });

      if (res.status === 401) {
        router.push('/login');
        return;
      }

      if (res.ok) {
        setSaved((prev) => !prev);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleBookmark}
      disabled={loading}
      aria-label={saved ? 'Remove from saved notes' : 'Save note to dashboard'}
      aria-pressed={saved}
      className={`sticker-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-black cursor-pointer transition-colors ${
        saved
          ? 'bg-[#FF5A4E] text-white'
          : 'bg-white dark:bg-[#212142] text-[#1B1B3A] dark:text-[#F6F1E6]'
      }`}
    >
      <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
      <span>{saved ? 'Saved' : 'Save Note'}</span>
    </button>
  );
}

