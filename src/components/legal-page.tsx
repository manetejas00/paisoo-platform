import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function LegalPage({ title, eyebrow, updated, children }: { title: string; eyebrow: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-14 sm:py-20"><div className="container-shell">
        <Link href="/" className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--foreground)] focus-ring"><ArrowLeft size={14} /> Back to Paisoo</Link>
        <p className="eyebrow mt-8">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-[var(--muted)]">Last updated: {updated} · Demonstration template — review with qualified counsel before production use.</p>
      </div></section>
      <section className="section-pad"><div className="container-shell max-w-4xl">
        <div className="legal-prose">{children}</div>
        <div className="mt-12 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)]">This document is a demonstration template, not legal advice. It must be reviewed and adapted by qualified legal and compliance professionals for the actual Paisoo service before publication.</div>
      </div></section>
    </div>
  );
}
