"use client";

import Link from "next/link";
import { AlertCircle, RotateCcw, ArrowLeft } from "lucide-react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-shell flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <AlertCircle size={28} className="text-amber-500" />
      <p className="eyebrow mt-6">Something went wrong</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        We couldn&apos;t load this view.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-8 text-[var(--muted)]">
        This is a demo environment, so no data was lost from a server. Try again, or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="inline-flex items-center gap-2 bg-ink px-6 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">
          <RotateCcw size={15} /> Try again
        </button>
        <Link href="/" className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 font-display text-sm font-semibold hover:border-[var(--foreground)] focus-ring">
          <ArrowLeft size={15} /> Back home
        </Link>
      </div>
    </div>
  );
}
