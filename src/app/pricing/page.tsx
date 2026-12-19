import type { Metadata } from "next";
import { Suspense } from "react";
import { PricingClient } from "@/components/pricing-client";
import { DisclaimerBanner, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Free, Plus, Pro and Elite plans for Paisoo research, tools and education. Razorpay test-mode checkout.",
};

export default function PricingPage() {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-20">
        <div className="container-shell">
          <p className="eyebrow">Pricing</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Pay for depth.
            <span className="block text-[var(--muted)]">Not for noise.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Start free. Upgrade when you want full research access, deeper tools, and a faster workflow.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="Choose your plan" title="Simple, honest tiers." description="Razorpay runs in test mode when credentials are configured. Without keys, checkout is a clearly-labelled local demo — no real payment is taken." />
          <Suspense fallback={<p className="mt-10 text-sm text-[var(--muted)]">Loading plans…</p>}>
            <PricingClient />
          </Suspense>
          <div className="mt-10">
            <DisclaimerBanner />
          </div>
          <div className="mt-8 grid gap-6 border-t border-[var(--border)] pt-8 text-sm leading-7 text-[var(--muted)] sm:grid-cols-3">
            <div>
              <p className="font-display font-semibold text-[var(--foreground)]">Invoices & expiry</p>
              <p className="mt-2">In production, invoices, renewal dates and expiry are stored against your account. The demo records subscription state locally.</p>
            </div>
            <div>
              <p className="font-display font-semibold text-[var(--foreground)]">AVC Dhanam clients</p>
              <p className="mt-2">Eligible clients may receive complimentary access. Admin verification and configuration are required; no access is auto-granted.</p>
            </div>
            <div>
              <p className="font-display font-semibold text-[var(--foreground)]">No advisory service</p>
              <p className="mt-2">Plans are for research and education access only. Regulated advisory features remain disabled pending compliance verification.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
