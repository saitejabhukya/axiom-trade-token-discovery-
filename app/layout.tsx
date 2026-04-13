import "./globals.css";
import type { Metadata } from "next";
import { ReduxProvider } from "../providers/ReduxProvider";
import { ReactQueryClientProvider } from "../providers/ReactQueryClientProvider";

export const metadata: Metadata = {
  title: "Axiom Trade – Token Discovery",
  description: "Pixel-perfect clone of Axiom Trade's token discovery table.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        <ReduxProvider>
          <ReactQueryClientProvider>{children}</ReactQueryClientProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
