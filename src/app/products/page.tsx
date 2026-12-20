import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/site";
import { ButtonLink } from "@/components/ui";
import { ArrowUpRight, LineChart, Layers, ShieldCheck, BookOpen, Bell, Calculator } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore the Paisoo ecosystem — Trade, Invest, Options, Academy, Pulse, and Tools. Built for Indian investors and traders.",
};

const icons: Record<string, React.ReactNode> = {
  trade: <LineChart size={28} />,
  invest: <Layers size={28} />,
  options: <ShieldCheck size={28} />,
  academy: <BookOpen size={28} />,
  pulse: <Bell size={28} />,
  tools: <Calculator size={28} />,
};

const details: Record<string, { for: string; includes: string[] }> = {
  trade: { for: "Active traders & market watchers", includes: ["Market context", "Screeners & filters (demo)", "Trade journal workflow", "Risk-first checklists"] },
  invest: { for: "Long-term investors", includes: ["Research-led frameworks", "Company reports", "Sector analysis", "Model templates (educational)"] },
  options: { for: "Options learners & traders", includes: ["Payoff visual intuition", "Strategy education", "Risk-defined mindset", "Greeks explained plainly"] },
  academy: { for: "Beginners to advanced learners", includes: ["Structured modules", "Learning paths", "Practical examples", "India-market context"] },
  pulse: { for: "Anyone who wants signal", includes: ["Curated market notes", "Plain-language explainers", "Research updates", "Newsletter delivery"] },
  tools: { for: "Planners & decision-makers", includes: ["SIP / Lumpsum / CAGR", "EMI & SWP calculators", "Goal planning", "Honest assumptions"] },
};

export default function ProductsPage() {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-24">
        <StoryIntro scene="products">
          <p className="eyebrow">The Paisoo ecosystem</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Six products.
            <span className="block text-[var(--muted)]">One clear money system.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Paisoo isn&apos;t one feature pretending to be a platform. It&apos;s a set of focused tools that work together — so you can research, learn, plan, and act with context.
          </p>
        </StoryIntro>
      </section>

      <section className="section-pad">
        <div className="container-shell space-y-6">
          {products.map((p, i) => {
            const d = details[p.slug];
            return (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group grid gap-8 border border-[var(--border)] bg-[var(--background)] p-7 transition hover:border-[var(--foreground)]/25 hover:shadow-soft focus-ring lg:grid-cols-[0.9fr_1.1fr] lg:p-10"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border border-[var(--border)] text-[var(--foreground)]" style={{ boxShadow: `inset 0 -2px 0 ${p.color}` }}>
                      {icons[p.slug]}
                    </div>
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">0{i + 1} / 06</span>
                  </div>
                  <p className="mt-8 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{p.eyebrow}</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">
                    {p.name}
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-8 text-[var(--muted)]">{p.short}</p>
                  <div className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--foreground)]">
                    Explore {p.name.replace("Paisoo ", "")}
                    <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
                <div className="border-t border-[var(--border)] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Built for</p>
                  <p className="mt-2 text-sm text-[var(--foreground)]">{d.for}</p>
                  <p className="mt-6 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Includes</p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {d.includes.map((x) => (
                      <li key={x} className="flex items-start gap-3 text-sm text-[var(--muted)]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-ink py-16 text-offwhite">
        <div className="container-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-offwhite/60 before:bg-lime">Get started</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Pick a plan. Build your edge.</h2>
            <p className="mt-3 max-w-lg text-offwhite/65">Start free, then go deeper when you need the full research desk and tools.</p>
          </div>
          <ButtonLink href="/pricing" variant="lime">See pricing</ButtonLink>
        </div>
      </section>
    </div>
  );
}
