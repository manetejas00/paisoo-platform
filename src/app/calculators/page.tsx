import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import { Calculators } from "@/components/calculators";
import { DisclaimerBanner } from "@/components/ui";

export const metadata: Metadata = {
  title: "Financial Calculators",
  description: "Free SIP, lumpsum, CAGR, EMI and SWP calculators. Edit assumptions, see illustrative results, and plan before you commit money.",
};

export default function CalculatorsPage() {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-20">
        <StoryIntro scene="calculators">
          <p className="eyebrow">Paisoo Tools</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Do the math.
            <span className="block text-[var(--muted)]">Then move the money.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Five practical calculators. Edit the assumptions, see the result, and understand what drives it. No sign-up needed.
          </p>
        </StoryIntro>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="border border-[var(--border)] bg-[var(--background)] p-6 shadow-soft sm:p-8 lg:p-10" id="sip">
            <Calculators />
          </div>
          <div className="mt-6">
            <DisclaimerBanner />
          </div>
        </div>
      </section>
    </div>
  );
}
