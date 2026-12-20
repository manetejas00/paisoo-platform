import { StoryIntro } from "@/components/story-art";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { Mail, MessageCircle, AlertTriangle, ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Support", description: "Contact Paisoo support and investor grievance channels." };
export default function SupportPage() {
  return (
    <div className="bg-architect">
      <section className="border-b border-[var(--border)] py-16 sm:py-20"><StoryIntro scene="support"><p className="eyebrow">Support</p><h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">Need a hand?</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">This is a demonstration platform. Support channels below are placeholders — do not send real money, documents, or personal financial information.</p></StoryIntro></section>
      <section className="section-pad"><div className="container-shell grid gap-6 md:grid-cols-3">
        {[
          { icon: <Mail size={19} />, title: "General support", body: "Questions about accounts, plans, tools, or access.", to: `mailto:${site.supportEmail}`, label: site.supportEmail },
          { icon: <MessageCircle size={19} />, title: "Product feedback", body: "Tell us what's unclear or what you'd like to see next.", to: `mailto:${site.email}`, label: site.email },
          { icon: <AlertTriangle size={19} />, title: "Investor grievance", body: "For complaints under the grievance process described on our grievance page.", to: "/legal/grievance", label: "Open grievance page" },
        ].map((c) => (
          <div key={c.title} className="border border-[var(--border)] bg-[var(--card)] p-7">
            <span className="flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--foreground)]">{c.icon}</span>
            <h2 className="mt-6 font-display text-lg font-semibold tracking-[-0.02em]">{c.title}</h2><p className="mt-2 text-sm leading-7 text-[var(--muted)]">{c.body}</p>
            {c.to.startsWith("mailto:") ? <a href={c.to} className="mt-6 inline-flex items-center gap-2 text-sm font-display font-semibold underline underline-offset-4 focus-ring">{c.label}<ArrowUpRight size={13} /></a> : <Link href={c.to} className="mt-6 inline-flex items-center gap-2 text-sm font-display font-semibold underline underline-offset-4 focus-ring">{c.label}<ArrowUpRight size={13} /></Link>}
          </div>
        ))}
      </div><p className="mt-6 text-[12px] leading-6 text-[var(--muted)]">Email addresses shown are placeholders. No support inbox is monitored in this demonstration.</p></section>
    </div>
  );
}
