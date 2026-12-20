import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import { ButtonLink, DisclaimerBanner } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Check } from "lucide-react";
export const metadata: Metadata = { title: "About", description: "About Paisoo — Powered by AVC Dhanam." };
export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-[var(--border)] bg-architect py-16 sm:py-24"><StoryIntro scene="about">
        <p className="eyebrow">About Paisoo</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Powered by AVC Dhanam.<br /><span className="text-[var(--muted)]">Built for the next generation.</span></h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">Paisoo is a modern Indian financial research and education platform for Gen Z, millennials, investors, and traders who want clarity before they commit capital.</p>
      </StoryIntro></section>
      <section className="section-pad border-b border-[var(--border)]"><div className="container-shell grid gap-12 lg:grid-cols-2">
        <Reveal><h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">The problem we&apos;re solving</h2><p className="mt-5 text-base leading-8 text-[var(--muted)]">Financial content online is loud, fast, and often unaccountable. Tips travel further than methodology. Headlines beat context. And most tools are built for people who already know what they&apos;re doing.</p><p className="mt-4 text-base leading-8 text-[var(--muted)]">Paisoo is built around a different idea: good financial decisions come from clear frameworks, transparent research, and honest tools — not from someone shouting the next big thing.</p></Reveal>
        <Reveal delay={0.1}><div className="border border-[var(--border)] bg-[var(--card)] p-7"><p className="font-display text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">What we stand for</p><ul className="mt-6 space-y-5">{["Research with visible method, dates, analysts and risks", "Education that respects your intelligence", "Tools that show their assumptions", "Demo data labelled — never invented as real", "Compliance-first: no unregulated advice claims", "Built in India, for Indian investors"].map((x) => <li key={x} className="flex gap-3 text-sm leading-7 text-[var(--muted)]"><Check size={16} className="mt-1 shrink-0 text-lime" />{x}</li>)}</ul></div></Reveal>
      </div></section>
      <section className="section-pad"><div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="eyebrow">The relationship</p><h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Paisoo &amp; AVC Dhanam</h2><p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">AVC Dhanam provides the research discipline and financial domain foundation behind Paisoo. Paisoo translates that into a modern product experience: clear research, honest tools, and education built for how people actually learn and decide today.</p><p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">Eligible AVC Dhanam clients may be configured for complimentary platform access by an administrator, subject to verification. No entitlement is automatic.</p></div><ButtonLink href="/products" variant="secondary">Explore products</ButtonLink></div><div className="mt-8"><DisclaimerBanner /></div></section>
    </div>
  );
}
