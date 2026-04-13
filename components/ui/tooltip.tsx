"use client";

import * as RadixTooltip from "@radix-ui/react-tooltip";

export const TooltipProvider = RadixTooltip.Provider;
export const Tooltip = RadixTooltip.Root;
export const TooltipTrigger = RadixTooltip.Trigger;

export function TooltipContent({
  className,
  ...props
}: RadixTooltip.TooltipContentProps & { className?: string }) {
  return (
    <RadixTooltip.Content
      sideOffset={4}
      className={
        "z-50 rounded-md border border-slate-800 bg-slate-900 px-2 py-1 text-xs text-slate-100 shadow-lg " +
        (className ?? "")
      }
      {...props}
    />
  );
}
