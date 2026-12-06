export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="sticker-card bg-white dark:bg-[#212142] p-5 space-y-4 animate-pulse"
    >
      <div className="flex items-start justify-between">
        <div className="h-20 w-16 rounded-lg bg-[#1B1B3A]/10 dark:bg-white/10" />
        <div className="flex gap-2">
          <div className="h-6 w-16 rounded-full bg-[#1B1B3A]/10 dark:bg-white/10" />
          <div className="h-6 w-12 rounded-full bg-[#1B1B3A]/10 dark:bg-white/10" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-20 rounded bg-[#1B1B3A]/10 dark:bg-white/10" />
        <div className="h-5 w-3/4 rounded bg-[#1B1B3A]/15 dark:bg-white/15" />
        <div className="h-4 w-full rounded bg-[#1B1B3A]/10 dark:bg-white/10" />
      </div>
      <div className="pt-3 border-t-2 border-dashed border-[#1B1B3A]/10 flex justify-between items-center">
        <div className="h-4 w-24 rounded bg-[#1B1B3A]/10 dark:bg-white/10" />
        <div className="h-8 w-24 rounded-xl bg-[#FFC933]/40" />
      </div>
    </div>
  );
}

