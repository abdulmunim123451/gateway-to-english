import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="sticker-card bg-[#FFC933] text-[#1B1B3A] p-8 sm:p-12 space-y-4">
        <span className="font-display font-black text-6xl block">404</span>
        <h1 className="font-display font-black text-3xl">Page Not Found</h1>
        <p className="text-sm font-medium">
          That study note or shelf seems to have moved. Let’s get you back to the library.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/"
            className="sticker-btn rounded-xl bg-[#FF5A4E] px-5 py-2.5 text-sm font-black text-white"
          >
            Go Home
          </Link>
          <Link
            href="/categories"
            className="sticker-btn rounded-xl bg-white px-5 py-2.5 text-sm font-black text-[#1B1B3A]"
          >
            All Categories
          </Link>
        </div>
      </div>
    </div>
  );
}

