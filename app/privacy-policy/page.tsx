import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Gateway to English.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-10 note-prose">
        <h1 className="font-display font-black text-3xl sm:text-4xl mb-4">
          Privacy Policy
        </h1>
        <p>
          <strong>Last updated:</strong> December 2026
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          You can browse and download all PDFs on Gateway to English without creating an account. If you choose to create an account or subscribe to our newsletter, we store your email address and saved bookmarks securely in Supabase.
        </p>
        <h2>2. Analytics & Cookies</h2>
        <p>
          We use privacy-conscious analytics (Google Analytics 4, when enabled) to understand which study topics are most helpful and improve site performance. We never sell your personal data.
        </p>
        <h2>3. Your Rights</h2>
        <p>
          You may request deletion of your account or newsletter subscription at any time by contacting hello@gatewaytoenglish.com.
        </p>
      </div>
    </div>
  );
}

