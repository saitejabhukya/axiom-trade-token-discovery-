"use client";

import { useEffect, useState } from "react";

/**
 * Returns a transient highlight class whenever alue changes.
 * Used for smooth green/red flashes on price change.
 */
export function usePriceHighlight(value: number) {
  const [prev, setPrev] = useState<number>(value);
  const [highlightClass, setHighlightClass] = useState<string>("");

  useEffect(() => {
    if (value === prev) return;

    const direction = value > prev ? "up" : "down";
    setHighlightClass(
      direction === "up" ? "bg-emerald-500/20" : "bg-rose-500/20"
    );
    setPrev(value);

    const timeout = setTimeout(() => setHighlightClass(""), 450);
    return () => clearTimeout(timeout);
  }, [value, prev]);

  return highlightClass;
}
