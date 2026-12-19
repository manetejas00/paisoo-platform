import type { Metadata } from "next";
import Link from "next/link";
import { newsItems } from "@/data/demo";
import { SectionHeading, Tag, DisclaimerBanner } from "@/components/ui";
import { ArrowUpRight, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Market Pulse", description: "Curated market notes and research updates from Paisoo Pulse. Demonstration content." };

export default function NewsPage() {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-20">
        <div className="container-shell">
          <p className="eyebrow">Paisoo Pulse</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Market news, minus the panic.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">Short, plain-language notes that explain what happened and why it matters. All items below are demonstration content.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <SectionHeading eyebrow="Latest notes" title="The feed" />
            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {newsItems.map((n) => (
                <article key={n.id} className="grid gap-4 py-7 sm:grid-cols-[1fr_auto]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2"><Tag tone="lime">{n.tag}</Tag><span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">{n.source}</span></div>
                    <h2 className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{n.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{n.summary}</p>
                    <p className="mt-3 inline-flex items-center gap-2 text-[11px] text-[var(--muted)]"><Clock size={12} /> {n.time} · Demo content</p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] text-[var(--muted)] self-start"><ArrowUpRight size={17} /></span>
                </article>
              ))}
            </div>
          </div>
          <aside className="space-y-6">
            <div className="border border-[var(--border)] bg-[var(--card)] p-6"><p className="font-display text-sm font-semibold">Get Pulse by email</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">One thoughtful note on markets and money. No spam.</p><Link href="/#newsletter" className="mt-4 inline-block bg-lime px-4 py-3 font-display text-sm font-semibold text-ink">Subscribe</Link></div>
            <div className="border border-[var(--border)] p-6"><p className="font-display text-sm font-semibold">About this feed</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">Paisoo Pulse notes are educational summaries, not live news, not market data, and not investment recommendations. All items shown here are fictional demonstration content.</p></div>
            <DisclaimerBanner compact />
          </aside>
        </div>
      </section>
    </div>
  );
}
