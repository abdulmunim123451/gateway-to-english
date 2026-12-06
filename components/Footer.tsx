'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';

export function Footer({
  tagline = '100% free, printable English grammar, creative writing, and exam prep PDFs—crafted for students, teachers, and lifelong learners.',
}: {
  tagline?: string;
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Could not subscribe. Try again.');
      } else {
        setStatus('success');
        setMessage(data.message || 'Subscribed! Weekly PDFs are on their way.');
        setEmail('');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  return (
    <footer className="mt-auto border-t-[3px] border-[#1B1B3A] bg-[#1B1B3A] text-[#FFF6E5]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5A4E] text-white font-display font-black text-xl border-2 border-[#FFF6E5]">
                G
              </span>
              <span className="font-display font-black text-xl">
                Gateway to English
              </span>
            </div>
            <p className="text-sm text-[#FFF6E5]/80 max-w-sm leading-relaxed">
              {tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-black text-base text-[#FFC933]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#FFF6E5]/85">
              <li>
                <Link href="/categories" className="hover:text-[#FFC933] transition-colors">
                  All Categories
                </Link>
              </li>
              <li>
                <Link href="/category/parts-of-speech" className="hover:text-[#FFC933] transition-colors">
                  Parts of Speech
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFC933] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFC933] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#FFC933] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FFC933] transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-black text-base text-[#3DDC97]">
              Get New PDFs Weekly
            </h3>
            <p className="text-sm text-[#FFF6E5]/80">
              Join learners receiving fresh grammar cheat sheets and writing guides.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1B1B3A]/60" />
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border-2 border-[#FFF6E5] bg-[#FFF6E5] pl-9 pr-3 py-2 text-sm text-[#1B1B3A] placeholder:text-[#1B1B3A]/50 font-medium"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="rounded-xl border-2 border-[#FFF6E5] bg-[#FFC933] px-4 py-2 text-sm font-bold text-[#1B1B3A] hover:bg-[#ffda66] transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? 'Joining...' : 'Join Free'}
              </button>
            </form>
            {status === 'success' && (
              <p className="flex items-center gap-1.5 text-xs text-[#3DDC97] font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {message}
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-1.5 text-xs text-[#FF5A4E] font-medium">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FFF6E5]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF6E5]/70">
          <p>© 2026 Gateway to English. Free educational resource.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-[#FFF6E5]">About</Link>
            <Link href="/contact" className="hover:text-[#FFF6E5]">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-[#FFF6E5]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#FFF6E5]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

