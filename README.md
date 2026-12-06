# Gateway to English

A free, SEO-optimized library of English grammar, creative writing, vocabulary, and exam preparation notes in PDF format—built with Next.js (App Router, TypeScript), Tailwind CSS, Framer Motion, and Supabase.

## Features
- **Playful Sticker UI**: Thick dark outlines, hard offset shadows, Fraunces + DM Sans typography, and system-aware Light/Dark mode toggle.
- **Smart Fuzzy Search**: Debounced 300ms live suggestions, Fuse.js fuzzy matching, and topic chips (`Noun`, `Verb`, `Tenses`, `Essay`, `Idioms`).
- **Category & Shelf Browsing**: 37 seeded categories (Grammar, 8 Parts of Speech, Creative Writing, Vocabulary, Exam Prep, Speaking & Listening, Worksheets, Practice Tests) with level filters, sorting, and pagination.
- **Interactive Note Pages**: 300+ words of SEO-rich HTML study notes, embedded PDF viewer with zoom/fullscreen, download counter, bookmarking, social share buttons, 4 related notes, and a 5-question Quick Quiz.
- **Protected Admin Studio (`/admin`)**: Upload PDFs (max 20MB, PDF-only validation) to Supabase Storage, toggle featured notes, delete notes, and add categories.
- **SEO & Analytics**: Dynamic `sitemap.xml`, `robots.txt`, canonical URLs, Open Graph/Twitter cards, JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `LearningResource`, `FAQPage`), GA4, and Google Search Console verification.

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your Supabase and analytics keys:
   ```bash
   cp .env.example .env.local
   ```
   > **Demo Mode**: If Supabase keys are not yet set, the app automatically runs using built-in seed data and sample PDFs in `public/sample-pdfs/`.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Supabase Database & Storage Setup

1. Create a new project on [Supabase](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/schema.sql` to create all tables (`categories`, `documents`, `users`, `bookmarks`, `newsletter`, `quiz_questions`), full-text search indexes, RPC counters, Row Level Security policies, and the `pdfs` & `thumbnails` storage buckets.
3. Run `supabase/seed.sql` in the SQL Editor to populate all 37 categories, 12 starter PDFs, and quiz questions.
4. **Promote an Admin User**: Sign up via `/signup`, then run in SQL Editor:
   ```sql
   update public.users set role = 'admin' where email = 'your-admin-email@example.com';
   ```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Connect your custom domain with HTTPS in **Project Settings → Domains**.
5. Submit `https://yourdomain.com/sitemap.xml` in **Google Search Console**.

## Checklist for Adding Each New PDF

- [ ] **PDF File**: Compressed, readable, under 20MB, `.pdf` format.
- [ ] **SEO Title**: Under 60 characters, includes primary keyword (e.g., `Modal Verbs: Can, Could & Must`).
- [ ] **Meta Description**: Under 160 characters summarizing what the learner gets.
- [ ] **Rich HTML Body**: At least 300+ words (definition, rules, examples, common mistakes, FAQs) so Google indexes the text alongside the PDF.
- [ ] **Category & Level**: Assigned to the exact subcategory and tagged `beginner`, `medium`, or `advanced`.
- [ ] **Tags**: 4–6 relevant search keywords.
- [ ] **Verify**: Open `/notes/<slug>` to confirm PDF preview, download button, breadcrumbs, and mobile layout.
