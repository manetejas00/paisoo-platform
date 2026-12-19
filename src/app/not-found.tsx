import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404 / Lost</p>
      <h1 className="mt-5 font-display text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">This page moved.</h1>
      <p className="mt-4 max-w-md text-base leading-8 text-[var(--muted)]">The route you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to clarity.</p>
      <Link href="/" className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink"><ArrowLeft size={15} /> Back home</Link>
    </div>
  );
}
