import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of Use for Gateway to English free educational PDFs.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-10 note-prose">
        <h1 className="font-display font-black text-3xl sm:text-4xl mb-4">
          Terms of Use
        </h1>
        <p>
          <strong>Last updated:</strong> December 2026
        </p>
        <h2>1. Free Educational License</h2>
        <p>
          All study notes and PDFs on Gateway to English are provided free of charge for personal study, classroom teaching, and non-commercial educational use.
        </p>
        <h2>2. Restrictions</h2>
        <p>
          You may not repackage, resell, or redistribute our PDFs for commercial gain without written permission.
        </p>
        <h2>3. Disclaimer</h2>
        <p>
          While we carefully review every grammar rule and exam guide, materials are provided “as is” for educational reference.
        </p>
      </div>
    </div>
  );
}

