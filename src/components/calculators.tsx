"use client";

import { useState, useMemo } from "react";
import { cn, formatINR } from "@/lib/utils";
import { Calculator as CalcIcon, RotateCcw, AlertCircle, Info } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type CalcId = "sip" | "lumpsum" | "cagr" | "emi" | "swp";

const tabs: { id: CalcId; label: string }[] = [
  { id: "sip", label: "SIP" },
  { id: "lumpsum", label: "Lumpsum" },
  { id: "cagr", label: "CAGR" },
  { id: "emi", label: "EMI" },
  { id: "swp", label: "SWP" },
];

function Field({
  id,
  label,
  value,
  onChange,
  suffix,
  min = 0,
  step = 1,
  hint,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
  min?: number;
  step?: number;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label-base">{label}</label>
      <div className="relative">
        <input
          id={id}
          type="number"
          min={min}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => {
            const n = Number(e.target.value);
            onChange(Number.isFinite(n) ? n : 0);
          }}
          className="input-base pr-12 tabular-nums"
        />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[var(--muted)]">{suffix}</span>}
      </div>
      {hint && <p className="mt-1.5 text-[11px] text-[var(--muted)]">{hint}</p>}
    </div>
  );
}

function ResultCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-[var(--border)] bg-[var(--background)] p-5">
      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)] tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-[11px] text-[var(--muted)]">{sub}</p>}
    </div>
  );
}

export function Calculators() {
  const [active, setActive] = useState<CalcId>("sip");
  const [error, setError] = useState("");

  // SIP
  const [sipMonthly, setSipMonthly] = useState(5000);
  const [sipYears, setSipYears] = useState(10);
  const [sipRate, setSipRate] = useState(12);
  // Lumpsum
  const [lumAmount, setLumAmount] = useState(100000);
  const [lumYears, setLumYears] = useState(10);
  const [lumRate, setLumRate] = useState(12);
  // CAGR
  const [cagrStart, setCagrStart] = useState(100000);
  const [cagrEnd, setCagrEnd] = useState(180000);
  const [cagrYears, setCagrYears] = useState(5);
  // EMI
  const [emiPrincipal, setEmiPrincipal] = useState(500000);
  const [emiRate, setEmiRate] = useState(10);
  const [emiYears, setEmiYears] = useState(5);
  // SWP
  const [swpCorpus, setSwpCorpus] = useState(1000000);
  const [swpMonthly, setSwpMonthly] = useState(10000);
  const [swpRate, setSwpRate] = useState(8);
  const [swpYears, setSwpYears] = useState(10);

  const validate = () => {
    const map: Record<CalcId, boolean> = {
      sip: sipMonthly > 0 && sipYears > 0 && sipRate >= 0,
      lumpsum: lumAmount > 0 && lumYears > 0 && lumRate >= 0,
      cagr: cagrStart > 0 && cagrEnd > 0 && cagrYears > 0,
      emi: emiPrincipal > 0 && emiYears > 0 && emiRate >= 0,
      swp: swpCorpus > 0 && swpMonthly > 0 && swpYears > 0 && swpRate >= 0,
    };
    if (!map[active]) {
      setError("Please enter values greater than zero (rate can be zero). Example values are pre-filled.");
      return false;
    }
    setError("");
    return true;
  };

  const sipData = useMemo(() => {
    const r = sipRate / 100 / 12;
    const n = sipYears * 12;
    let balance = 0;
    const arr = [{ year: "Start", value: 0, invested: 0 }];
    for (let m = 1; m <= n; m++) {
      balance = balance * (1 + r) + sipMonthly;
      if (m % 12 === 0 || m === n) arr.push({ year: `Y${Math.ceil(m / 12)}`, value: Math.round(balance), invested: sipMonthly * m });
    }
    return arr;
  }, [sipMonthly, sipYears, sipRate]);

  const lumData = useMemo(() => {
    const r = lumRate / 100;
    const arr = [{ year: "Start", value: lumAmount, invested: lumAmount }];
    for (let y = 1; y <= lumYears; y++) arr.push({ year: `Y${y}`, value: Math.round(lumAmount * Math.pow(1 + r, y)), invested: lumAmount });
    return arr;
  }, [lumAmount, lumYears, lumRate]);

  const swpData = useMemo(() => {
    const r = swpRate / 100 / 12;
    let corpus = swpCorpus;
    const arr = [{ year: "Start", value: Math.round(corpus) }];
    for (let m = 1; m <= swpYears * 12; m++) {
      corpus = corpus * (1 + r) - swpMonthly;
      if (corpus <= 0) { corpus = 0; arr.push({ year: `Y${Math.ceil(m / 12)} (depleted)`, value: 0 }); break; }
      if (m % 12 === 0) arr.push({ year: `Y${m / 12}`, value: Math.round(corpus) });
    }
    return arr;
  }, [swpCorpus, swpMonthly, swpRate, swpYears]);

  const sipResult = useMemo(() => {
    const r = sipRate / 100 / 12;
    const n = sipYears * 12;
    return r === 0 ? sipMonthly * n : sipMonthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  }, [sipMonthly, sipYears, sipRate]);
  const lumResult = lumAmount * Math.pow(1 + lumRate / 100, lumYears);
  const cagrResult = (Math.pow(cagrEnd / Math.max(cagrStart, 1), 1 / cagrYears) - 1) * 100;
  const emiResult = useMemo(() => {
    const r = emiRate / 100 / 12;
    const n = emiYears * 12;
    return r === 0 ? emiPrincipal / n : (emiPrincipal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [emiPrincipal, emiRate, emiYears]);
  const swpRemaining = swpData[swpData.length - 1]?.value ?? 0;

  const reset = () => {
    setSipMonthly(5000); setSipYears(10); setSipRate(12);
    setLumAmount(100000); setLumYears(10); setLumRate(12);
    setCagrStart(100000); setCagrEnd(180000); setCagrYears(5);
    setEmiPrincipal(500000); setEmiRate(10); setEmiYears(5);
    setSwpCorpus(1000000); setSwpMonthly(10000); setSwpRate(8); setSwpYears(10);
    setError("");
  };

  const chartData = active === "sip" ? sipData : active === "lumpsum" ? lumData : active === "swp" ? swpData : [];
  const showChart = chartData.length > 1;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Financial calculators">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              id={`tab-${t.id}`}
              onClick={() => { setActive(t.id); setError(""); }}
              className={cn(
                "px-4 py-2 font-display text-[13px] font-semibold transition focus-ring",
                active === t.id ? "bg-ink text-offwhite dark:bg-lime dark:text-ink" : "text-[var(--muted)] hover:text-[var(--foreground)]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button onClick={reset} className="inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--foreground)] focus-ring">
          <RotateCcw size={13} /> Reset all
        </button>
      </div>

      <div id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-8 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          {active === "sip" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="sip-monthly" label="Monthly investment" value={sipMonthly} onChange={(n) => { setSipMonthly(n); validate(); }} suffix="₹" hint="Amount invested each month." />
              <Field id="sip-years" label="Duration" value={sipYears} onChange={(n) => { setSipYears(n); validate(); }} suffix="yrs" />
              <Field id="sip-rate" label="Expected annual return" value={sipRate} onChange={(n) => { setSipRate(n); validate(); }} suffix="%" step={0.1} hint="Illustrative assumption, not a guarantee." />
            </div>
          )}
          {active === "lumpsum" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="lum-amount" label="Investment amount" value={lumAmount} onChange={(n) => { setLumAmount(n); validate(); }} suffix="₹" />
              <Field id="lum-years" label="Duration" value={lumYears} onChange={(n) => { setLumYears(n); validate(); }} suffix="yrs" />
              <Field id="lum-rate" label="Expected annual return" value={lumRate} onChange={(n) => { setLumRate(n); validate(); }} suffix="%" step={0.1} />
            </div>
          )}
          {active === "cagr" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cagr-start" label="Starting value" value={cagrStart} onChange={(n) => { setCagrStart(n); validate(); }} suffix="₹" />
              <Field id="cagr-end" label="Ending value" value={cagrEnd} onChange={(n) => { setCagrEnd(n); validate(); }} suffix="₹" />
              <Field id="cagr-years" label="Duration" value={cagrYears} onChange={(n) => { setCagrYears(n); validate(); }} suffix="yrs" />
            </div>
          )}
          {active === "emi" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="emi-principal" label="Loan amount" value={emiPrincipal} onChange={(n) => { setEmiPrincipal(n); validate(); }} suffix="₹" />
              <Field id="emi-rate" label="Annual interest rate" value={emiRate} onChange={(n) => { setEmiRate(n); validate(); }} suffix="%" step={0.1} />
              <Field id="emi-years" label="Tenure" value={emiYears} onChange={(n) => { setEmiYears(n); validate(); }} suffix="yrs" />
            </div>
          )}
          {active === "swp" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="swp-corpus" label="Starting corpus" value={swpCorpus} onChange={(n) => { setSwpCorpus(n); validate(); }} suffix="₹" />
              <Field id="swp-monthly" label="Monthly withdrawal" value={swpMonthly} onChange={(n) => { setSwpMonthly(n); validate(); }} suffix="₹" />
              <Field id="swp-rate" label="Expected annual return" value={swpRate} onChange={(n) => { setSwpRate(n); validate(); }} suffix="%" step={0.1} />
              <Field id="swp-years" label="Duration" value={swpYears} onChange={(n) => { setSwpYears(n); validate(); }} suffix="yrs" />
            </div>
          )}
          {error && (
            <div className="mt-6 flex items-start gap-2 border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-sm text-rose-600 dark:text-rose-400" role="alert">
              <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
            </div>
          )}
          <div className="mt-8 border-t border-[var(--border)] pt-6">
            <div className="flex items-start gap-2 text-[12px] leading-6 text-[var(--muted)]">
              <Info size={15} className="mt-0.5 shrink-0" />
              <p>Outputs are illustrative estimates based on the assumptions you enter. They assume constant rates and regular contributions/withdrawals. Actual results will vary. This is not financial advice or a guarantee of returns.</p>
            </div>
          </div>
        </div>

        <div>
          {active === "sip" && (
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultCard label="Invested" value={formatINR(sipMonthly * sipYears * 12)} />
              <ResultCard label="Wealth gained" value={formatINR(Math.max(0, sipResult - sipMonthly * sipYears * 12))} />
              <ResultCard label="Future value" value={formatINR(sipResult)} sub="Illustrative" />
            </div>
          )}
          {active === "lumpsum" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <ResultCard label="Invested" value={formatINR(lumAmount)} />
              <ResultCard label="Future value" value={formatINR(lumResult)} sub="Illustrative" />
            </div>
          )}
          {active === "cagr" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <ResultCard label="Absolute gain" value={formatINR(cagrEnd - cagrStart)} />
              <ResultCard label="CAGR" value={`${cagrResult.toFixed(2)}%`} sub="Annualised growth rate" />
            </div>
          )}
          {active === "emi" && (
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultCard label="Monthly EMI" value={formatINR(emiResult)} />
              <ResultCard label="Total payable" value={formatINR(emiResult * emiYears * 12)} />
              <ResultCard label="Total interest" value={formatINR(emiResult * emiYears * 12 - emiPrincipal)} />
            </div>
          )}
          {active === "swp" && (
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultCard label="Total withdrawn" value={formatINR(Math.min(swpMonthly * swpYears * 12, swpCorpus))} />
              <ResultCard label="Corpus at end" value={formatINR(swpRemaining)} sub="Illustrative" />
              <ResultCard label="Status" value={swpRemaining <= 0 ? "Depleted early" : "Sustained"} />
            </div>
          )}

          {showChart && (
            <div className="mt-6 border border-[var(--border)] bg-[var(--card)] p-5">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                {active === "sip" ? "Growth over time (invested vs value)" : active === "lumpsum" ? "Growth over time" : "Corpus over time"}
              </p>
              <div className="mt-5 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="limeFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D8F36A" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#D8F36A" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-[var(--border)]" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: "currentColor" }} className="text-[var(--muted)]" />
                    <YAxis tick={{ fontSize: 11, fill: "currentColor" }} className="text-[var(--muted)]" tickFormatter={(v) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`} />
                    <Tooltip formatter={(value) => formatINR(Number(value ?? 0))} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 0, fontSize: 12 }} />
                    {active === "sip" && <Area type="monotone" dataKey="invested" stroke="#94a3b8" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" name="Invested" />}
                    <Area type="monotone" dataKey="value" stroke="#111827" fill="url(#limeFill)" strokeWidth={2} name={active === "swp" ? "Corpus" : "Value"} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {(active === "cagr" || active === "emi") && (
            <div className="mt-6 border border-[var(--border)] bg-[var(--card)] p-6">
              <div className="flex items-center gap-2"><CalcIcon size={16} /><p className="font-display text-sm font-semibold">How this is calculated</p></div>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {active === "cagr"
                  ? `CAGR = (Ending Value / Starting Value)^(1 / Years) − 1. Here: (${cagrEnd} / ${cagrStart})^(1/${cagrYears}) − 1 = ${cagrResult.toFixed(2)}%.`
                  : `EMI = P × r × (1+r)^n / ((1+r)^n − 1), where r is the monthly interest rate and n is the number of months. This is a standard reducing-balance formula.`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
