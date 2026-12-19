import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-end gap-2 focus-ring", className)}
      aria-label="Paisoo home"
    >
      <span
        className={cn(
          "font-display text-[28px] font-bold leading-none tracking-[-0.04em]",
          tone === "light" ? "text-offwhite" : "text-[var(--foreground)]"
        )}
      >
        PAISOO
      </span>
      <span className="mb-1 inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
        <span
          className={cn(
            "font-display text-[10px] font-semibold uppercase tracking-[0.2em]",
            tone === "light" ? "text-offwhite/70" : "text-[var(--muted)]"
          )}
        >
          by AVC Dhanam
        </span>
      </span>
    </Link>
  );
}
