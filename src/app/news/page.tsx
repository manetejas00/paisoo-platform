import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import Link from "next/link";
import { marketHeadlines } from "@/lib/news";
import { SectionHeading, Tag, DisclaimerBanner } from "@/components/ui";
import { ArrowUpRight, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Market Pulse", description: "Indian market headlines from The Economic Times, with links to the original reporting." };
export const revalidate = 900;

export default async function NewsPage() {
  const newsItems = await marketHeadlines();
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-20">
        <StoryIntro scene="news">
          <p className="eyebrow">Paisoo Pulse</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Market news, minus the panic.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">Indian market headlines from The Economic Times. Select a story to read the original reporting.</p>
        </StoryIntro>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <SectionHeading eyebrow="Markets" title="Latest headlines" />
            {!newsItems.length && <p className="mt-6">Headlines are temporarily unavailable. <a className="underline" href="https://economictimes.indiatimes.com/markets">Visit The Economic Times</a></p>}
            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {newsItems.map((n) => (
                <a href={n.link} key={n.link} target="_blank" rel="noopener noreferrer" className="focus-ring group grid gap-4 py-7 sm:grid-cols-[1fr_auto]">
                  <div>
                    <Tag tone="lime">The Economic Times</Tag>
                    <h2 className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{n.title}</h2>
                    <time dateTime={n.date} className="mt-3 inline-flex items-center gap-2 text-xs text-[var(--muted)]"><Clock size={12} /> {new Date(n.date).toLocaleString("en-IN",{timeZone:"Asia/Kolkata",dateStyle:"medium",timeStyle:"short"})} IST</time>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] text-[var(--muted)] self-start"><ArrowUpRight size={17} /></span>
                </a>
              ))}
            </div>
          </div>
          <aside className="space-y-6">
            <div className="border border-[var(--border)] bg-[var(--card)] p-6"><p className="font-display text-sm font-semibold">Get Pulse by email</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">One thoughtful note on markets and money. No spam.</p><Link href="/#newsletter" className="mt-4 inline-block bg-lime px-4 py-3 font-display text-sm font-semibold text-ink">Subscribe</Link></div>
            <div className="border border-[var(--border)] p-6"><p className="font-display text-sm font-semibold">About this feed</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">Headlines come from The Economic Times markets RSS feed and may be delayed. External opinions are the publisher’s own. Paisoo does not endorse investment recommendations.</p></div>
            <DisclaimerBanner compact />
          </aside>
        </div>
      </section>
    </div>
  );
}
