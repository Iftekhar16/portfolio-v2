"use client";

import Link from "next/link";
import { Header } from "../components/shared/header";
import { ThemeCanvas } from "../components/shared/theme-canvas";

export default function NotFound() {
  return (
    <ThemeCanvas>
      <Header />
      <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-24">
        <section className="flex flex-col items-center text-center">
          <h1 className="text-[clamp(8rem,25vw,18rem)] font-black leading-[.72] tracking-[-.12em] text-[var(--ink)]">
            404
          </h1>
          <p className="mt-5 text-sm uppercase tracking-[.25em] text-[var(--deep)]">
            Not found
          </p>
          <Link
            href="/"
            className="mt-8 rounded-full bg-[var(--deep)] px-6 py-3 text-xs font-medium uppercase tracking-[.16em] text-[var(--primary)] transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--deep)]"
          >
            Return to home
          </Link>
        </section>
      </main>
    </ThemeCanvas>
  );
}
