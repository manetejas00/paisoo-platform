import { demoTicker } from "@/data/demo";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function MarketTicker() {
  const items = [...demoTicker, ...demoTicker];
  return (
    <div
      className="border-b border-[var(--border)] bg-[var(--background)] text-[13px]"
      aria-label="Market ticker with demonstration values"
    >
      <div className="flex items-center">
        <span className="bg-lime px-3 py-3 text-xs font-bold text-ink sm:hidden">DEMO</span>
        <div className="hidden shrink-0 items-center gap-2 border-r border-[var(--border)] px-5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime"></span>
          </span>
          Market pulse
          <span className="ml-2 rounded-sm bg-[var(--foreground)]/5 px-1.5 py-0.5 text-[9px] tracking-[0.1em] text-[var(--muted)]">
            DEMO
          </span>
        </div>
        <div className="overflow-hidden py-2.5">
          <div className="ticker-track">
            {items.map((t, i) => (
              <div key={`${t.symbol}-${i}`} className="flex items-center gap-2 px-5 whitespace-nowrap">
                <span className="font-display font-medium text-[var(--foreground)]">{t.symbol}</span>
                <span className="tabular-nums text-[var(--muted)]">{t.value}</span>
                <span className={`inline-flex items-center gap-0.5 tabular-nums ${t.up ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {t.up ? <ArrowUpRight size={13} aria-hidden="true" /> : <ArrowDownRight size={13} aria-hidden="true" />}
                  {t.change}
                </span>
                <span className="ml-3 text-[var(--border)]" aria-hidden="true">/</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
