"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth-context";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Star,
  Briefcase,
  Bell,
  CreditCard,
  BookOpen,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/watchlist", label: "Watchlist", icon: Star },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/dashboard/learning", label: "Learning", icon: BookOpen },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
];

export function DashboardShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login?next=" + encodeURIComponent(pathname));
  }, [loading, user, router, pathname]);

  if (loading || !user) {
    return (
      <div className="container-shell flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-lime" aria-hidden="true" />
          <p className="mt-4 text-sm text-[var(--muted)]">{loading ? "Loading your account…" : "Redirecting to login…"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="container-shell grid gap-0 lg:grid-cols-[230px_1fr]">
        <aside className="border-b border-[var(--border)] py-6 lg:border-b-0 lg:border-r lg:py-10 lg:pr-6">
          <div className="flex items-center justify-between lg:block">
            <div>
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Your workspace</p>
              <p className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[var(--foreground)]">{user.name.split(" ")[0]}&apos;s Paisoo</p>
              <p className="mt-1 text-[11px] capitalize text-[var(--muted)]">{user.plan} plan · demo</p>
            </div>
          </div>
          <nav className="mt-6 flex flex-wrap gap-1 lg:mt-10 lg:flex-col" aria-label="Dashboard">
            {items.map((i) => {
              const active = i.exact ? pathname === i.href : pathname.startsWith(i.href);
              const Icon = i.icon;
              return (
                <Link
                  key={i.href}
                  href={i.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-3 px-3 py-2.5 font-display text-[13px] font-medium transition focus-ring lg:w-full",
                    active ? "bg-ink text-offwhite dark:bg-lime dark:text-ink" : "text-[var(--muted)] hover:bg-[var(--foreground)]/5 hover:text-[var(--foreground)]"
                  )}
                >
                  <Icon size={16} /> {i.label}
                </Link>
              );
            })}
            <Link href="/account" className="mt-0 inline-flex items-center gap-3 px-3 py-2.5 font-display text-[13px] font-medium text-[var(--muted)] transition hover:text-[var(--foreground)] focus-ring lg:mt-4 lg:w-full">
              <Settings size={16} /> Settings
            </Link>
            <button
              onClick={() => { signOut(); router.push("/"); }}
              className="inline-flex items-center gap-3 px-3 py-2.5 font-display text-[13px] font-medium text-[var(--muted)] transition hover:text-rose-500 focus-ring lg:w-full"
            >
              <LogOut size={16} /> Log out
            </button>
          </nav>
        </aside>
        <div className="min-w-0 py-8 lg:py-10 lg:pl-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
            <div>
              <p className="eyebrow">Dashboard</p>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">{title}</h1>
              {subtitle && <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">{subtitle}</p>}
            </div>
            <span className="inline-flex items-center gap-2 border border-[var(--border)] px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <ShieldCheck size={13} /> Demo account
            </span>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
