"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth-context";
import { DashboardShell } from "./dashboard-shell";
import { updateUser } from "@/lib/store";
import { Check, AlertCircle, Bell, ShieldCheck } from "lucide-react";

export function AccountClient() {
  const router = useRouter();
  const { user, loading, refresh, signOut } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [prefs, setPrefs] = useState({ research: true, market: false, product: true, reduceMotion: false });
  const [flash, setFlash] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !user) router.push("/login?next=/account");
    if (user) { setName(user.name); setEmail(user.email); }
    const raw = localStorage.getItem("paisoo_prefs");
    if (raw) setPrefs(JSON.parse(raw));
  }, [user, loading, router]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError("Name cannot be empty."); return; }
    updateUser({ name: name.trim() });
    localStorage.setItem("paisoo_prefs", JSON.stringify(prefs));
    refresh();
    setError(""); setFlash("Settings saved locally in this browser.");
    setTimeout(() => setFlash(""), 3500);
  };

  if (loading || !user) return <div className="container-shell py-24 text-center text-sm text-[var(--muted)]">Loading account…</div>;

  return (
    <DashboardShell title="Account settings" subtitle="Manage your demo profile, notification preferences and data controls. Nothing is sent to a server.">
      <form onSubmit={save} className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          {flash && <div className="flex items-start gap-2 border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400" role="status"><Check size={16} className="mt-0.5 shrink-0" />{flash}</div>}
          {error && <div className="flex items-start gap-2 border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-sm text-rose-600 dark:text-rose-400" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error}</div>}
          <section className="border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="font-display text-sm font-semibold">Profile</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="acc-name" className="label-base">Name</label><input id="acc-name" value={name} onChange={(e) => setName(e.target.value)} className="input-base" /></div>
              <div><label htmlFor="acc-email" className="label-base">Email</label><input id="acc-email" value={email} disabled className="input-base opacity-60" /><p className="mt-1.5 text-[11px] text-[var(--muted)]">Email changes require backend verification (not available in demo).</p></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3"><button type="submit" className="bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">Save changes</button></div>
          </section>

          <section className="border border-[var(--border)] bg-[var(--card)] p-6">
            <div className="flex items-center gap-2"><Bell size={17} /><p className="font-display text-sm font-semibold">Notification preferences</p></div>
            <div className="mt-5 divide-y divide-[var(--border)]">
              {[
                { key: "research" as const, label: "Research updates", desc: "New reports and version changes." },
                { key: "market" as const, label: "Market context notes", desc: "Summaries of sample market structure." },
                { key: "product" as const, label: "Product updates", desc: "New tools and Academy modules." },
                { key: "reduceMotion" as const, label: "Reduce motion", desc: "Preferred reduced animation (demo demo)." },
              ].map((p) => (
                <label key={p.key} className="flex cursor-pointer items-start justify-between gap-6 py-4">
                  <span><span className="block text-sm font-medium text-[var(--foreground)]">{p.label}</span><span className="mt-1 block text-xs text-[var(--muted)]">{p.desc}</span></span>
                  <input type="checkbox" checked={prefs[p.key]} onChange={(e) => setPrefs({ ...prefs, [p.key]: e.target.checked })} className="mt-1 h-4 w-4 accent-[#D8F36A]" />
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="border border-[var(--border)] p-6">
            <div className="flex items-center gap-2"><ShieldCheck size={16} /><p className="font-display text-sm font-semibold">Security</p></div>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">Demo authentication stores accounts in browser localStorage. Passwords are not hashed or sent to a server. Never use a real password.</p>
            <button type="button" onClick={() => { signOut(); router.push("/"); }} className="mt-5 w-full border border-[var(--border)] px-4 py-3 font-display text-sm font-semibold text-rose-600 hover:border-rose-500 focus-ring">Log out</button>
          </div>
          <div className="border border-[var(--border)] p-6">
            <p className="font-display text-sm font-semibold">Data controls</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">You can clear all locally stored Paisoo demo data from this browser. This cannot be undone.</p>
            <button type="button" onClick={() => {
              if (!window.confirm("Clear all Paisoo demo data from this browser? This cannot be undone.")) return;
              Object.keys(localStorage).filter((k) => k.startsWith("paisoo_")).forEach((k) => localStorage.removeItem(k));
              signOut(); router.push("/");
            }} className="mt-5 w-full border border-rose-500/40 px-4 py-3 font-display text-sm font-semibold text-rose-600 hover:bg-rose-500/5 focus-ring">Clear demo data</button>
          </div>
        </aside>
      </form>
    </DashboardShell>
  );
}
