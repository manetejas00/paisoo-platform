"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "./dashboard-shell";
import { getPortfolio, setPortfolio, type Holding } from "@/lib/store";
import { Trash2, Plus, AlertCircle, Check, Briefcase } from "lucide-react";
import { formatINR } from "@/lib/utils";

export function PortfolioClient() {
  const [items, setItems] = useState<Holding[]>([]);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({ symbol: "", name: "", qty: "", avgPrice: "", note: "" });
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");

  useEffect(() => { setItems(getPortfolio()); setMounted(true); }, []);
  const persist = (next: Holding[]) => { setItems(next); setPortfolio(next); };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const symbol = form.symbol.trim().toUpperCase();
    const qty = Number(form.qty);
    const avgPrice = Number(form.avgPrice);
    if (!symbol) { setError("Symbol is required."); return; }
    if (!Number.isFinite(qty) || qty <= 0) { setError("Quantity must be greater than zero."); return; }
    if (!Number.isFinite(avgPrice) || avgPrice <= 0) { setError("Average price must be greater than zero."); return; }
    if (items.some((i) => i.symbol === symbol)) { setError("This symbol is already in your portfolio. Edit or remove it first."); return; }
    persist([...items, { symbol, name: form.name.trim() || symbol, qty, avgPrice, note: form.note.trim() || undefined }]);
    setForm({ symbol: "", name: "", qty: "", avgPrice: "", note: "" });
    setError(""); setFlash(`Added ${symbol}. (Saved locally.)`); setTimeout(() => setFlash(""), 3000);
  };

  const totalInvested = items.reduce((s, i) => s + i.qty * i.avgPrice, 0);

  return (
    <DashboardShell title="Portfolio" subtitle="A demo tracker for holdings and thesis notes. No broker connection, no live prices, no real money.">
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="grid gap-3 border border-[var(--border)] bg-[var(--card)] p-5 sm:grid-cols-3">
            <div><p className="font-display text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Holdings</p><p className="mt-2 font-display text-2xl font-semibold">{items.length}</p></div>
            <div><p className="font-display text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Invested (cost basis)</p><p className="mt-2 font-display text-2xl font-semibold tabular-nums">{formatINR(totalInvested)}</p></div>
            <div><p className="font-display text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Live value</p><p className="mt-2 font-display text-2xl font-semibold text-[var(--muted)]">Not connected</p></div>
          </div>
          <p className="mt-3 text-[11px] leading-5 text-[var(--muted)]">Only your entered cost basis is shown. Paisoo does not fetch live prices in this demo, so no P&L is calculated.</p>
          <div aria-live="polite" className="min-h-[24px]">{flash && <p className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"><Check size={15} /> {flash}</p>}</div>
          {error && <div className="mt-3 flex items-start gap-2 border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-sm text-rose-600 dark:text-rose-400" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}</div>}

          {mounted && items.length === 0 ? (
            <div className="mt-8 border border-dashed border-[var(--border)] p-12 text-center">
              <Briefcase size={24} className="mx-auto text-[var(--muted)]" />
              <p className="mt-4 font-display text-lg font-semibold">No holdings yet</p>
              <p className="mt-2 text-sm text-[var(--muted)]">Add a holding on the right to see your cost-basis overview.</p>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead><tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"><th className="py-3 pr-4">Symbol</th><th className="py-3 pr-4">Qty</th><th className="py-3 pr-4">Avg price</th><th className="py-3 pr-4">Cost</th><th className="py-3 text-right"><span className="sr-only">Remove</span></th></tr></thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {items.map((i) => (
                    <tr key={i.symbol}>
                      <td className="py-4 pr-4"><span className="font-display font-semibold">{i.symbol}</span><span className="block text-xs text-[var(--muted)]">{i.name}</span>{i.note && <span className="mt-1 block text-[11px] italic text-[var(--muted)]">“{i.note}”</span>}</td>
                      <td className="py-4 pr-4 tabular-nums">{i.qty}</td>
                      <td className="py-4 pr-4 tabular-nums">{formatINR(i.avgPrice)}</td>
                      <td className="py-4 pr-4 tabular-nums">{formatINR(i.qty * i.avgPrice)}</td>
                      <td className="py-4 text-right"><button onClick={() => { persist(items.filter((x) => x.symbol !== i.symbol)); setFlash(`Removed ${i.symbol}.`); setTimeout(() => setFlash(""), 3000); }} className="inline-flex p-2 text-[var(--muted)] hover:text-rose-500 focus-ring" aria-label={`Remove ${i.symbol}`}><Trash2 size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <aside className="border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="font-display text-sm font-semibold">Add a holding</p>
          <p className="mt-2 text-xs leading-6 text-[var(--muted)]">Enter values you know. These are stored in this browser only.</p>
          <form onSubmit={add} className="mt-5 grid gap-4" noValidate>
            <div><label htmlFor="pf-symbol" className="label-base">Symbol</label><input id="pf-symbol" value={form.symbol} onChange={(e) => { setForm({ ...form, symbol: e.target.value }); setError(""); }} className="input-base uppercase" /></div>
            <div><label htmlFor="pf-name" className="label-base">Name (optional)</label><input id="pf-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-base" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label htmlFor="pf-qty" className="label-base">Quantity</label><input id="pf-qty" type="number" min="0" step="any" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} className="input-base tabular-nums" /></div>
              <div><label htmlFor="pf-price" className="label-base">Avg price</label><input id="pf-price" type="number" min="0" step="any" value={form.avgPrice} onChange={(e) => setForm({ ...form, avgPrice: e.target.value })} className="input-base tabular-nums" /></div>
            </div>
            <div><label htmlFor="pf-note" className="label-base">Thesis note (optional)</label><textarea id="pf-note" rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="input-base resize-y" placeholder="Why do you own this?" /></div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink"><Plus size={15} /> Add holding</button>
          </form>
        </aside>
      </div>
    </DashboardShell>
  );
}
