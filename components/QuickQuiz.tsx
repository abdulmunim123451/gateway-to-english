'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import type { QuizQuestion } from '@/types/database';

export function QuickQuiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions || questions.length === 0) return null;

  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc),
    0
  );

  function handleReset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="sticker-pill inline-block rounded-full bg-[#B9A3FF] px-3 py-0.5 text-xs font-black text-[#1B1B3A] mb-2">
            Quick Quiz
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl">
            Test Your Understanding
          </h2>
        </div>
        {submitted && (
          <div className="sticker-pill inline-flex items-center gap-2 rounded-2xl bg-[#FFC933] px-4 py-2 text-sm font-black text-[#1B1B3A]">
            <Award className="h-5 w-5" />
            Score: {score} / {questions.length}
          </div>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const selected = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border-2 border-[#1B1B3A]/20 dark:border-white/15 bg-[#FFF6E5]/60 dark:bg-[#15152B]/60 p-4 space-y-3"
            >
              <p className="font-bold text-sm sm:text-base">
                {idx + 1}. {q.question}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selected === optIdx;
                  const isCorrect = q.answer === optIdx;

                  let style =
                    'bg-white dark:bg-[#212142] border-[#1B1B3A] hover:bg-[#FFC933]/30';
                  if (submitted) {
                    if (isCorrect) {
                      style = 'bg-[#3DDC97] border-[#1B1B3A] text-[#1B1B3A]';
                    } else if (isSelected && !isCorrect) {
                      style = 'bg-[#FF5A4E] border-[#1B1B3A] text-white';
                    }
                  } else if (isSelected) {
                    style = 'bg-[#FFC933] border-[#1B1B3A] text-[#1B1B3A]';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      )}
                      {submitted && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="sticker-btn rounded-xl bg-[#FF5A4E] px-6 py-2.5 text-sm font-black text-white cursor-pointer"
          >
            Check Answers
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="sticker-btn inline-flex items-center gap-2 rounded-xl bg-[#FFC933] px-5 py-2.5 text-sm font-black text-[#1B1B3A] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Try Again
          </button>
        )}
      </div>
    </section>
  );
}

