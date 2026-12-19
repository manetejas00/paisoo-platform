"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "./dashboard-shell";
import { getNotifications, setNotifications, seedNotifications, type Notification } from "@/lib/store";
import { Bell, Check, CheckCheck, Trash2 } from "lucide-react";

export function NotificationsClient() {
  const [items, setItems] = useState<Notification[]>([]);
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  useEffect(() => { seedNotifications(); setItems(getNotifications()); setMounted(true); }, []);
  const persist = (next: Notification[]) => { setItems(next); setNotifications(next); };
  const visible = filter === "unread" ? items.filter((n) => !n.read) : items;

  return (
    <DashboardShell title="Notifications" subtitle="Research alerts and account updates. These are demo notifications generated locally — no emails are sent.">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div className="flex gap-2" role="group" aria-label="Filter notifications">
          {(["all", "unread"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`px-4 py-2 font-display text-[13px] font-semibold border focus-ring ${filter === f ? "bg-ink text-offwhite border-ink dark:bg-lime dark:text-ink dark:border-lime" : "border-[var(--border)] text-[var(--muted)]"}`}>
              {f === "all" ? "All" : `Unread (${items.filter((n) => !n.read).length})`}
            </button>
          ))}
        </div>
        <button onClick={() => persist(items.map((n) => ({ ...n, read: true })))} className="inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--foreground)] focus-ring"><CheckCheck size={15} /> Mark all read</button>
      </div>
      {mounted && visible.length === 0 ? (
        <div className="mt-8 border border-dashed border-[var(--border)] p-12 text-center"><Bell size={24} className="mx-auto text-[var(--muted)]" /><p className="mt-4 font-display text-lg font-semibold">Nothing here</p><p className="mt-2 text-sm text-[var(--muted)]">You&apos;re all caught up.</p></div>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {visible.map((n) => (
            <div key={n.id} className={`flex gap-4 py-5 ${!n.read ? "bg-lime/5" : ""}`}>
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-[var(--border)]" : "bg-lime"}`} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3"><p className="font-display text-sm font-semibold text-[var(--foreground)]">{n.title}</p><span className="font-display text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">{n.kind}</span></div>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{n.body}</p>
                <p className="mt-2 text-[11px] text-[var(--muted)]">{new Date(n.date).toLocaleString("en-IN")}</p>
              </div>
              <div className="flex shrink-0 items-start gap-1">
                {!n.read && <button onClick={() => persist(items.map((x) => x.id === n.id ? { ...x, read: true } : x))} className="inline-flex p-2 text-[var(--muted)] hover:text-[var(--foreground)] focus-ring" aria-label={`Mark ${n.title} as read`}><Check size={15} /></button>}
                <button onClick={() => persist(items.filter((x) => x.id !== n.id))} className="inline-flex p-2 text-[var(--muted)] hover:text-rose-500 focus-ring" aria-label={`Delete ${n.title}`}><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
