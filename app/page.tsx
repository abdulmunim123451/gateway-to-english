import Link from 'next/link';
import { ArrowRight, Sparkles, Flame } from 'lucide-react';
import { HomeHero } from '@/components/HomeHero';
import { NoteCard } from '@/components/NoteCard';
import {
  getAllCategories,
  getFeaturedDocuments,
  getTrendingDocuments,
} from '@/lib/data';
import { getSiteContentMap } from '@/lib/site-content';

const SHELVES = [
  {
    name: 'Grammar',
    slug: 'grammar',
    symbol: 'Aa',
    desc: 'Parts of speech, tenses, voice, narration & punctuation.',
    bg: 'bg-[#FF5A4E] text-white',
    badgeBg: 'bg-white text-[#1B1B3A]',
  },
  {
    name: 'Creative Writing',
    slug: 'creative-writing',
    symbol: '✎',
    desc: 'Essays, letters, stories, paragraphs, poems & dialogues.',
    bg: 'bg-[#FFC933] text-[#1B1B3A]',
    badgeBg: 'bg-[#1B1B3A] text-[#FFF6E5]',
  },
  {
    name: 'Vocabulary',
    slug: 'vocabulary',
    symbol: '" "',
    desc: 'Idioms, phrasal verbs, synonyms & one-word substitutions.',
    bg: 'bg-[#3DDC97] text-[#1B1B3A]',
    badgeBg: 'bg-white text-[#1B1B3A]',
  },
  {
    name: 'Exam Prep',
    slug: 'exam-prep',
    symbol: 'A+',
    desc: 'IELTS, TOEFL, competitive exams & school board notes.',
    bg: 'bg-[#6BB6FF] text-[#1B1B3A]',
    badgeBg: 'bg-white text-[#1B1B3A]',
  },
];

const MARQUEE_TOPICS = [
  'Parts of Speech',
  '12 English Tenses',
  'Essay Writing',
  'Active & Passive Voice',
  '100 Essential Idioms',
  'Direct & Indirect Speech',
  'IELTS Band 8+ Notes',
  'Formal Letters',
  'Phrasal Verbs',
  'Punctuation Rules',
];

const POS_TILE_COLORS = [
  'bg-[#FF5A4E] text-white',
  'bg-[#FFC933] text-[#1B1B3A]',
  'bg-[#3DDC97] text-[#1B1B3A]',
  'bg-[#6BB6FF] text-[#1B1B3A]',
  'bg-[#B9A3FF] text-[#1B1B3A]',
  'bg-[#FFC933] text-[#1B1B3A]',
  'bg-[#3DDC97] text-[#1B1B3A]',
  'bg-[#FF5A4E] text-white',
];

export default async function HomePage() {
  const [categories, trending, featured, content] = await Promise.all([
    getAllCategories(),
    getTrendingDocuments(6),
    getFeaturedDocuments(4),
    getSiteContentMap(),
  ]);

  const partsOfSpeechParent = categories.find((c) => c.slug === 'parts-of-speech');
  const posTiles = partsOfSpeechParent
    ? categories.filter((c) => c.parent_id === partsOfSpeechParent.id)
    : [];

  return (
    <div>
      {/* Hero */}
      <HomeHero
        badgeText={content.hero_badge}
        titlePrefix={content.hero_title_prefix}
        titleHighlight={content.hero_title_highlight}
        subtitle={content.hero_subtitle}
      />

      {/* Dark Scrolling Marquee Strip */}
      <div
        aria-label="Featured English topics"
        className="overflow-hidden border-y-[3px] border-[#1B1B3A] bg-[#1B1B3A] py-3 text-[#FFF6E5]"
      >
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap font-display font-bold text-sm sm:text-base">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, i) => (
            <span key={`${topic}-${i}`} className="inline-flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#FFC933]" />
              <span>{topic}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Pick a Shelf */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-black text-3xl sm:text-4xl">
              {content.shelves_heading || 'Pick a shelf'}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#52527A] dark:text-[#B8B5D0]">
              {content.shelves_subheading || 'Jump straight into organized, downloadable study notes.'}
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FF5A4E] hover:underline"
          >
            View all categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHELVES.map((shelf) => (
            <Link
              key={shelf.slug}
              href={`/category/${shelf.slug}`}
              className={`sticker-card sticker-card-hover ${shelf.bg} p-6 flex flex-col justify-between min-h-[210px]`}
            >
              <div className="flex items-start justify-between">
                <span className="font-display font-black text-5xl leading-none tracking-tight">
                  {shelf.symbol}
                </span>
                <span
                  className={`rounded-full border-2 border-[#1B1B3A] px-2.5 py-0.5 text-xs font-black ${shelf.badgeBg}`}
                >
                  PDFs
                </span>
              </div>
              <div className="mt-6">
                <h3 className="font-display font-black text-2xl">{shelf.name}</h3>
                <p className="mt-1 text-sm font-medium opacity-90 leading-snug">
                  {shelf.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* The 8 Parts of Speech */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl">
                {content.pos_heading || 'The 8 parts of speech'}
              </h2>
              <p className="mt-1 text-sm text-[#52527A] dark:text-[#B8B5D0]">
                {content.pos_subheading || 'Click any tile to explore rules, examples, and free PDFs.'}
              </p>
            </div>
            <Link
              href="/category/parts-of-speech"
              className="sticker-btn rounded-full bg-[#FFC933] px-4 py-1.5 text-xs font-black text-[#1B1B3A]"
            >
              See Full Guide
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {posTiles.map((tile, index) => (
              <Link
                key={tile.id}
                href={`/category/${tile.slug}`}
                className={`sticker-card sticker-card-hover ${
                  POS_TILE_COLORS[index % POS_TILE_COLORS.length]
                } p-4 flex flex-col justify-between min-h-[108px]`}
              >
                <span className="font-display font-black text-2xl sm:text-3xl leading-none">
                  {tile.short_form || tile.name.slice(0, 3).toLowerCase() + '.'}
                </span>
                <span className="font-display font-bold text-base sm:text-lg mt-3">
                  {tile.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending PDFs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1B1B3A] bg-[#FF5A4E] text-white shadow-[3px_3px_0_#1B1B3A]">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display font-black text-3xl sm:text-4xl">
                {content.trending_heading || 'Trending PDFs'}
              </h2>
              <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
                {content.trending_subheading || 'Most viewed & downloaded study notes this week.'}
              </p>
            </div>
          </div>
          <Link
            href="/search"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FF5A4E] hover:underline"
          >
            Browse all notes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((doc) => (
            <NoteCard key={doc.id} doc={doc} />
          ))}
        </div>
      </section>

      {/* Featured Notes */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="flex items-center gap-2.5 mb-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1B1B3A] bg-[#B9A3FF] text-[#1B1B3A] shadow-[3px_3px_0_#1B1B3A]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl">
                Editor’s Featured Notes
              </h2>
              <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
                Handpicked starter guides for fast progress.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((doc) => (
              <NoteCard key={doc.id} doc={doc} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
