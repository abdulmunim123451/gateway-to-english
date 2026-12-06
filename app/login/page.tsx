'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { LogIn, AlertCircle, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get('redirect');
  const callbackError = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState(
    callbackError === 'auth_callback_failed'
      ? 'Email confirmation link expired or was invalid. Please sign in or request a new link.'
      : ''
  );
  const [info, setInfo] = useState('');

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) {
          const target =
            redirectParam && redirectParam.startsWith('/')
              ? redirectParam
              : data.profile?.role === 'admin'
              ? '/admin'
              : '/dashboard';
          router.replace(target);
        }
      })
      .catch(() => {});
  }, [router, redirectParam]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setError('Supabase is not configured yet. Add your keys in .env.local to enable login.');
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // Fetch role from /api/auth/me (also ensures public.users row exists)
    let target = '/dashboard';
    try {
      const meRes = await fetch('/api/auth/me');
      if (meRes.ok) {
        const me = await meRes.json();
        if (redirectParam && redirectParam.startsWith('/')) {
          target = redirectParam;
        } else if (me.profile?.role === 'admin') {
          target = '/admin';
        }
      }
    } catch {
      // Default to /dashboard
    }

    router.push(target);
    router.refresh();
  }

  async function handleResendConfirmation() {
    if (!email.trim()) {
      setError('Enter your email address first to resend confirmation.');
      return;
    }
    const supabase = createClient();
    if (!supabase) return;
    setResending(true);
    setError('');
    const { error: resendErr } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setResending(false);
    if (resendErr) {
      setError(resendErr.message);
    } else {
      setInfo('Confirmation email sent! Please check your inbox.');
    }
  }

  return (
    <div className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-6">
      <div className="space-y-2 text-center">
        <span className="sticker-pill inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC933] text-[#1B1B3A] mx-auto">
          <LogIn className="h-6 w-6" />
        </span>
        <h1 className="font-display font-black text-3xl">Welcome Back</h1>
        <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
          Sign in to access your saved PDFs and study dashboard.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="space-y-2 rounded-xl border-2 border-[#1B1B3A] bg-[#FF5A4E]/15 p-3 text-xs font-bold text-[#FF5A4E]"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
          {error.toLowerCase().includes('confirm') && (
            <button
              type="button"
              onClick={handleResendConfirmation}
              disabled={resending}
              className="underline font-black cursor-pointer"
            >
              {resending ? 'Sending...' : 'Resend confirmation email'}
            </button>
          )}
        </div>
      )}

      {info && (
        <div className="flex items-start gap-2 rounded-xl border-2 border-[#1B1B3A] bg-[#3DDC97]/20 p-3 text-xs font-bold text-[#1B1B3A] dark:text-[#F6F1E6]">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#3DDC97]" />
          <span>{info}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-xs font-black uppercase tracking-wider mb-1.5">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2.5 text-sm font-medium"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="block text-xs font-black uppercase tracking-wider mb-1.5">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            required
            minLength={6}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2.5 text-sm font-medium"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="sticker-btn w-full rounded-xl bg-[#FF5A4E] py-3 text-sm font-black text-white cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-xs font-bold text-[#52527A] dark:text-[#B8B5D0]">
        New to Gateway to English?{' '}
        <Link href="/signup" className="text-[#FF5A4E] hover:underline">
          Create a free account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <Suspense
        fallback={
          <div className="sticker-card bg-white dark:bg-[#212142] p-8 text-center text-sm font-bold">
            Loading sign in...
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
