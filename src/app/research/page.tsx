import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import { ResearchBrowser } from "@/components/research-browser";
import { SectionHeading, DisclaimerBanner } from "@/components/ui";
import { FileText, CalendarDays, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Research",
  description: "Structured, transparent financial research from Paisoo — with methodology, dates, analysts, risk disclosures and version history.",
};

export default function ResearchPage() {
  return (
    <div>
      <section className="border-b border-[var(--border)] bg-architect py-16 sm:py-24">
        <StoryIntro scene="research">
          <p className="eyebrow">Paisoo Research</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Research you can check.
            <span className="block text-[var(--muted)]">Not just read.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Method, date, analyst, risks, and version history — visible on every report. Educational and informational only, never a personalised recommendation.
          </p>
          <div className="mt-8 max-w-2xl">
            <DisclaimerBanner />
          </div>
        </StoryIntro>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-6 border-y border-[var(--border)] py-6 sm:grid-cols-3">
            {[
              { icon: <FileText size={18} />, label: "Methodology", value: "On every report" },
              { icon: <CalendarDays size={18} />, label: "Dates & versions", value: "Publication + updates" },
              { icon: <ShieldCheck size={18} />, label: "Risk & status", value: "Always disclosed" },
            ].map((x) => (
              <div key={x.label} className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center border border-[var(--border)] text-[var(--foreground)]">{x.icon}</span>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--foreground)]">{x.label}</p>
                  <p className="text-xs text-[var(--muted)]">{x.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <SectionHeading eyebrow="The archive" title="All research" description="Reports below are demonstration records. Access labels reflect plan gating in the demo environment." />
          </div>

          <ResearchBrowser />
        </div>
      </section>
    </div>
  );
}

