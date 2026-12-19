import Link from "next/link";
import { Logo } from "./logo";
import { site } from "@/data/site";
import { ArrowUpRight } from "lucide-react";

const cols = [
  {
    title: "Products",
    links: [
      { label: "Paisoo Trade", href: "/products/trade" },
      { label: "Paisoo Invest", href: "/products/invest" },
      { label: "Paisoo Options", href: "/products/options" },
      { label: "Paisoo Academy", href: "/products/academy" },
      { label: "Paisoo Pulse", href: "/products/pulse" },
      { label: "Paisoo Tools", href: "/products/tools" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Research", href: "/research" },
      { label: "Pricing", href: "/pricing" },
      { label: "Market Pulse", href: "/news" },
      { label: "Calculators", href: "/calculators" },
      { label: "About Paisoo", href: "/about" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Watchlist", href: "/dashboard/watchlist" },
      { label: "Portfolio", href: "/dashboard/portfolio" },
      { label: "Settings", href: "/account" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Disclosures & risk", href: "/legal/disclosures" },
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms & conditions", href: "/legal/terms" },
      { label: "Refund policy", href: "/legal/refund" },
      { label: "Investor grievance", href: "/legal/grievance" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-ink text-offwhite">
      <div className="container-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-offwhite/70">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-offwhite/55">
              Modern financial research and education for India. Built for people who want clarity before
              they commit capital.
            </p>
            <div className="mt-8 flex items-center gap-4">
              {[
                { label: "X", href: site.socials.x },
                { label: "Instagram", href: site.socials.instagram },
                { label: "LinkedIn", href: site.socials.linkedin },
                { label: "YouTube", href: site.socials.youtube },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-display text-xs uppercase tracking-[0.14em] text-offwhite/60 transition hover:text-lime focus-ring"
                >
                  {s.label} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-offwhite/45">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-offwhite/72 transition hover:text-lime focus-ring"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-3 text-[12px] leading-6 text-offwhite/45">
              <p>
                <span className="text-offwhite/70">Powered by {site.parent}.</span> Paisoo is a
                financial research and education platform. Content on this website is for informational and
                educational purposes only and does not constitute investment advice, a recommendation, or an
                offer to buy or sell any securities or financial products.
              </p>
              <p>
                Investments in securities market are subject to market risks. Read all related documents
                carefully before investing. Past performance is not indicative of future results. Regulated
                research recommendations and paid advisory functionality are kept disabled until applicable
                registration and compliance approvals are verified.
              </p>
              <p>
                SEBI registration details: <span className="text-offwhite/70">Not displayed — no registration number is claimed on this platform.</span> Users should independently verify regulatory status before acting on any regulated service.
              </p>
            </div>
            <div className="text-[12px] leading-6 text-offwhite/45 lg:text-right">
              <p>{site.address}</p>
              <p className="mt-2">
                <a href={`mailto:${site.supportEmail}`} className="hover:text-lime">{site.supportEmail}</a>
              </p>
              <p>
                <a href={`mailto:${site.grievanceEmail}`} className="hover:text-lime">Grievance: {site.grievanceEmail}</a>
              </p>
              <p className="mt-4 text-offwhite/35">© {new Date().getFullYear()} Paisoo / AVC Dhanam. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
