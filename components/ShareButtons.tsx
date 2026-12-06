'use client';

import { useState } from 'react';
import { Share2, Check, Copy } from 'lucide-react';

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(`${title} — Free PDF on Gateway to English`);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#52527A] dark:text-[#B8B5D0] mr-1">
        <Share2 className="h-3.5 w-3.5" /> Share:
      </span>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="sticker-pill rounded-full bg-[#3DDC97] px-3 py-1 text-xs font-black text-[#1B1B3A]"
      >
        WhatsApp
      </a>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="sticker-pill rounded-full bg-[#6BB6FF] px-3 py-1 text-xs font-black text-[#1B1B3A]"
      >
        Facebook
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="sticker-pill rounded-full bg-[#1B1B3A] px-3 py-1 text-xs font-black text-white"
      >
        X
      </a>

      <button
        type="button"
        onClick={copyLink}
        className="sticker-pill inline-flex items-center gap-1 rounded-full bg-white dark:bg-[#212142] px-3 py-1 text-xs font-black cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#3DDC97]" /> Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" /> Copy Link
          </>
        )}
      </button>
    </div>
  );
}

