import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Gateway to English',
  description:
    'Learn about Gateway to English — a 100% free library of English grammar, creative writing, vocabulary, and exam prep PDFs.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
      <div className="sticker-card bg-[#FFC933] text-[#1B1B3A] p-8 space-y-3">
        <span className="sticker-pill inline-block rounded-full bg-white px-3 py-1 text-xs font-black">
          Our Mission
        </span>
        <h1 className="font-display font-black text-4xl sm:text-5xl">
          Making clear English notes free for everyone.
        </h1>
      </div>

      <div className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-10 note-prose">
        <p>
          <strong>Gateway to English</strong> is a free, open study library built for students, teachers, competitive exam candidates, and self-learners around the world.
        </p>
        <h2>What You Will Find Here</h2>
        <ul>
          <li>Structured grammar notes covering all 8 parts of speech, 12 verb tenses, active/passive voice, narration, and punctuation.</li>
          <li>Creative writing blueprints for essays, formal/informal letters, stories, paragraphs, poems, and dialogues.</li>
          <li>Vocabulary builders including idioms, phrasal verbs, synonyms, antonyms, and one-word substitutions.</li>
          <li>Exam preparation guides tailored for IELTS, TOEFL, school boards, and competitive entrance tests.</li>
        </ul>
        <p>
          Every note combines readable on-page explanations with a clean, printable PDF you can save for offline study.
        </p>
        <div className="pt-4">
          <Link
            href="/categories"
            className="sticker-btn inline-block rounded-xl bg-[#FF5A4E] px-6 py-2.5 text-sm font-black text-white no-underline"
          >
            Browse Free PDFs
          </Link>
        </div>
      </div>
    </div>
  );
}

