"use client";

import { useAuth } from "./auth-context";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Tag, DisclaimerBanner } from "./ui";
import { Check, GitBranch, CalendarDays, UserRound, ShieldCheck, AlertTriangle, Lock, ArrowRight } from "lucide-react";
import type { researchReports } from "@/data/demo";

type Report = (typeof researchReports)[number];
const order = { free: 0, plus: 1, pro: 2, elite: 3 } as const;

export function ResearchBody({ report }: { report: Report }) {
  const { user, loading } = useAuth();
  const [notified, setNotified] = useState(false);
  const hasAccess = !loading && user ? order[user.plan] >= order[report.access] : report.access === "free";

  useEffect(() => {
    if (!loading && !hasAccess && report.access !== "free") {
      // keep the page visible with a gated state; no forced redirect
    }
  }, [hasAccess, loading, report.access]);

  return (
    <div className="section-pad">
      <div className="container-shell grid gap-12 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="lime">{report.category}</Tag>
            <Tag>{report.status}</Tag>
            <Tag tone="muted">Version 1.{report.updated === report.date ? "0" : "1"}</Tag>
          </div>
          <h1 className="mt-6 max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            {report.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
            <span className="inline-flex items-center gap-2"><UserRound size={15} /> {report.analyst}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays size={15} /> Published {new Date(report.date).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</span>
            <span className="inline-flex items-center gap-2"><GitBranch size={15} /> Updated {new Date(report.updated).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
            <span>{report.readTime}</span>
          </div>

          <div className="mt-8">
            <DisclaimerBanner />
          </div>

          {!hasAccess ? (
            <div className="mt-10 border border-[var(--border)] bg-[var(--card)] p-8 sm:p-12">
              <div className="flex h-12 w-12 items-center justify-center border border-[var(--border)] text-[var(--foreground)]"><Lock size={20} /></div>
              <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em]">This report needs {report.access} access</h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--muted)]">
                You can see the structure and disclosures below. Upgrade or sign in with an eligible account to read the full demonstration report. No payment is required in this demo environment.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link href={`/pricing?plan=${report.access}`} className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite transition hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">
                  View plans <ArrowRight size={15} />
                </Link>
                <Link href="/login" className="inline-flex items-center gap-2 border border-[var(--border)] px-5 py-3 font-display text-sm font-semibold text-[var(--foreground)] hover:border-[var(--foreground)] focus-ring">
                  Sign in
                </Link>
              </div>
            </div>
          ) : (
            <div className="prose-paisoo mt-10 space-y-8">
              <section>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">Summary</h2>
                <p className="mt-3 text-[15px] leading-8 text-[var(--muted)]">{report.summary}</p>
                <p className="mt-4 text-[15px] leading-8 text-[var(--muted)]">
                  This is a demonstration research record. It is designed to show how Paisoo structures a note — including the framework, disclosures, and version trail — and does not contain a buy, sell, or hold recommendation.
                </p>
              </section>
              <section>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">Research methodology</h2>
                <ol className="mt-4 space-y-3">
                  {report.methodology.map((m, i) => (
                    <li key={m} className="flex gap-4 text-[15px] leading-8 text-[var(--muted)]">
                      <span className="mt-1 font-display text-xs font-semibold text-[var(--foreground)]">0{i + 1}</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">Risk disclosures</h2>
                <div className="mt-4 border-l-2 border-amber-500 pl-5">
                  <ul className="space-y-3">
                    {report.risks.map((r) => (
                      <li key={r} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                        <AlertTriangle size={15} className="mt-1 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          )}

          <div className="mt-12 border-t border-[var(--border)] pt-8">
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em]">Publication record</h2>
            <div className="mt-5 border border-[var(--border)]">
              <div className="grid grid-cols-[90px_1fr_auto] gap-4 border-b border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                <span>Version</span><span>Record</span><span>Status</span>
              </div>
              <div className="grid grid-cols-[90px_1fr_auto] gap-4 border-b border-[var(--border)] px-4 py-3 text-sm">
                <span className="font-display font-medium">v1.0</span>
                <span className="text-[var(--muted)]">Initial publication — {new Date(report.date).toLocaleDateString("en-IN")}</span>
                <span className="text-emerald-600 dark:text-emerald-400">Approved</span>
              </div>
              {report.updated !== report.date && (
                <div className="grid grid-cols-[90px_1fr_auto] gap-4 px-4 py-3 text-sm">
                  <span className="font-display font-medium">v1.1</span>
                  <span className="text-[var(--muted)]">Disclosure & clarity update — {new Date(report.updated).toLocaleDateString("en-IN")}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">Approved</span>
                </div>
              )}
            </div>
            <p className="mt-3 text-[11px] leading-5 text-[var(--muted)]">
              Publication history is immutable in production. In this demo it is rendered from static records. No edits are possible from the public site; admin changes are review-gated.
            </p>
          </div>
        </article>

        <aside className="space-y-6">
          <div className="border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Report details</p>
            <dl className="mt-5 space-y-4 text-sm">
              <div><dt className="text-[var(--muted)]">Category</dt><dd className="mt-1 font-medium text-[var(--foreground)]">{report.category}</dd></div>
              <div><dt className="text-[var(--muted)]">Sector</dt><dd className="mt-1 font-medium text-[var(--foreground)]">{report.sector}</dd></div>
              <div><dt className="text-[var(--muted)]">Access</dt><dd className="mt-1 font-medium capitalize text-[var(--foreground)]">{report.access}</dd></div>
              <div><dt className="text-[var(--muted)]">Status</dt><dd className="mt-1 font-medium text-[var(--foreground)]">{report.status}</dd></div>
              <div><dt className="text-[var(--muted)]">Analyst</dt><dd className="mt-1 font-medium text-[var(--foreground)]">{report.analyst}</dd></div>
            </dl>
          </div>
          <div className="border border-[var(--border)] p-6">
            <div className="flex items-center gap-2"><ShieldCheck size={17} /><p className="font-display text-sm font-semibold">Research integrity</p></div>
            <ul className="mt-4 space-y-3 text-sm text-[var(--muted)]">
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-lime" /> Method documented</li>
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-lime" /> Risks disclosed</li>
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-lime" /> Version history retained</li>
              <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-lime" /> Approval status shown</li>
            </ul>
          </div>
          <div className="border border-[var(--border)] bg-ink p-6 text-offwhite">
            <p className="font-display text-sm font-semibold">Paisoo alerts</p>
            <p className="mt-2 text-sm leading-6 text-offwhite/60">Get notified when research changes. In this demo, the button records a local preference.</p>
            <button
              onClick={() => { setNotified(true); try { const k = "paisoo_research_alerts"; const arr = JSON.parse(localStorage.getItem(k) || "[]") as string[]; if (!arr.includes(report.slug)) { arr.push(report.slug); localStorage.setItem(k, JSON.stringify(arr)); } } catch {} }}
              className="mt-5 w-full bg-lime px-4 py-3 font-display text-sm font-semibold text-ink transition hover:bg-offwhite focus-ring"
            >
              {notified ? "Alert preference saved (demo)" : "Notify me about updates"}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
