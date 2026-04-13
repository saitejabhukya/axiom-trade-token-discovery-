"use client";

import { cn } from "../../lib/ui";

export function SkeletonRow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-[1.5fr_repeat(6,1fr)] gap-3 rounded-md bg-slate-900/40 px-4 py-3",
        className
      )}
    >
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="h-4 animate-pulse rounded bg-gradient-to-r from-slate-700/60 via-slate-600/60 to-slate-700/60"
        />
      ))}
    </div>
  );
}
