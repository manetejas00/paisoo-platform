"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "./dashboard-shell";
import { useAuth } from "./auth-context";
import { plans } from "@/data/site";
import { CreditCard, Check, AlertCircle, Download, ArrowRight } from "lucide-react";

type Sub = { id: string; orderId: string; paymentId: string; status: string; startedAt: string; expiresAt: string; demo: boolean };

export function SubscriptionClient() {
  const { user } = useAuth();
  const [sub, setSub] = useState<Sub | null>(null);
  const [mounted, setMounted] = useState(false);
  const [flash, setFlash] = useState("");
  useEffect(() => {
    const raw = localStorage.getItem("paisoo_subscription");
    setSub(raw ? JSON.parse(raw) : null);
    setMounted(true);
  }, []);
  const plan = plans.find((p) => p.id === (user?.plan || "free"))!;
  const daysLeft = sub ? Math.max(0, Math.ceil((new Date(sub.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24))) : null;

  const simulateRenewal = () => {
    if (!sub) return;
    const next = { ...sub, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), paymentId: "demo_renew_" + Date.now() };
    localStorage.setItem("paisoo_subscription", JSON.stringify(next));
    setSub(next);
    setFlash("Demo renewal recorded: expiry extended by 30 days. No payment was taken.");
    setTimeout(() => setFlash(""), 4000);
  };
  const cancel = () => {
    if (!sub) return;
    const next = { ...sub, status: "cancelled" };
    localStorage.setItem("paisoo_subscription", JSON.stringify(next));
    setSub(next);
    setFlash("Demo cancellation recorded. Access remains shown until expiry in a real system.");
    setTimeout(() => setFlash(""), 4000);
  };

  return (
    <DashboardShell title="Subscription" subtitle="View your current plan, demo payment record, invoice stub, expiry and renewal controls. No real payments or charges occur.">
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Current plan</p>
                <div className="mt-2 flex items-baseline gap-3"><h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">{plan.name}</h2><span className="text-sm text-[var(--muted)] capitalize">{user?.plan}</span></div>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--muted)]">{plan.description}</p>
              </div>
              <span className="inline-flex items-center gap-2 border border-lime/50 bg-lime/10 px-3 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em]">{sub?.status === "cancelled" ? "Cancelled" : "Active"}</span>
            </div>
            <ul className="mt-8 grid gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
              {plan.features.map((f) => <li key={f} className="flex gap-2 text-sm text-[var(--muted)]"><Check size={15} className="mt-0.5 shrink-0 text-lime" />{f}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/pricing" className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">Change plan <ArrowRight size={15} /></Link>
              <Link href="/legal/refund" className="inline-flex items-center gap-2 border border-[var(--border)] px-5 py-3 font-display text-sm font-semibold hover:border-[var(--foreground)] focus-ring">Refund policy</Link>
            </div>
          </div>
          <div aria-live="polite" className="min-h-[24px]">{flash && <p className="mt-4 flex items-start gap-2 border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400"><Check size={16} className="mt-0.5 shrink-0" />{flash}</p>}</div>
        </div>

        <aside className="space-y-6">
          <div className="border border-[var(--border)] bg-[var(--card)] p-6">
            <div className="flex items-center gap-2"><CreditCard size={17} /><p className="font-display text-sm font-semibold">Payment record</p></div>
            {!mounted ? <p className="mt-4 text-sm text-[var(--muted)]">Loading…</p> : !sub ? (
              <div className="mt-5 border border-dashed border-[var(--border)] p-6 text-center"><p className="text-sm text-[var(--muted)]">No payment record in this browser.</p><Link href="/pricing" className="mt-3 inline-block text-sm font-display font-semibold underline underline-offset-2">See plans</Link></div>
            ) : (
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Payment ID</span><span className="font-mono text-[11px] text-right">{sub.paymentId}</span></div>
                <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Order ID</span><span className="font-mono text-[11px] text-right">{sub.orderId}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">Started</span><span>{new Date(sub.startedAt).toLocaleDateString("en-IN")}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">Expires</span><span>{new Date(sub.expiresAt).toLocaleDateString("en-IN")}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">Days left</span><span>{daysLeft}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">Mode</span><span className={sub.demo ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}>{sub.demo ? "Demo" : "Test gateway"}</span></div>
                <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-4">
                  <button onClick={simulateRenewal} className="inline-flex items-center gap-1 text-sm font-display font-semibold underline underline-offset-2 focus-ring">Simulate renewal</button>
                  <button onClick={cancel} className="text-sm font-display font-semibold text-rose-600 underline underline-offset-2 focus-ring">Cancel</button>
                </div>
              </div>
            )}
          </div>
          <div className="border border-[var(--border)] p-6">
            <div className="flex items-center gap-2"><Download size={16} /><p className="font-display text-sm font-semibold">Invoice</p></div>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">In production, GST-compliant invoices are issued and stored per payment. In this demo, no invoice is generated.</p>
            <button disabled className="mt-4 w-full border border-[var(--border)] px-4 py-3 font-display text-sm font-semibold text-[var(--muted)] opacity-60" title="Invoices require a live billing integration">Invoice unavailable (demo)</button>
          </div>
          <div className="border border-[var(--border)] bg-amber-500/5 p-5 text-[12px] leading-6 text-[var(--muted)]">
            <p className="flex items-start gap-2"><AlertCircle size={15} className="mt-0.5 shrink-0 text-amber-600" />All subscription actions here are local simulations. No real payment, invoice, tax document, or entitlement is created.</p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
