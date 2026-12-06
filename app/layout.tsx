import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { getSiteContentMap } from '@/lib/site-content';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gatewaytoenglish.com';
const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Gateway to English';
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Gateway to English — Free Grammar & Creative Writing PDFs',
    template: '%s | Gateway to English',
  },
  description:
    'Free downloadable PDF notes for English grammar, parts of speech, tenses, creative writing, vocabulary, and IELTS/TOEFL exam prep.',
  keywords: [
    'English grammar PDF',
    'parts of speech notes',
    'creative writing PDF',
    'English tenses chart',
    'IELTS writing notes',
    'Gateway to English',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: 'Gateway to English — Free Grammar & Creative Writing PDFs',
    description:
      'Download 100% free English grammar, parts of speech, creative writing, and exam prep study notes in PDF format.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gateway to English — Free Grammar & Creative Writing PDFs',
    description:
      'Free English grammar, creative writing, vocabulary, and exam prep PDFs.',
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
  alternates: {
    canonical: siteUrl,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteContent = await getSiteContentMap();
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: siteUrl,
    description:
      'A free library of English grammar, creative writing, vocabulary, and exam preparation notes in PDF format.',
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:opsz,wght@9..144,700;9..144,800;9..144,900&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        {gaId && !gaId.includes('XXXX') && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer tagline={siteContent.footer_tagline} />
        </ThemeProvider>
      </body>
    </html>
  );
}
