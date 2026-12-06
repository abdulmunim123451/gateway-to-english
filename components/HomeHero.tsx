'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SmartSearchBar } from './SmartSearchBar';

const FLOATING_CARDS = [
  {
    word: 'Noun',
    tag: 'n.',
    example: '“courage, London, team”',
    bg: 'bg-[#FF5A4E] text-white',
    rotate: -4,
    href: '/notes/parts-of-speech-noun-notes-pdf',
    delay: 0,
  },
  {
    word: 'Verb',
    tag: 'v.',
    example: '“write, build, achieve”',
    bg: 'bg-[#3DDC97] text-[#1B1B3A]',
    rotate: 3,
    href: '/notes/parts-of-speech-verb-notes-pdf',
    delay: 0.4,
  },
  {
    word: 'Tenses',
    tag: '12 charts',
    example: '“Present • Past • Future”',
    bg: 'bg-[#B9A3FF] text-[#1B1B3A]',
    rotate: -2.5,
    href: '/notes/all-12-english-tenses-chart-pdf',
    delay: 0.8,
  },
];

interface HomeHeroProps {
  badgeText?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  subtitle?: string;
}

export function HomeHero({
  badgeText = '100% free PDFs',
  titlePrefix = 'Learn English',
  titleHighlight = 'your way.',
  subtitle = 'Crisp grammar charts, creative writing blueprints, idioms, and exam prep notes—ready to read online or download as printable PDFs. No paywalls, ever.',
}: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy + Search */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-block"
            >
              <span className="sticker-pill inline-flex items-center gap-2 rounded-full bg-[#3DDC97] px-4 py-1.5 text-xs sm:text-sm font-black uppercase tracking-wide text-[#1B1B3A] -rotate-1">
                <span className="h-2 w-2 rounded-full bg-[#1B1B3A]" />
                {badgeText}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#1B1B3A] dark:text-[#F6F1E6]"
            >
              {titlePrefix}{' '}
              <span className="inline-block -rotate-2 rounded-2xl border-[3px] border-[#1B1B3A] bg-[#FFC933] px-3.5 py-0.5 text-[#1B1B3A] shadow-[5px_5px_0_#1B1B3A] dark:shadow-[5px_5px_0_#0B0B19]">
                {titleHighlight}
              </span>
            </motion.h1>

            <p className="text-base sm:text-lg text-[#52527A] dark:text-[#B8B5D0] max-w-xl leading-relaxed font-medium">
              {subtitle}
            </p>

            <SmartSearchBar showChips />
          </div>

          {/* Right Floating Word Cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:flex lg:flex-col lg:items-end lg:gap-4">
              {FLOATING_CARDS.map((card, idx) => (
                <motion.div
                  key={card.word}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: card.delay,
                  }}
                  style={{ rotate: `${card.rotate}deg` }}
                  className={idx === 1 ? 'lg:mr-10' : idx === 2 ? 'lg:mr-2' : ''}
                >
                  <Link
                    href={card.href}
                    className={`sticker-card sticker-card-hover block ${card.bg} p-3 sm:p-4 lg:w-64`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-black text-base sm:text-xl lg:text-2xl">
                        {card.word}
                      </span>
                      <span className="rounded-full border-2 border-[#1B1B3A] bg-white px-2 py-0.5 text-[10px] sm:text-xs font-black text-[#1B1B3A]">
                        {card.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] sm:text-xs font-semibold opacity-90 truncate">
                      {card.example}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

