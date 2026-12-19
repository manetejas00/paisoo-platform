"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "./dashboard-shell";
import { getWatchlist, setWatchlist, type WatchItem } from "@/lib/store";
import { watchlistDemo } from "@/data/demo";
import { Trash2, Plus, Search, Check, AlertCircle } from "lucide-react";

export function WatchlistClient() {
  const [items, setItems] = useState<WatchItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [symbol, setSymbol] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");

  useEffect(() => {
    setItems(getWatchlist());
    setMounted(true);
  }, []);

  const persist = (next: WatchItem[]) => { setItems(next); setWatchlist(next); };
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const s = symbol.trim().toUpperCase();
    if (!s) { setError("Enter a symbol."); return; }
    if (items.find((i) => i.symbol === s)) { setError("That symbol is already on your watchlist."); return; }
    persist([...items, { symbol: s, name: name.trim() || s, addedAt: new Date().toISOString() }]);
    setSymbol(""); setName(""); setError(""); setFlash(`Added ${s}. (Saved locally.)`);
    setTimeout(() => setFlash(""), 3000);
  };
  const remove = (s: string) => { persist(items.filter((i) => i.symbol !== s)); setFlash(`Removed ${s}.`); setTimeout(() => setFlash(""), 3000); };
  const addSuggestion = (w: (typeof watchlistDemo)[number]) => {
    if (items.find((i) => i.symbol === w.symbol)) { setError(`${w.symbol} is already added.`); return; }
    persist([...items, { symbol: w.symbol, name: w.name, addedAt: new Date().toISOString() }]);
    setError(""); setFlash(`Added ${w.symbol}.`); setTimeout(() => setFlash(""), 3000);
  };

  const filtered = items.filter((i) => (i.symbol + i.name).toLowerCase().includes(query.toLowerCase()));
  const suggestions = watchlistDemo.filter((w) => !items.some((i) => i.symbol === w.symbol) && (w.symbol + w.name).toLowerCase().includes(query.toLowerCase()));

  return (
    <DashboardShell title="Watchlist" subtitle="Track ideas, not noise. Symbols and prices here are demonstration data saved in this browser. No live market feed.">
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter your watchlist" aria-label="Filter watchlist" className="input-base pl-10" />
            </div>
            <p className="text-xs text-[var(--muted)]">{mounted ? `${items.length} symbol${items.length === 1 ? "" : "s"}` : "Loading…"}</p>
          </div>
          <div aria-live="polite" className="min-h-[24px]">{flash && <p className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"><Check size={15} /> {flash}</p>}</div>
          {error && <div className="mt-3 flex items-start gap-2 border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-sm text-rose-600 dark:text-rose-400" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}</div>}

          {mounted && filtered.length === 0 ? (
            <div className="mt-8 border border-dashed border-[var(--border)] p-12 text-center">
              <p className="font-display text-lg font-semibold text-[var(--foreground)]">{query ? "No matches" : "Your watchlist is empty"}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{query ? "Try another symbol or name." : "Add a symbol using the form, or pick a demo suggestion."}</p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    <th className="py-3 pr-4 font-semibold">Symbol</th>
                    <th className="py-3 pr-4 font-semibold">Name</th>
                    <th className="py-3 pr-4 font-semibold">Demo price</th>
                    <th className="py-3 pr-4 font-semibold">Added</th>
                    <th className="py-3 font-semibold text-right"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {filtered.map((i) => {
                    const demo = watchlistDemo.find((w) => w.symbol === i.symbol);
                    return (
                      <tr key={i.symbol}>
                        <td className="py-4 pr-4 font-display font-semibold text-[var(--foreground)]">{i.symbol}</td>
                        <td className="py-4 pr-4 text-[var(--muted)]">{i.name}</td>
                        <td className="py-4 pr-4 tabular-nums text-[var(--muted)]">{demo ? `₹${demo.price.toLocaleString("en-IN")}` : "—"}<span className="ml-2 text-[10px] uppercase">demo</span></td>
                        <td className="py-4 pr-4 text-xs text-[var(--muted)]">{new Date(i.addedAt).toLocaleDateString("en-IN")}</td>
                        <td className="py-4 text-right"><button onClick={() => remove(i.symbol)} className="inline-flex p-2 text-[var(--muted)] hover:text-rose-500 focus-ring" aria-label={`Remove ${i.symbol}`}><Trash2 size={15} /></button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-4 text-[11px] leading-5 text-[var(--muted)]">Prices shown for demo symbols are fictional sample values, not live or real market prices. Do not use them for decisions.</p>
        </div>

        <aside className="space-y-6">
          <div className="border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="font-display text-sm font-semibold text-[var(--foreground)]">Add a symbol</p>
            <form onSubmit={add} className="mt-5 grid gap-4">
              <div>
                <label htmlFor="watch-symbol" className="label-base">Symbol</label>
                <input id="watch-symbol" value={symbol} onChange={(e) => { setSymbol(e.target.value); setError(""); }} className="input-base uppercase" placeholder="e.g. TCS" />
              </div>
              <div>
                <label htmlFor="watch-name" className="label-base">Name (optional)</label>
                <input id="watch-name" value={name} onChange={(e) => setName(e.target.value)} className="input-base" placeholder="Company name" />
              </div>
              <button type="submit" className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite transition hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">
                <Plus size={15} /> Add to watchlist
              </button>
            </form>
          </div>
          <div className="border border-[var(--border)] p-6">
            <p className="font-display text-sm font-semibold text-[var(--foreground)]">Demo suggestions</p>
            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">Fictional sample names for demonstrating the watchlist flow.</p>
            <div className="mt-4 space-y-2">
              {suggestions.slice(0, 5).map((w) => (
                <button key={w.symbol} onClick={() => addSuggestion(w)} className="flex w-full items-center justify-between border border-[var(--border)] px-3 py-2.5 text-left text-sm hover:border-[var(--foreground)]/40 focus-ring">
                  <span><span className="font-display font-semibold text-[var(--foreground)]">{w.symbol}</span><span className="ml-2 text-xs text-[var(--muted)]">{w.name}</span></span>
                  <Plus size={14} className="text-[var(--muted)]" />
                </button>
              ))}
              {suggestions.length === 0 && <p className="text-sm text-[var(--muted)]">All demo suggestions are on your watchlist.</p>}
            </div>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
