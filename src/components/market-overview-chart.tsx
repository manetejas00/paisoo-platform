"use client";

import { useEffect, useRef, useState } from "react";
import { createChart, ColorType, AreaSeries, type IChartApi } from "lightweight-charts";
import { marketIndices } from "@/data/demo";

export function MarketOverviewChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!containerRef.current || !mounted) return;
    const container = containerRef.current;
    const isDark = document.documentElement.classList.contains("dark");

    const chart = createChart(container, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: isDark ? "#A8B3C2" : "#5F6B7A",
        fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
      },
      grid: {
        vertLines: { color: isDark ? "rgba(248,249,245,0.06)" : "rgba(17,24,39,0.06)" },
        horzLines: { color: isDark ? "rgba(248,249,245,0.06)" : "rgba(17,24,39,0.06)" },
      },
      width: container.clientWidth,
      height: 320,
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false },
      crosshair: { vertLine: { labelVisible: false } },
      handleScroll: false,
      handleScale: false,
    });

    const series = chart.addSeries(AreaSeries, {
      lineColor: "#D8F36A",
      topColor: "rgba(216,243,106,0.35)",
      bottomColor: "rgba(216,243,106,0.0)",
      lineWidth: 2,
      priceLineVisible: false,
    });

    const now = new Date();
    const data = marketIndices[active].series.map((v, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (marketIndices[active].series.length - 1 - i));
      const date = d.toISOString().slice(0, 10);
      return { time: date, value: v };
    });
    series.setData(data);
    chart.timeScale().fitContent();
    chartRef.current = chart;

    const ro = new ResizeObserver(() => {
      chart.applyOptions({ width: container.clientWidth });
    });
    ro.observe(container);

    // respond to theme changes
    const obs = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains("dark");
      chart.applyOptions({
        layout: { textColor: dark ? "#A8B3C2" : "#5F6B7A" },
        grid: {
          vertLines: { color: dark ? "rgba(248,249,245,0.06)" : "rgba(17,24,39,0.06)" },
          horzLines: { color: dark ? "rgba(248,249,245,0.06)" : "rgba(17,24,39,0.06)" },
        },
      });
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      ro.disconnect();
      obs.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [active, mounted]);

  const idx = marketIndices[active];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {marketIndices.map((m, i) => (
          <button
            key={m.name}
            onClick={() => setActive(i)}
            className={`px-4 py-2 font-display text-[12px] font-semibold tracking-[-0.01em] transition focus-ring border ${
              i === active
                ? "bg-ink text-offwhite border-ink dark:bg-lime dark:text-ink dark:border-lime"
                : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]"
            }`}
            aria-pressed={i === active}
          >
            {m.name}
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">{idx.name} <span className="ml-2 text-[10px] bg-[var(--foreground)]/5 px-1.5 py-0.5">DEMO</span></p>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] tabular-nums">
              {idx.value.toLocaleString("en-IN")}
            </span>
            <span className={`font-display text-sm font-medium ${idx.change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
              {idx.change >= 0 ? "+" : ""}{idx.change}%
            </span>
          </div>
        </div>
        <p className="text-[11px] text-[var(--muted)] max-w-[220px] text-right">
          Sample chart for demonstration. Not live market data.
        </p>
      </div>
      <div ref={containerRef} className="mt-6 w-full" aria-label={`${idx.name} sample price chart`} role="img" />
    </div>
  );
}
