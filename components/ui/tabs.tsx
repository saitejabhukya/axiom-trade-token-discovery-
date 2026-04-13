"use client";

import * as RadixTabs from "@radix-ui/react-tabs";

export const Tabs = RadixTabs.Root;
export const TabsContent = RadixTabs.Content;

export function TabsList({
  className,
  ...props
}: RadixTabs.TabsListProps & { className?: string }) {
  return (
    <RadixTabs.List
      className={
        "inline-flex items-center justify-center rounded-lg bg-slate-900 p-1 " +
        (className ?? "")
      }
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: RadixTabs.TabsTriggerProps & { className?: string }) {
  return (
    <RadixTabs.Trigger
      className={
        "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-xs font-medium text-slate-300 data-[state=active]:bg-slate-100 data-[state=active]:text-slate-900 " +
        (className ?? "")
      }
      {...props}
    />
  );
}
