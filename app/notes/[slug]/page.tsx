import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ChevronRight, Eye, Download, Tag } from 'lucide-react';
import {
  getAllDocuments,
  getDocumentBySlug,
  getQuizByDocumentId,
  getRelatedDocuments,
} from '@/lib/data';
import { SkeletonCard } from '@/components/SkeletonCard';
import { PdfViewer } from '@/components/PdfViewer';
import { BookmarkButton } from '@/components/BookmarkButton';
import { ShareButtons } from '@/components/ShareButtons';
import { QuickQuiz } from '@/components/QuickQuiz';
import { NoteCard } from '@/components/NoteCard';
import { ViewTracker } from '@/components/ViewTracker';

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const docs = await getAllDocuments();
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDocumentBySlug(slug);
  if (!doc) {
    return { title: 'Note Not Found' };
  }

  // Keep title concise (<60 chars before template or total)
  const shortTitle =
    doc.title.length > 44 ? `${doc.title.slice(0, 41)}...` : doc.title;
  const title = `${shortTitle} | Free PDF`;
  const description = doc.description.slice(0, 158);

  return {
    title,
    description,
    keywords: doc.tags,
    alternates: { canonical: `/notes/${doc.slug}` },
    openGraph: {
      title: `${doc.title} — Free PDF`,
      description,
      type: 'article',
      url: `/notes/${doc.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${doc.title} — Free PDF`,
      description,
    },
  };
}

async function NoteDetailContent({ params }: NotePageProps) {
  const { slug } = await params;
  const doc = await getDocumentBySlug(slug);
  if (!doc) {
    notFound();
  }

  const [related, quizQuestions] = await Promise.all([
    getRelatedDocuments(doc, 4),
    getQuizByDocumentId(doc.id),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gatewaytoenglish.com';
  const noteUrl = `${siteUrl}/notes/${doc.slug}`;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      ...(doc.category
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: doc.category.name,
              item: `${siteUrl}/category/${doc.category.slug}`,
            },
          ]
        : []),
      {
        '@type': 'ListItem',
        position: doc.category ? 3 : 2,
        name: doc.title,
        item: noteUrl,
      },
    ],
  };

  const learningResourceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: doc.title,
    description: doc.description,
    educationalLevel: doc.level,
    learningResourceType: 'Study Guide PDF',
    inLanguage: 'en',
    isAccessibleForFree: true,
    url: noteUrl,
    datePublished: doc.created_at,
    dateModified: doc.updated_at,
    keywords: doc.tags.join(', '),
    publisher: {
      '@type': 'Organization',
      name: 'Gateway to English',
      url: siteUrl,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Is the ${doc.title} PDF free to download?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes! All ${doc.pages} pages of ${doc.title} are 100% free to preview online and download as a printable PDF on Gateway to English.`,
        },
      },
      {
        '@type': 'Question',
        name: `What level is ${doc.title} designed for?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `This study guide is tailored for ${doc.level} learners, with clear definitions, examples, and common mistakes to avoid.`,
        },
      },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-12">
      <ViewTracker docId={doc.id} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd,
            learningResourceJsonLd,
            faqJsonLd,
          ]),
        }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#52527A] dark:text-[#B8B5D0]"
      >
        <Link href="/" className="hover:text-[#FF5A4E]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        {doc.category && (
          <>
            <Link
              href={`/category/${doc.category.slug}`}
              className="hover:text-[#FF5A4E]"
            >
              {doc.category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
          </>
        )}
        <span className="text-[#1B1B3A] dark:text-[#F6F1E6] truncate">
          {doc.title}
        </span>
      </nav>

      {/* Hero Header Card */}
      <header className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {doc.category && (
              <Link
                href={`/category/${doc.category.slug}`}
                className="sticker-pill rounded-full bg-[#FFC933] px-3.5 py-1 text-xs font-black text-[#1B1B3A]"
              >
                {doc.category.name}
              </Link>
            )}
            <span className="sticker-pill rounded-full bg-[#3DDC97] px-3.5 py-1 text-xs font-black capitalize text-[#1B1B3A]">
              {doc.level}
            </span>
            <span className="sticker-pill rounded-full bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-1 text-xs font-bold">
              {doc.pages} Pages • {doc.file_size}
            </span>
          </div>

          <BookmarkButton documentId={doc.id} />
        </div>

        <h1 className="font-display font-black text-3xl sm:text-5xl leading-tight">
          {doc.title}
        </h1>

        <p className="text-base sm:text-lg text-[#52527A] dark:text-[#B8B5D0] max-w-3xl leading-relaxed">
          {doc.description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t-2 border-dashed border-[#1B1B3A]/15 dark:border-white/15">
          <div className="flex items-center gap-4 text-xs sm:text-sm font-bold text-[#52527A] dark:text-[#B8B5D0]">
            <span className="inline-flex items-center gap-1.5">
              <Download className="h-4 w-4 text-[#FF5A4E]" />
              {doc.download_count.toLocaleString()} downloads
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-[#6BB6FF]" />
              {doc.view_count.toLocaleString()} views
            </span>
          </div>

          <ShareButtons title={doc.title} url={noteUrl} />
        </div>
      </header>

      {/* Embedded PDF Viewer */}
      <section aria-label="PDF Preview and Download">
        <PdfViewer
          docId={doc.id}
          slug={doc.slug}
          title={doc.title}
          fileUrl={doc.file_url}
          pages={doc.pages}
          fileSize={doc.file_size}
        />
      </section>

      {/* Full SEO-Rich HTML Study Guide */}
      <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-10">
        <div className="mb-4">
          <span className="sticker-pill inline-block rounded-full bg-[#6BB6FF] px-3 py-0.5 text-xs font-black text-[#1B1B3A]">
            Complete Study Notes
          </span>
        </div>
        <div
          className="note-prose max-w-none text-[#1B1B3A] dark:text-[#F6F1E6]"
          dangerouslySetInnerHTML={{ __html: doc.body_html }}
        />

        {/* Tags */}
        {doc.tags.length > 0 && (
          <div className="mt-8 pt-6 border-t-2 border-dashed border-[#1B1B3A]/15 dark:border-white/15 flex flex-wrap items-center gap-2">
            <Tag className="h-4 w-4 text-[#FF5A4E]" />
            {doc.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="rounded-full border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3 py-0.5 text-xs font-bold hover:bg-[#FFC933] hover:text-[#1B1B3A] transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Optional Quick Quiz */}
      {quizQuestions.length > 0 && <QuickQuiz questions={quizQuestions} />}

      {/* Related Notes (4 notes from same category or tags) */}
      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-display font-black text-2xl sm:text-3xl">
            Related Study Notes
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <NoteCard key={item.id} doc={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function NoteDetailPage({ params }: NotePageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      }
    >
      <NoteDetailContent params={params} />
    </Suspense>
  );
}

