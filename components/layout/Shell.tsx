"use client";
import { ReactNode } from "react";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center bg-slate-950 px-3 py-6 text-slate-50">
      <div className="w-full max-w-6xl space-y-4">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Token discovery</h1>
            <p className="text-xs text-slate-400 sm:text-sm">
              Track new pairs, final stretch tokens, and migrated positions in real time.
            </p>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3 shadow-xl shadow-black/40 sm:p-4">
          {children}
        </section>
      </div>
    </main>
  );
}
