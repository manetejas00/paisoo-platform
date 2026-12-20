import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import Link from "next/link";
import { academyModules } from "@/data/demo";
import { SectionHeading, Tag, DisclaimerBanner } from "@/components/ui";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
export const metadata: Metadata = { title: "Academy", description: "Learn markets, risk, and money decisions with Paisoo Academy. Demonstration modules." };
export default function AcademyPage() {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-20"><StoryIntro scene="lessons"><p className="eyebrow">Paisoo Academy</p><h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Financial literacy, without the lecture.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">Structured, practical lessons on markets and money. These module descriptions are demonstration content — no certified course is offered.</p></StoryIntro></section>
      <section className="section-pad"><div className="container-shell">
        <SectionHeading eyebrow="Learning paths" title="Start where you are." description="Five modules, ordered from foundations to defined-risk options." />
        <div className="mt-12 grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 xl:grid-cols-3">
          {academyModules.map((m, i) => (
            <div key={m.id} className="bg-[var(--background)] p-7">
              <div className="flex items-start justify-between gap-4"><span className="font-display text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">0{i + 1} / 05</span><BookOpen size={18} className="text-[var(--muted)]" /></div>
              <div className="mt-7"><Tag tone="lime">{m.level}</Tag></div>
              <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em]">{m.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{m.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-[11px] text-[var(--muted)]"><span className="inline-flex items-center gap-1.5"><Clock size={12} /> {m.duration}</span><span>{m.lessons} lessons</span></div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4"><Link href="/calculators" className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">Try the calculators <ArrowRight size={15} /></Link></div>
        <div className="mt-8"><DisclaimerBanner /></div>
      </div></section>
    </div>
  );
}
