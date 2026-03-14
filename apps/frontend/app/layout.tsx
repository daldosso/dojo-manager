import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Dojo Manager",
  description: "Gestione moderna di palestre e dojo",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6">
          <header className="mb-6 border-b border-slate-800 pb-4">
            <h1 className="text-2xl font-semibold tracking-tight">
              Dojo Manager
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Pannello per gestire palestre, iscritti e corsi.
            </p>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-500">
            © {new Date().getFullYear()} Dojo Manager
          </footer>
        </div>
      </body>
    </html>
  );
}

