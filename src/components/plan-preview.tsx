"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { plans, site } from "@/data/site";
import { DisclaimerBanner } from "./ui";

export function PlanPreview({ standalone = false, artwork }: { standalone?: boolean; artwork?: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const Heading = standalone ? "h1" : "h2";

  useEffect(() => {
    const section = root.current;
    if (!section || reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {}, section);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      ctx.add(() => {
        gsap.from("[data-rule]", { scaleX: 0, transformOrigin: "left", stagger: .12, duration: .65, ease: "power3.out" });
      });
    });
    observer.observe(section);
    return () => { observer.disconnect(); ctx.revert(); };
  }, [reduce]);

  return (
    <section ref={root} id="pricing" className="pb-16 border-b border-[var(--border)]">
      <div className={standalone ? "grid-intro py-14" : "pt-16"}>
        <div className={artwork ? "container-shell grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]" : "container-shell"}>
        <div>
        <p className="eyebrow">Research plan preview</p>
        <Heading className="mt-5 text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
          Your money. <span className="marker inline-block italic">More direction.</span>
        </Heading>
        <p className="mt-5 text-lg">Find your research plan. These proposed plans are not yet available for purchase.</p>
        </div>
        {artwork}
        </div>
      </div>
      <div className="container-shell">
        <div className="my-8 grid gap-5 lg:grid-cols-3">
          {plans.map(plan => (
            <motion.article key={plan.id} whileHover={reduce ? undefined : { y: -5 }} transition={{duration:.2}}
              className={`rounded-3xl border p-6 shadow-soft xl:p-8 ${plan.id === "invest" ? "bg-lime text-ink border-lime" : plan.id === "options" ? "bg-ink text-white border-ink" : "bg-[var(--card)] border-[var(--foreground)]"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                {plan.id === "private" && (
                  <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-tight">₹{plan.price.toLocaleString("en-IN")}</p>
              <p className="mt-2">/ {plan.cycle === "monthly" ? "month" : "year"}</p>
              <div data-rule className={`my-6 h-1 w-24 rounded-full ${plan.id === "invest" ? "bg-ink" : "bg-lime"}`} />
              <p className="font-semibold">{plan.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </motion.article>
          ))}
        </div>
        <div className="rounded-3xl border-2 border-lime bg-ink p-7 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-widest">For eligible AVC Dhanam clients</p>
          <p className="my-3 font-display text-2xl font-bold sm:text-4xl">1 year of <em className="text-lime">Paisoo Invest</em> at no subscription charge</p>
          <p className="text-sm">Activation terms apply. Optional paid renewal after year one.</p>
        </div>
        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-3xl text-sm leading-6">Prices exclude applicable GST. Investments involve market risk. Options involve significant risk. No assured returns. Proposed plans and offer subject to eligibility and authorised research arrangements.</p>
          <a href={site.socials.instagram} className="focus-ring font-semibold underline underline-offset-4">@paisooresearch ↗</a>
        </div>
        <DisclaimerBanner />
      </div>
    </section>
  );
}
