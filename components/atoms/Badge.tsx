"use client";

import { cn } from "../../lib/ui";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variant === "default"
          ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-300"
          : "border-slate-700 bg-slate-900/60 text-slate-200",
        className
      )}
    >
      {children}
    </span>
  );
}
