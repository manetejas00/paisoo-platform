import Link from "next/link";
import { StoryArt } from "./story-art";
import { ButtonLink, Tag, DisclaimerBanner } from "@/components/ui";
import { ArrowRight, Check } from "lucide-react";

export type ProductPageData = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  sub: string;
  color: string;
  forWho: string[];
  features: { title: string; desc: string }[];
  workflow: { step: string; title: string; desc: string }[];
  previewTitle: string;
  previewRows: { label: string; value: string; note?: string }[];
  cta: string;
};

export function ProductPage({ p }: { p: ProductPageData }) {
  const destination = ({ academy: "/academy", tools: "/calculators", trade: "/news", pulse: "/news", invest: "/research" } as Record<string, string>)[p.slug] ?? "/research";
  return (
    <div>
      <section className="border-b border-[var(--border)] bg-architect">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24 lg:items-end">
          <div>
            <Link href="/products" className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--foreground)] focus-ring">
              <ArrowRight size={14} className="rotate-180" /> All products
            </Link>
            <p className="eyebrow mt-8">{p.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-6xl text-balance">
              {p.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">{p.sub}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={destination} variant="primary">{p.cta}</ButtonLink>
              <ButtonLink href="/pricing" variant="secondary">See pricing</ButtonLink>
            </div>
          </div>
          <div>
            <StoryArt scene={p.slug} />
            <details className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
            <summary className="focus-ring cursor-pointer font-semibold">View demo example</summary>
            <div className="flex items-center justify-between gap-4">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{p.previewTitle}</p>
              <Tag tone="muted">Demo preview</Tag>
            </div>
            <div className="mt-6 divide-y divide-[var(--border)]">
              {p.previewRows.map((r) => (
                <div key={r.label} className="flex items-start justify-between gap-6 py-4">
                  <div>
                    <p className="text-sm text-[var(--foreground)]">{r.label}</p>
                    {r.note && <p className="mt-1 text-[11px] text-[var(--muted)]">{r.note}</p>}
                  </div>
                  <p className="font-display text-sm font-medium text-[var(--foreground)] text-right">{r.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[11px] leading-5 text-[var(--muted)]">
              Sample interface for demonstration. Not live data or investment advice.
            </p>
            </details>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--border)]">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Built for</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">Who this is for</h2>
            <ul className="mt-6 space-y-4">
              {p.forWho.map((x) => (
                <li key={x} className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]">
                  <Check size={16} className="mt-1 shrink-0 text-[var(--foreground)]" style={{ color: p.color === "#D8F36A" ? undefined : undefined }} />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 border-l-2 border-lime pl-5">
              <p className="font-display text-sm font-semibold text-[var(--foreground)]">The Paisoo principle</p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Clarity before action. Every feature is designed to help you understand the decision, not rush it.</p>
            </div>
          </div>
          <div className="grid gap-px bg-[var(--border)] border border-[var(--border)] sm:grid-cols-2">
            {p.features.map((f) => (
              <div key={f.title} className="bg-[var(--background)] p-7">
                <div className="h-2 w-2 rounded-full bg-lime" style={{ backgroundColor: p.color }} />
                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-[var(--foreground)]">{f.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--border)] bg-[var(--card)]">
        <div className="container-shell">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em]">A simple workflow.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {p.workflow.map((w) => (
              <div key={w.step} className="border-t border-[var(--border)] pt-6">
                <span className="font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{w.step}</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">{w.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Make {p.name.replace("Paisoo ", "")} part of your money system.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              Explore the tools and preview our research plans.
            </p>
            <div className="mt-8">
              <DisclaimerBanner compact />
            </div>
          </div>
          <div className="flex gap-4">
            <ButtonLink href={destination} variant="primary">{p.cta}</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
