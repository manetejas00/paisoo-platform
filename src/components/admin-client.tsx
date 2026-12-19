"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth-context";
import { getUsers, type User, getNotifications, setNotifications } from "@/lib/store";
import { researchReports } from "@/data/demo";
import { plans } from "@/data/site";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, FileText, CreditCard, Wallet, Globe, BarChart3,
  BookOpen, Bell, ShieldCheck, LifeBuoy, ArrowUpRight, Check, X, AlertCircle,
} from "lucide-react";

type Module = "overview" | "users" | "research" | "subscriptions" | "payments" | "content" | "analytics" | "courses" | "notifications" | "compliance" | "support";

const modules: { id: Module; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: Users },
  { id: "research", label: "Research", icon: FileText },
  { id: "subscriptions", label: "Subscriptions", icon: CreditCard },
  { id: "payments", label: "Payments", icon: Wallet },
  { id: "content", label: "Website content", icon: Globe },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "compliance", label: "Compliance", icon: ShieldCheck },
  { id: "support", label: "Support tickets", icon: LifeBuoy },
];

type SupportTicket = { id: string; subject: string; email: string; status: "Open" | "In progress" | "Resolved"; date: string };
const TICKETS_KEY = "paisoo_admin_tickets";
const seedTickets: SupportTicket[] = [
  { id: "TKT-1001", subject: "Question about demo subscription", email: "user1@example.com", status: "Open", date: "2026-04-18" },
  { id: "TKT-1002", subject: "Research access not clear", email: "user2@example.com", status: "In progress", date: "2026-04-16" },
  { id: "TKT-1003", subject: "Grievance acknowledgement request", email: "user3@example.com", status: "Resolved", date: "2026-04-12" },
];

export function AdminClient() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [module, setModule] = useState<Module>("overview");
  const [users, setUsers] = useState<User[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>(seedTickets);
  const [approvals, setApprovals] = useState<Record<string, "approved" | "rejected">>({});
  const [flash, setFlash] = useState("");
  const [complimentary, setComplimentary] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!loading && !user) { router.push("/login?next=/admin"); return; }
    if (user && user.role !== "admin") { router.push("/dashboard"); return; }
    setUsers(getUsers());
    const raw = localStorage.getItem(TICKETS_KEY);
    if (raw) setTickets(JSON.parse(raw)); else localStorage.setItem(TICKETS_KEY, JSON.stringify(seedTickets));
    const c = localStorage.getItem("paisoo_admin_complimentary");
    if (c) setComplimentary(JSON.parse(c));
  }, [loading, user, router]);

  const notify = (m: string) => { setFlash(m); setTimeout(() => setFlash(""), 3000); };
  const persistTickets = (next: SupportTicket[]) => { setTickets(next); localStorage.setItem(TICKETS_KEY, JSON.stringify(next)); };
  const toggleComp = (email: string) => {
    const next = { ...complimentary, [email]: !complimentary[email] };
    setComplimentary(next); localStorage.setItem("paisoo_admin_complimentary", JSON.stringify(next));
    notify(`Complimentary access ${next[email] ? "granted (demo)" : "revoked"} for ${email}.`);
  };

  if (loading || !user) return <div className="container-shell py-24 text-center text-sm text-[var(--muted)]">Loading admin…</div>;
  if (user.role !== "admin") return <div className="container-shell py-24 text-center text-sm text-[var(--muted)]">Redirecting…</div>;

  return (
    <div className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="container-shell grid gap-0 lg:grid-cols-[230px_1fr]">
        <aside className="border-b border-[var(--border)] py-6 lg:border-b-0 lg:border-r lg:py-10 lg:pr-6">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Admin</p>
          <p className="mt-2 font-display text-lg font-semibold tracking-[-0.02em]">Control room</p>
          <p className="mt-1 text-[11px] text-[var(--muted)]">Role: admin · demo</p>
          <nav className="mt-6 flex flex-wrap gap-1 lg:mt-10 lg:flex-col" aria-label="Admin modules">
            {modules.map((m) => {
              const Icon = m.icon;
              const active = module === m.id;
              return <button key={m.id} onClick={() => setModule(m.id)} aria-current={active ? "page" : undefined} className={cn("inline-flex items-center gap-3 px-3 py-2.5 font-display text-[13px] font-medium transition focus-ring lg:w-full", active ? "bg-ink text-offwhite dark:bg-lime dark:text-ink" : "text-[var(--muted)] hover:bg-[var(--foreground)]/5 hover:text-[var(--foreground)]")}><Icon size={16} />{m.label}</button>;
            })}
          </nav>
          <Link href="/dashboard" className="mt-8 inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--foreground)] focus-ring">Back to user dashboard <ArrowUpRight size={12} /></Link>
        </aside>
        <div className="min-w-0 py-8 lg:py-10 lg:pl-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
            <div><p className="eyebrow">Administration</p><h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{modules.find((m) => m.id === module)?.label}</h1><p className="mt-2 text-sm text-[var(--muted)]">Demonstration environment. Data is stored locally and no backend operation is performed.</p></div>
            <span className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"><ShieldCheck size={13} /> Admin role</span>
          </div>
          <div aria-live="polite" className="min-h-[24px]">{flash && <p className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"><Check size={15} />{flash}</p>}</div>
          <div className="mt-6">{renderModule(module, { users, tickets, approvals, complimentary, setApprovals, persistTickets, toggleComp, notify })}</div>
        </div>
      </div>
    </div>
  );
}

type RenderCtx = {
  users: User[];
  tickets: SupportTicket[];
  approvals: Record<string, "approved" | "rejected">;
  complimentary: Record<string, boolean>;
  setApprovals: React.Dispatch<React.SetStateAction<Record<string, "approved" | "rejected">>>;
  persistTickets: (t: SupportTicket[]) => void;
  toggleComp: (email: string) => void;
  notify: (m: string) => void;
};

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return <div className="border border-[var(--border)] bg-[var(--card)] p-5"><p className="font-display text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">{label}</p><p className="mt-2 font-display text-2xl font-semibold">{value}</p>{note && <p className="mt-1 text-[11px] text-[var(--muted)]">{note}</p>}</div>;
}

function renderModule(m: Module, ctx: RenderCtx) {
  switch (m) {
    case "overview":
      return (
        <div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Users (local demo)" value={String(ctx.users.length)} />
            <Stat label="Research records" value={String(researchReports.length)} note="Static demo records" />
            <Stat label="Support tickets" value={String(ctx.tickets.filter((t) => t.status !== "Resolved").length)} note="Open + in progress" />
            <Stat label="Payment records" value={String(localStorage.getItem("paisoo_subscription") ? 1 : 0)} note="Local browser only" />
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="border border-[var(--border)] bg-[var(--card)] p-6">
              <p className="font-display text-sm font-semibold">Approval queue</p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Research changes require review before publication. In production, this is a workflow with an immutable audit trail.</p>
              <div className="mt-5 divide-y divide-[var(--border)]">
                {researchReports.filter((r) => r.status === "Under review").concat(researchReports.slice(0, 2)).map((r) => (
                  <div key={r.slug} className="flex items-start justify-between gap-4 py-4">
                    <div><p className="text-sm font-medium">{r.title}</p><p className="text-[11px] text-[var(--muted)]">{r.status} · {r.analyst}</p></div>
                    <div className="flex gap-2"><button onClick={() => { ctx.setApprovals({ ...ctx.approvals, [r.slug]: "approved" }); ctx.notify("Approved in demo — no research was published."); }} className="p-1.5 text-emerald-600 hover:bg-emerald-500/10 focus-ring" aria-label={`Approve ${r.title}`}><Check size={16} /></button><button onClick={() => { ctx.setApprovals({ ...ctx.approvals, [r.slug]: "rejected" }); ctx.notify("Rejected in demo."); }} className="p-1.5 text-rose-600 hover:bg-rose-500/10 focus-ring" aria-label={`Reject ${r.title}`}><X size={16} /></button></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-[var(--border)] bg-[var(--card)] p-6">
              <p className="font-display text-sm font-semibold">System status</p>
              <div className="mt-5 space-y-4 text-sm">
                {[
                  { l: "Authentication", v: "Demo (localStorage)" },
                  { l: "Market data feed", v: "Not connected — sample data" },
                  { l: "Razorpay", v: "Test mode when keys configured" },
                  { l: "Supabase / PostgreSQL", v: "Not connected" },
                  { l: "Regulated advisory", v: "Disabled pending compliance" },
                ].map((x) => <div key={x.l} className="flex justify-between gap-4 border-b border-[var(--border)] pb-3"><span className="text-[var(--muted)]">{x.l}</span><span className="font-medium text-right">{x.v}</span></div>)}
              </div>
            </div>
          </div>
        </div>
      );
    case "users":
      return (
        <div className="border border-[var(--border)] bg-[var(--card)]">
          {ctx.users.length === 0 ? <Empty label="No demo accounts have been created in this browser yet." /> : (
            <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th><th className="p-4">Plan</th><th className="p-4">Created</th></tr></thead><tbody className="divide-y divide-[var(--border)]">{ctx.users.map((u) => <tr key={u.id}><td className="p-4 font-medium">{u.name}</td><td className="p-4 text-[var(--muted)]">{u.email}</td><td className="p-4 capitalize">{u.role}</td><td className="p-4 capitalize">{u.plan}</td><td className="p-4 text-xs text-[var(--muted)]">{new Date(u.createdAt).toLocaleDateString("en-IN")}</td></tr>)}</tbody></table></div>
          )}
        </div>
      );
    case "research":
      return (
        <div className="space-y-4">
          {researchReports.map((r) => (
            <div key={r.slug} className="border border-[var(--border)] bg-[var(--card)] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div><p className="font-display text-sm font-semibold">{r.title}</p><p className="mt-1 text-xs text-[var(--muted)]">{r.category} · {r.analyst} · Published {new Date(r.date).toLocaleDateString("en-IN")}</p></div>
                <span className="inline-flex items-center gap-2 text-xs"><span className={cn("h-2 w-2 rounded-full", ctx.approvals[r.slug] === "rejected" ? "bg-rose-500" : ctx.approvals[r.slug] === "approved" ? "bg-emerald-500" : "bg-amber-500")} />{ctx.approvals[r.slug] || r.status}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button onClick={() => { ctx.setApprovals({ ...ctx.approvals, [r.slug]: "approved" }); ctx.notify("Approval recorded in demo. No version was published."); }} className="border border-[var(--border)] px-3 py-2 text-xs font-display font-semibold hover:border-emerald-500 focus-ring">Approve version</button>
                <button onClick={() => { ctx.setApprovals({ ...ctx.approvals, [r.slug]: "rejected" }); ctx.notify("Rejection recorded in demo."); }} className="border border-[var(--border)] px-3 py-2 text-xs font-display font-semibold hover:border-rose-500 focus-ring">Reject</button>
                <Link href={`/research/${r.slug}`} className="inline-flex items-center gap-1 border border-[var(--border)] px-3 py-2 text-xs font-display font-semibold hover:border-[var(--foreground)] focus-ring">View record <ArrowUpRight size={12} /></Link>
              </div>
            </div>
          ))}
          <p className="text-[11px] leading-5 text-[var(--muted)]">In production: approvals are role-gated, versioned, and appended to an immutable publication log. Demo buttons only change local UI state.</p>
        </div>
      );
    case "subscriptions":
      return (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => <div key={p.id} className="border border-[var(--border)] bg-[var(--card)] p-5"><p className="font-display text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">{p.name}</p><p className="mt-2 font-display text-2xl font-semibold">₹{p.priceMonthly.toLocaleString("en-IN")}<span className="text-sm font-normal text-[var(--muted)]">/mo</span></p><p className="mt-3 text-xs leading-6 text-[var(--muted)]">{p.features.length} configured benefits · yearly ₹{p.priceYearly.toLocaleString("en-IN")}</p><p className="mt-4 text-[11px] text-emerald-600 dark:text-emerald-400">Configurable in code (src/data/site.ts)</p></div>)}
        </div>
      );
    case "payments": {
      const subRaw = typeof window !== "undefined" ? localStorage.getItem("paisoo_subscription") : null;
      return (
        <div className="border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="font-display text-sm font-semibold">Payment records</p>
          {!subRaw ? <Empty label="No local payment records. Run a demo checkout from the Pricing page." /> : <pre className="mt-4 overflow-x-auto bg-[var(--background)] p-4 text-xs leading-6">{JSON.stringify(JSON.parse(subRaw), null, 2)}</pre>}
          <p className="mt-4 text-[11px] leading-5 text-[var(--muted)]">Production: reconcile Razorpay test/live payments, store invoices, handle disputes and expiry. Nothing here verifies a real payment.</p>
        </div>
      );
    }
    case "content":
      return (
        <div className="space-y-4">
          {["Homepage hero", "Product pages", "Pricing copy", "FAQ", "Legal pages", "Footer disclosures"].map((c) => (
            <div key={c} className="flex flex-wrap items-center justify-between gap-4 border border-[var(--border)] bg-[var(--card)] p-5"><div><p className="font-display text-sm font-semibold">{c}</p><p className="text-xs text-[var(--muted)]">Editable in source files under src/app and src/data.</p></div><button onClick={() => ctx.notify("Demo: content editing is not connected to a CMS.")} className="border border-[var(--border)] px-3 py-2 text-xs font-display font-semibold hover:border-[var(--foreground)] focus-ring">Edit (demo)</button></div>
          ))}
        </div>
      );
    case "analytics":
      return (
        <div>
          <div className="grid gap-3 sm:grid-cols-3"><Stat label="Page views" value="Not tracked" note="No analytics configured" /><Stat label="Signups" value={String(ctx.users.length)} note="Local demo accounts" /><Stat label="Research reads" value="Not tracked" note="Enable privacy-first analytics" /></div>
          <div className="mt-6 border border-[var(--border)] bg-[var(--card)] p-6"><p className="font-display text-sm font-semibold">Privacy note</p><p className="mt-2 text-sm leading-7 text-[var(--muted)]">No third-party tracking or analytics is configured. Connect a privacy-first analytics provider if appropriate, and update the privacy policy before production.</p></div>
        </div>
      );
    case "courses":
      return (
        <div className="border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="font-display text-sm font-semibold">Academy modules</p>
          <div className="mt-5 divide-y divide-[var(--border)]">{["Money foundations", "How the Indian market works", "Reading a business", "Risk & position sizing", "Options, defined risk"].map((c) => <div key={c} className="flex items-center justify-between py-3 text-sm"><span>{c}</span><span className="text-[11px] text-[var(--muted)]">Published (demo)</span></div>)}</div>
          <p className="mt-4 text-[11px] text-[var(--muted)]">Course content and progress are demonstration data. No certified course is offered.</p>
        </div>
      );
    case "notifications": {
      const notes = typeof window !== "undefined" ? getNotifications() : [];
      return (
        <div className="border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="font-display text-sm font-semibold">Broadcast notification (demo)</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            const f = e.currentTarget;
            const title = (f.elements.namedItem("title") as HTMLInputElement).value;
            const body = (f.elements.namedItem("body") as HTMLTextAreaElement).value;
            if (!title.trim() || !body.trim()) { ctx.notify("Title and message are required."); return; }
            const next = [{ id: "n_" + Date.now(), title, body, date: new Date().toISOString(), read: false, kind: "account" as const }, ...notes];
            setNotifications(next); ctx.notify("Demo notification saved locally. No push/email was sent."); f.reset();
          }} className="mt-5 grid gap-4">
            <div><label htmlFor="admin-notif-title" className="label-base">Title</label><input id="admin-notif-title" name="title" className="input-base" /></div>
            <div><label htmlFor="admin-notif-body" className="label-base">Message</label><textarea id="admin-notif-body" name="body" rows={3} className="input-base resize-y" /></div>
            <button className="bg-ink px-5 py-3 font-display text-sm font-semibold text-offwhite hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink">Save demo notification</button>
          </form>
          <p className="mt-4 text-[11px] leading-5 text-[var(--muted)]">Production: route through notification service with audit log, targeting, and unsubscribe handling.</p>
        </div>
      );
    }
    case "compliance":
      return (
        <div className="space-y-4">
          <div className="border border-amber-500/30 bg-amber-500/5 p-5 text-sm leading-7 text-[var(--muted)]"><span className="font-semibold text-[var(--foreground)]">Compliance gate:</span> Regulated research recommendations and paid advisory functionality are disabled. No SEBI registration number is claimed. Do not enable regulated features until registration and compliance approvals are verified.</div>
          {[
            { l: "Risk disclosures", v: "Present on research pages" },
            { l: "Version history", v: "Displayed, immutable in production" },
            { l: "Analyst identity", v: "Placeholder names labelled" },
            { l: "Registration claims", v: "None displayed" },
            { l: "Grievance path", v: "Grievance page + email" },
          ].map((x) => <div key={x.l} className="flex justify-between gap-4 border border-[var(--border)] bg-[var(--card)] p-4 text-sm"><span className="text-[var(--muted)]">{x.l}</span><span className="font-medium text-right">{x.v}</span></div>)}
        </div>
      );
    case "support":
      return (
        <div className="border border-[var(--border)] bg-[var(--card)]">
          <div className="divide-y divide-[var(--border)]">{ctx.tickets.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div><p className="font-display text-sm font-semibold">{t.subject}</p><p className="text-xs text-[var(--muted)]">{t.id} · {t.email} · {t.date}</p></div>
              <div className="flex items-center gap-2"><span className="text-xs text-[var(--muted)]">{t.status}</span><select aria-label={`Status for ${t.id}`} value={t.status} onChange={(e) => { const next = ctx.tickets.map((x) => x.id === t.id ? { ...x, status: e.target.value as SupportTicket["status"] } : x); ctx.persistTickets(next); ctx.notify("Ticket status updated (demo)."); }} className="border border-[var(--border)] bg-transparent px-2 py-1.5 text-xs focus-ring"><option>Open</option><option>In progress</option><option>Resolved</option></select></div>
            </div>
          ))}</div>
          <p className="border-t border-[var(--border)] p-4 text-[11px] text-[var(--muted)]">Tickets are local demo records. No support ticket is submitted to Paisoo or AVC Dhanam staff.</p>
        </div>
      );
  }
}

function Empty({ label }: { label: string }) {
  return <div className="p-12 text-center text-sm text-[var(--muted)]"><AlertCircle size={22} className="mx-auto" /><p className="mt-3">{label}</p></div>;
}
