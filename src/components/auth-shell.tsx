import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="min-h-[80vh] bg-architect">
      <div className="container-shell grid gap-12 py-14 lg:grid-cols-[1fr_480px] lg:py-20">
        <div className="hidden lg:block">
          <Link href="/" className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--foreground)] focus-ring">
            <ArrowLeft size={14} /> Back to Paisoo
          </Link>
          <p className="eyebrow mt-16">Your account</p>
          <h1 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
            Your money, with a little more direction.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-[var(--muted)]">
            Sign in to track watchlists, manage your portfolio, get research alerts, and pick up where you left off in Academy.
          </p>
          <div className="mt-14 grid max-w-lg gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
            {[
              { t: "Research access", d: "Plan-based access with visible methodology." },
              { t: "Watchlists", d: "Track ideas, not noise." },
              { t: "Portfolio view", d: "Holdings and notes in one place." },
              { t: "Learning progress", d: "Pick up your modules anytime." },
            ].map((x) => (
              <div key={x.t} className="bg-[var(--background)] p-6">
                <p className="font-display text-sm font-semibold text-[var(--foreground)]">{x.t}</p>
                <p className="mt-2 text-xs leading-6 text-[var(--muted)]">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex items-start gap-2 text-[11px] leading-5 text-[var(--muted)]"><ShieldCheck size={14} className="mt-0.5 shrink-0" /> This is a demonstration environment. No real financial account, broker, or advisory service is connected.</p>
        </div>
        <div className="border border-[var(--border)] bg-[var(--card)] p-7 shadow-soft sm:p-10">
          <div className="lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--foreground)]"><ArrowLeft size={14} /> Back</Link>
          </div>
          <h2 className={`font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] ${"mt-6 lg:mt-0"}`}>{title}</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-8 border-t border-[var(--border)] pt-5 text-sm text-[var(--muted)]">{footer}</div>
        </div>
      </div>
    </div>
  );
}
