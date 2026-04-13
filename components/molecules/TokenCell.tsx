"use client";

import { ReactNode } from "react";
import { cn } from "../../lib/ui";

export function TokenCell({
  children,
  align = "left",
  className,
}: {
  children: ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
}) {
  const alignment =
    align === "right"
      ? "justify-end text-right"
      : align === "center"
      ? "justify-center text-center"
      : "justify-start text-left";

  return (
    <div
      className={cn(
        "flex items-center text-sm text-slate-100",
        alignment,
        className
      )}
    >
      {children}
    </div>
  );
}
