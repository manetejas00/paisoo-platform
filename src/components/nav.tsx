"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { Logo } from "./logo";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/pricing", label: "Pricing" },
  { href: "/calculators", label: "Tools" },
  { href: "/academy", label: "Academy" },
  { href: "/news", label: "Pulse" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <div className="container-shell flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((l) => {
              const active = pathname === l.href || pathname.startsWith(l.href + "/");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative font-display text-[14px] font-medium tracking-[-0.01em] text-[var(--muted)] transition hover:text-[var(--foreground)] focus-ring",
                    active && "text-[var(--foreground)]"
                  )}
                >
                  {l.label}
                  {active && (
                    <span className="absolute -bottom-[27px] left-0 h-[2px] w-full bg-lime" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggle}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] text-[var(--foreground)] transition hover:border-[var(--foreground)] focus-ring"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            href="/login"
            className="px-3 py-2 font-display text-[14px] font-medium text-[var(--foreground)] transition hover:text-[var(--muted)] focus-ring"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 font-display text-[14px] font-semibold text-offwhite transition hover:bg-lime hover:text-ink focus-ring dark:bg-lime dark:text-ink dark:hover:bg-offwhite"
          >
            Get started <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] text-[var(--foreground)] focus-ring"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] text-[var(--foreground)] focus-ring"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-[var(--border)] bg-[var(--background)] md:hidden">
          <nav className="container-shell flex flex-col py-4" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--border)] py-3 font-display text-base text-[var(--foreground)]"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-4 flex gap-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex-1 border border-[var(--border)] px-4 py-3 text-center font-display text-sm font-semibold"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="flex-1 bg-lime px-4 py-3 text-center font-display text-sm font-semibold text-ink"
              >
                Get started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
