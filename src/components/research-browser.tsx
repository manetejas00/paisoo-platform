"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { researchReports } from "@/data/demo";
import { Tag } from "./ui";
import { cn } from "@/lib/utils";
import { Search, X, ArrowRight, FileText, CalendarDays, UserRound, GitBranch } from "lucide-react";

type Category = "All" | string;
type Status = "All" | "Published" | "Updated" | "Under review" | "Archived";
type Access = "All" | "free" | "invest" | "options" | "private";

export function ResearchBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [status, setStatus] = useState<Status>("All");
  const [access, setAccess] = useState<Access>("All");
  const [sort, setSort] = useState<"newest" | "oldest" | "title">("newest");

  const categories = useMemo(() => ["All", ...Array.from(new Set(researchReports.map((r) => r.category)))], []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchReports
      .filter((r) => {
        const matchQuery = !q || [r.title, r.summary, r.category, r.sector, r.analyst, ...r.tags].join(" ").toLowerCase().includes(q);
        const matchCategory = category === "All" || r.category === category;
        const matchStatus = status === "All" || r.status === status;
        const matchAccess = access === "All" || r.access === access;
        return matchQuery && matchCategory && matchStatus && matchAccess;
      })
      .sort((a, b) => {
        if (sort === "title") return a.title.localeCompare(b.title);
        const diff = new Date(b.updated).getTime() - new Date(a.updated).getTime();
        return sort === "newest" ? diff : -diff;
      });
  }, [query, category, status, access, sort]);

  const reset = () => { setQuery(""); setCategory("All"); setStatus("All"); setAccess("All"); setSort("newest"); };
  const hasFilters = query || category !== "All" || status !== "All" || access !== "All" || sort !== "newest";

  return (
    <div>
      <div className="border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <label htmlFor="research-search" className="label-base">Search</label>
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                id="research-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Title, sector, analyst, tag…"
                className="input-base pl-10"
              />
            </div>
          </div>
          <div>
            <label htmlFor="research-category" className="label-base">Category</label>
            <select id="research-category" value={category} onChange={(e) => setCategory(e.target.value)} className="input-base">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="research-status" className="label-base">Status</label>
            <select id="research-status" value={status} onChange={(e) => setStatus(e.target.value as Status)} className="input-base">
              {(["All", "Published", "Updated", "Under review", "Archived"] as Status[]).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="research-access" className="label-base">Access</label>
            <select id="research-access" value={access} onChange={(e) => setAccess(e.target.value as Access)} className="input-base">
              <option value="All">All plans</option>
              <option value="free">Free</option>
              <option value="invest">Invest</option>
              <option value="options">Options</option>
              <option value="private">Private Research</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
          <p className="text-xs text-[var(--muted)]" aria-live="polite">{results.length} report{results.length === 1 ? "" : "s"} found</p>
          <div className="flex flex-wrap items-center gap-4">
            <label htmlFor="research-sort" className="text-xs text-[var(--muted)]">Sort by</label>
            <select id="research-sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="border-b border-[var(--border)] bg-transparent py-1 text-xs font-display font-semibold focus-ring">
              <option value="newest">Newest update</option>
              <option value="oldest">Oldest update</option>
              <option value="title">Title A–Z</option>
            </select>
            {hasFilters && <button onClick={reset} className="inline-flex items-center gap-1 text-xs font-display font-semibold text-[var(--muted)] hover:text-[var(--foreground)] focus-ring"><X size={13} /> Clear filters</button>}
          </div>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-8 border border-dashed border-[var(--border)] p-12 text-center">
          <FileText size={24} className="mx-auto text-[var(--muted)]" />
          <p className="mt-4 font-display text-lg font-semibold text-[var(--foreground)]">No research matches those filters</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Try a different search term or clear the filters.</p>
          <button onClick={reset} className="mt-5 border border-[var(--border)] px-4 py-2.5 font-display text-sm font-semibold hover:border-[var(--foreground)] focus-ring">Reset filters</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {results.map((r) => (
            <Link
              key={r.slug}
              href={`/research/${r.slug}`}
              className="group flex flex-col border border-[var(--border)] bg-[var(--background)] p-6 transition hover:border-[var(--foreground)]/30 hover:shadow-soft focus-ring"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="lime">{r.category}</Tag>
                <Tag>{r.status}</Tag>
                <span className="ml-auto font-display text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">{r.access === "free" ? "Free access" : `${r.access} plan`}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)]">{r.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{r.summary}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border)] pt-5 text-[12px] text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5"><UserRound size={13} /> {r.analyst.split("(")[0].trim()}</span>
                <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} /> {new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
                <span className="inline-flex items-center gap-1.5"><GitBranch size={13} /> v1.{r.updated === r.date ? "0" : "1"}</span>
                <span className={cn("ml-auto inline-flex items-center gap-1 font-display font-medium text-[var(--foreground)]")}>Read <ArrowRight size={13} className="transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
