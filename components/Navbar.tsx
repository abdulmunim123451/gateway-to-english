'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Moon, Sun, Menu, X, Bookmark, LogOut } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { createClient } from '@/lib/supabase/client';

interface NavAuthState {
  email: string | null;
  role: 'user' | 'admin' | null;
}

export function Navbar() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auth, setAuth] = useState<NavAuthState>({ email: null, role: null });

  useEffect(() => {
    let active = true;

    async function loadAuth() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok && active) {
          const data = await res.json();
          setAuth({
            email: data.user?.email ?? null,
            role: data.profile?.role ?? null,
          });
        }
      } catch {
        // Ignore
      }
    }

    loadAuth();

    const supabase = createClient();
    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadAuth();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAuth({ email: null, role: null });
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b-[2.5px] border-[#1B1B3A] dark:border-[#0B0B19] bg-[#FFF6E5]/95 dark:bg-[#15152B]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-visible:rounded-xl"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5A4E] text-white font-display font-black text-xl border-[2.5px] border-[#1B1B3A] shadow-[3px_3px_0_#1B1B3A] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
          >
            G
          </span>
          <span className="font-display font-black text-lg sm:text-xl tracking-tight text-[#1B1B3A] dark:text-[#F6F1E6]">
            Gateway to English
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 font-medium text-sm">
          <Link
            href="/categories"
            className="hover:text-[#FF5A4E] transition-colors font-semibold"
          >
            Categories
          </Link>
          <Link
            href="/search"
            className="hover:text-[#FF5A4E] transition-colors font-semibold"
          >
            Search
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 hover:text-[#FF5A4E] transition-colors font-semibold"
          >
            <Bookmark className="h-4 w-4" />
            Saved
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="sticker-btn inline-flex items-center gap-1.5 rounded-full bg-[#FFC933] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#1B1B3A] cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {auth.email ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="hidden sm:inline-flex items-center gap-1.5 sticker-btn rounded-full bg-[#FFFFFF] dark:bg-[#212142] px-4 py-1.5 text-sm font-bold text-[#1B1B3A] dark:text-[#F6F1E6] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex sticker-btn rounded-full bg-[#FFFFFF] dark:bg-[#212142] px-4 py-1.5 text-sm font-bold text-[#1B1B3A] dark:text-[#F6F1E6]"
            >
              Sign In
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden sticker-btn rounded-xl bg-white dark:bg-[#212142] p-2 text-[#1B1B3A] dark:text-[#F6F1E6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t-[2.5px] border-[#1B1B3A] dark:border-[#0B0B19] bg-[#FFF6E5] dark:bg-[#15152B] px-4 py-4 space-y-3">
          <Link
            href="/categories"
            onClick={() => setMobileOpen(false)}
            className="block font-bold py-1.5 hover:text-[#FF5A4E]"
          >
            Categories
          </Link>
          <Link
            href="/search"
            onClick={() => setMobileOpen(false)}
            className="block font-bold py-1.5 hover:text-[#FF5A4E]"
          >
            Search Library
          </Link>
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="block font-bold py-1.5 hover:text-[#FF5A4E]"
          >
            Saved Notes (Dashboard)
          </Link>
          <div className="flex gap-2 pt-2">
            {auth.email ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="sticker-btn flex-1 text-center rounded-full bg-[#FFC933] px-4 py-2 text-sm font-bold text-[#1B1B3A] cursor-pointer"
              >
                Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="sticker-btn flex-1 text-center rounded-full bg-[#FFC933] px-4 py-2 text-sm font-bold text-[#1B1B3A]"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
