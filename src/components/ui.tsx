import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "lime";
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 font-display text-[14px] font-semibold transition focus-ring";
  const styles = {
    primary:
      "bg-ink text-offwhite hover:bg-lime hover:text-ink dark:bg-lime dark:text-ink dark:hover:bg-offwhite",
    secondary:
      "border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]",
    ghost:
      "px-0 py-2 text-[var(--foreground)] hover:text-[var(--muted)] underline-offset-4 hover:underline",
    lime: "bg-lime text-ink hover:bg-ink hover:text-offwhite",
  };
  const cls = cn(base, styles[variant], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children} <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {variant === "ghost" ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", align === "center" && "md:flex-col md:items-center md:text-center")}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className={cn("eyebrow", align === "center" && "justify-center before:hidden")}>
          {align === "center" && <span className="inline-block h-px w-7 bg-lime mr-1 align-middle" aria-hidden="true" />}
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl lg:text-5xl text-balance">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Tag({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "lime" | "muted" }) {
  const styles = {
    default: "border-[var(--border)] text-[var(--muted)]",
    lime: "border-lime/60 bg-lime/10 text-[var(--foreground)]",
    muted: "border-transparent bg-[var(--foreground)]/5 text-[var(--muted)]",
  };
  return (
    <span className={cn("inline-flex items-center border px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em]", styles[tone])}>
      {children}
    </span>
  );
}

export function DisclaimerBanner({ compact }: { compact?: boolean }) {
  return (
    <div className={cn("border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-[12px] leading-6 text-[var(--muted)]", compact ? "text-[11px] py-2" : "")}>
      <span className="font-semibold text-amber-700 dark:text-amber-400">Important: </span>
      For educational and informational purposes only. Not investment advice, not a recommendation, not an offer/solicitation.
      Investments in securities market are subject to market risks.{" "}
      <Link href="/legal/disclosures" className="underline underline-offset-2 hover:text-[var(--foreground)]">Read disclosures</Link>.
    </div>
  );
}
