"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "./dashboard-shell";
import { academyModules } from "@/data/demo";
import { Check, ArrowRight, BookOpen } from "lucide-react";

const KEY = "paisoo_learning";
export function LearningClient() {
  const [done, setDone] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setDone(JSON.parse(localStorage.getItem(KEY) || "[]")); setMounted(true); }, []);
  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    setDone(next); localStorage.setItem(KEY, JSON.stringify(next));
  };
  const pct = mounted ? Math.round((done.length / academyModules.length) * 100) : 0;

  return (
    <DashboardShell title="Learning" subtitle="Track your progress through Paisoo Academy. Module content is demonstration content — no real course certification is issued.">
      <div className="border border-[var(--border)] bg-[var(--card)] p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="font-display text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Your progress</p><p className="mt-2 font-display text-3xl font-semibold">{mounted ? `${done.length} / ${academyModules.length} modules` : "Loading…"}</p></div>
          <p className="font-display text-3xl font-semibold text-[var(--muted)]">{pct}%</p>
        </div>
        <div className="mt-5 h-1.5 w-full bg-[var(--border)]"><div className="h-full bg-lime transition-all" style={{ width: `${pct}%` }} /></div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {academyModules.map((m) => {
          const complete = done.includes(m.id);
          return (
            <div key={m.id} className={`border p-6 ${complete ? "border-lime/60 bg-lime/5" : "border-[var(--border)] bg-[var(--card)]"}`}>
              <div className="flex items-start justify-between gap-4">
                <div><p className="font-display text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">{m.level} · {m.lessons} lessons · {m.duration}</p><h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em]">{m.title}</h3></div>
                <BookOpen size={18} className="text-[var(--muted)]" />
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{m.description}</p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
                <button onClick={() => toggle(m.id)} className={`inline-flex items-center gap-2 font-display text-sm font-semibold focus-ring ${complete ? "text-emerald-600 dark:text-emerald-400" : "text-[var(--foreground)] hover:text-[var(--muted)]"}`}>
                  <span className={`inline-flex h-5 w-5 items-center justify-center border ${complete ? "border-emerald-500 bg-emerald-500 text-white" : "border-[var(--border)]"}`}>{complete && <Check size={13} />}</span>
                  {complete ? "Completed" : "Mark complete"}
                </button>
                <Link href="/academy" className="inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--foreground)] focus-ring">Module info <ArrowRight size={12} /></Link>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-[11px] text-[var(--muted)]">Progress is stored locally in this browser and does not represent completion of a certified course.</p>
    </DashboardShell>
  );
}
