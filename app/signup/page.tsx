'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setError('Supabase is not configured yet. Add your keys in .env.local to enable signup.');
      setLoading(false);
      return;
    }

    const { data, error: authError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: { name: name.trim() },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // Supabase returns empty identities array if email is already registered
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      setError('An account with this email already exists. Please sign in instead.');
      setLoading(false);
      return;
    }

    // If email confirmation is disabled, session is immediately active
    if (data.session) {
      await fetch('/api/auth/me').catch(() => {});
      router.push('/dashboard');
      router.refresh();
      return;
    }

    setSuccess(true);
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <span className="sticker-pill inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3DDC97] text-[#1B1B3A] mx-auto">
            <UserPlus className="h-6 w-6" />
          </span>
          <h1 className="font-display font-black text-3xl">Create Free Account</h1>
          <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
            Bookmark PDFs, track your study history, and build your personal library.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border-2 border-[#1B1B3A] bg-[#FF5A4E]/15 p-3 text-xs font-bold text-[#FF5A4E]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div className="rounded-2xl border-2 border-[#1B1B3A] bg-[#3DDC97]/20 p-5 text-center space-y-3">
            <CheckCircle2 className="h-8 w-8 mx-auto text-[#3DDC97]" />
            <h2 className="font-display font-black text-xl">Check your inbox!</h2>
            <p className="text-xs font-medium text-[#52527A] dark:text-[#B8B5D0]">
              We sent a confirmation link to <strong>{email}</strong>. Click the link to verify your account and sign in.
            </p>
            <Link
              href="/login"
              className="sticker-btn inline-block rounded-xl bg-[#FFC933] px-5 py-2 text-sm font-black text-[#1B1B3A]"
            >
              Go to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="signup-name" className="block text-xs font-black uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ayesha Khan"
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2.5 text-sm font-medium"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-xs font-black uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                id="signup-email"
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
              <label htmlFor="signup-password" className="block text-xs font-black uppercase tracking-wider mb-1.5">
                Password (min 6 chars)
              </label>
              <input
                id="signup-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2.5 text-sm font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="sticker-btn w-full rounded-xl bg-[#3DDC97] py-3 text-sm font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Sign Up Free'}
            </button>
          </form>
        )}

        <p className="text-center text-xs font-bold text-[#52527A] dark:text-[#B8B5D0]">
          Already have an account?{' '}
          <Link href="/login" className="text-[#FF5A4E] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
