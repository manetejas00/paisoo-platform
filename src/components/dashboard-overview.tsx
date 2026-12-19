"use client";

import Link from "next/link";
import { DashboardShell } from "./dashboard-shell";
import { useAuth } from "./auth-context";
import { useEffect, useState } from "react";
import { getWatchlist, getPortfolio, getNotifications, seedNotifications, type Notification } from "@/lib/store";
import { ArrowRight, Star, Briefcase, Bell, BookOpen, FileText, ArrowUpRight } from "lucide-react";
import { researchReports, academyModules } from "@/data/demo";

export function DashboardOverview() {
  const { user } = useAuth();
  const [watchCount, setWatchCount] = useState(0);
  const [holdings, setHoldings] = useState(0);
  const [notes, setNotes] = useState<Notification[]>([]);

  useEffect(() => {
    setWatchCount(getWatchlist().length);
    setHoldings(getPortfolio().length);
    seedNotifications();
    setNotes(getNotifications());
  }, []);

  const tiles = [
    { href: "/dashboard/watchlist", label: "Watchlist", value: `${watchCount} symbols`, icon: Star, desc: "Track ideas you care about." },
    { href: "/dashboard/portfolio", label: "Portfolio", value: `${holdings} holdings`, icon: Briefcase, desc: "See your positions and notes." },
    { href: "/dashboard/notifications", label: "Research alerts", value: `${notes.filter((n) => !n.read).length} unread`, icon: Bell, desc: "Updates from the research desk." },
    { href: "/dashboard/learning", label: "Academy", value: `${academyModules.length} modules`, icon: BookOpen, desc: "Pick up where you left off." },
  ];

  return (
    <DashboardShell title={`Good to see you, ${user?.name.split(" ")[0] ?? "there"}.`} subtitle="Here's your Paisoo workspace. Everything here is demonstration data stored in this browser — no live broker or market connection.">
      <div className="grid gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => {
          const Icon = t.icon;
          return (
            <Link key={t.href} href={t.href} className="group bg-[var(--background)] p-6 transition hover:bg-[var(--card)] focus-ring">
              <div className="flex items-start justify-between">
                <Icon size={19} className="text-[var(--foreground)]" />
                <ArrowUpRight size={16} className="text-[var(--muted)] transition group-hover:text-[var(--foreground)]" />
              </div>
              <p className="mt-8 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">{t.label}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">{t.value}</p>
              <p className="mt-2 text-xs leading-6 text-[var(--muted)]">{t.desc}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section>
          <div className="flex items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <p className="eyebrow">Recent research</p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">From the desk</h2>
            </div>
            <Link href="/research" className="inline-flex items-center gap-1 text-xs font-display font-medium hover:underline focus-ring">All research <ArrowRight size={13} /></Link>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {researchReports.slice(0, 4).map((r) => (
              <Link key={r.slug} href={`/research/${r.slug}`} className="group flex items-start justify-between gap-6 py-4 focus-ring">
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)] group-hover:underline">{r.title}</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">{r.category} · {r.readTime} · {r.access === "free" ? "Free" : `${r.access} plan`}</p>
                </div>
                <ArrowUpRight size={15} className="mt-1 shrink-0 text-[var(--muted)]" />
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <p className="eyebrow">Activity</p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">Latest alerts</h2>
            </div>
            <Link href="/dashboard/notifications" className="text-xs font-display font-medium hover:underline focus-ring">View all</Link>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {notes.slice(0, 4).map((n) => (
              <div key={n.id} className="flex gap-3 py-4">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.read ? "bg-[var(--border)]" : "bg-lime"}`} />
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">{n.title}</p>
                  <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{n.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border border-[var(--border)] bg-[var(--card)] p-5">
            <div className="flex items-center gap-2"><FileText size={16} /><p className="font-display text-sm font-semibold">Research transparency</p></div>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Every report on Paisoo shows methodology, analyst, date, risks, and version history. No recommendation is made.</p>
            <Link href="/research" className="mt-4 inline-flex items-center gap-1 text-sm font-display font-medium underline underline-offset-4">Browse archive <ArrowRight size={13} /></Link>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
