'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="sticker-card bg-white dark:bg-[#212142] p-8 sm:p-12 space-y-4">
        <span className="font-display font-black text-5xl text-[#FF5A4E] block">
          500
        </span>
        <h1 className="font-display font-black text-3xl">Something went wrong</h1>
        <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
          An unexpected error occurred while loading this page.
        </p>
        <button
          type="button"
          onClick={reset}
          className="sticker-btn rounded-xl bg-[#FFC933] px-6 py-2.5 text-sm font-black text-[#1B1B3A] cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

