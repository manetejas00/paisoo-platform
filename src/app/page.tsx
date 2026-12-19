import Link from "next/link";
import { MarketTicker } from "@/components/ticker";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { ButtonLink, SectionHeading, Tag, DisclaimerBanner } from "@/components/ui";
import { products, plans, site } from "@/data/site";
import { researchReports } from "@/data/demo";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  FileText,
  LineChart,
  BookOpen,
  Bell,
  Lock,
  Layers,
  Calculator,
  ChevronDown,
  Check,
} from "lucide-react";
import { MarketOverviewChart } from "@/components/market-overview-chart";
import { NewsletterForm } from "@/components/newsletter-form";

const productIcons: Record<string, React.ReactNode> = {
  trade: <LineChart size={22} />,
  invest: <Layers size={22} />,
  options: <ShieldCheck size={22} />,
  academy: <BookOpen size={22} />,
  pulse: <Bell size={22} />,
  tools: <Calculator size={22} />,
};

export default function Home() {
  return (
    <>
      <MarketTicker />
      <Hero />
      <TrustBar />
      <ProductEcosystem />
      <MarketOverview />
      <LatestResearch />
      <Transparency />
      <CalculatorsPreview />
      <PricingPreview />
      <About />
      <Faq />
      <Newsletter />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-architect">
      <div className="absolute right-[-10%] top-[-10%] h-[520px] w-[520px] rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
      <div className="container-shell grid min-h-[78vh] items-end gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div className="relative z-10">
          <Reveal>
            <p className="eyebrow">
              <span className="text-[var(--foreground)]">PAISOO</span>
              <span className="mx-2 text-[var(--muted)]">/</span>
              Powered by {site.parent}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[var(--foreground)]">
              Money moves.
              <span className="block text-[var(--muted)]">Move smarter.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-xl text-[17px] leading-8 text-[var(--muted)]">
              Paisoo is the financial research and education platform for a new generation of Indian
              investors. Clear research. Honest tools. No noise.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/signup" variant="primary">
                Start for free
              </ButtonLink>
              <ButtonLink href="/research" variant="secondary">
                Explore research
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--muted)]">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Built for Gen Z & millennials
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Research-first, not hype-first
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> India-focused
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div className="relative border border-[var(--border)] bg-[var(--card)] p-6 shadow-soft sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                  Today at Paisoo
                </p>
                <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  Clarity, before capital.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 bg-lime/15 px-3 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Live platform
              </span>
            </div>
            <div className="mt-6 space-y-0 divide-y divide-[var(--border)]">
              {[
                { label: "Research published", value: "Structured & versioned", icon: <FileText size={16} /> },
                { label: "Tools available", value: "SIP, CAGR, EMI, SWP & more", icon: <Calculator size={16} /> },
                { label: "Learning tracks", value: "Beginner to advanced", icon: <BookOpen size={16} /> },
                { label: "Data shown", value: "Demo-labelled where sample", icon: <ShieldCheck size={16} /> },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3 text-[var(--muted)]">
                    <span className="text-[var(--foreground)]">{row.icon}</span>
                    <span className="text-sm">{row.label}</span>
                  </div>
                  <span className="font-display text-sm font-medium text-[var(--foreground)] text-right">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <p className="text-[12px] leading-6 text-[var(--muted)]">
                <span className="font-semibold text-[var(--foreground)]">No fake promises.</span> Paisoo shows
                real workflows, transparent methodology, and clearly labelled demonstration data.
              </p>
            </div>
            <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-lime/40" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="container-shell flex flex-wrap items-center justify-between gap-4 py-4 text-[11px] font-display uppercase tracking-[0.16em] text-[var(--muted)]">
          <span>Research</span>
          <span className="hidden h-px w-8 bg-[var(--border)] sm:block" aria-hidden="true" />
          <span>Education</span>
          <span className="hidden h-px w-8 bg-[var(--border)] sm:block" aria-hidden="true" />
          <span>Tools</span>
          <span className="hidden h-px w-8 bg-[var(--border)] sm:block" aria-hidden="true" />
          <span>Market context</span>
          <span className="hidden h-px w-8 bg-[var(--border)] sm:block" aria-hidden="true" />
          <span className="text-[var(--foreground)]">Built in India</span>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const points = [
    { k: "Structured research", v: "Every report shows method, date, analyst, and risk." },
    { k: "Transparent by design", v: "Demo data is labelled. No invented performance." },
    { k: "Education first", v: "Learn the 'why' before the 'what'." },
    { k: "Built for India", v: "INR-native tools, Indian market context." },
  ];
  return (
    <section className="border-b border-[var(--border)]">
      <div className="container-shell grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((p, i) => (
          <div key={p.k} className={`py-8 ${i < points.length - 1 ? "lg:border-r lg:border-[var(--border)] lg:pr-8" : ""} ${i % 2 === 0 ? "sm:pr-8" : "sm:pl-0 lg:pl-8"}`}>
            <p className="font-display text-[15px] font-semibold text-[var(--foreground)]">{p.k}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{p.v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductEcosystem() {
  return (
    <section className="section-pad border-b border-[var(--border)]" id="products">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="The ecosystem"
            title="Six products. One clear money system."
            description="Each tool does a specific job — from research to risk to learning. Use one, or use them together."
            action={<ButtonLink href="/products" variant="ghost">View all products</ButtonLink>}
          />
        </Reveal>
        <Stagger className="mt-14 grid gap-px bg-[var(--border)] border border-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <StaggerItem key={p.slug}>
              <Link
                href={`/products/${p.slug}`}
                className="group flex h-full flex-col bg-[var(--background)] p-7 transition hover:bg-[var(--card)] focus-ring"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--foreground)]"
                    style={{ boxShadow: `inset 0 -2px 0 ${p.color}` }}
                  >
                    {productIcons[p.slug]}
                  </div>
                  <ArrowUpRight size={18} className="text-[var(--muted)] transition group-hover:text-[var(--foreground)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-8 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                  {p.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                  {p.name.replace("Paisoo ", "")}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{p.short}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-medium text-[var(--foreground)]">
                  Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function MarketOverview() {
  return (
    <section className="section-pad border-b border-[var(--border)] bg-[var(--card)]">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <Reveal>
          <SectionHeading
            eyebrow="Market overview"
            title="See the market. Not the noise."
            description="A calm view of indices and context. When live data credentials are configured, this module connects to licensed market feeds. Until then, charts show clearly labelled demonstration data."
          />
          <div className="mt-8 space-y-4">
            {[
              { t: "Context over chaos", d: "We show structure and breadth — not flashing buy/sell buttons." },
              { t: "Demo until verified", d: "Sample values are labelled. No invented live prices." },
              { t: "Built to plug in", d: "TradingView Lightweight Charts, ready for licensed data feeds." },
            ].map((item) => (
              <div key={item.t} className="flex gap-4 border-t border-[var(--border)] pt-4">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--foreground)]">{item.t}</p>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/dashboard" variant="ghost">Open dashboard</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="border border-[var(--border)] bg-[var(--background)] p-5 sm:p-7">
          <MarketOverviewChart />
        </Reveal>
      </div>
    </section>
  );
}

function LatestResearch() {
  return (
    <section className="section-pad border-b border-[var(--border)]">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Latest research"
            title="Ideas with receipts."
            description="Every Paisoo report shows its date, analyst, methodology, risks, and version history. So you know what's behind the view."
            action={<ButtonLink href="/research" variant="ghost">All research</ButtonLink>}
          />
        </Reveal>
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-2">
          {researchReports.slice(0, 4).map((r) => (
            <StaggerItem key={r.slug}>
              <Link
                href={`/research/${r.slug}`}
                className="group flex h-full flex-col border border-[var(--border)] bg-[var(--background)] p-6 transition hover:border-[var(--foreground)]/30 hover:shadow-soft focus-ring"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tone="lime">{r.category}</Tag>
                  <Tag>{r.status}</Tag>
                  <span className="ml-auto font-display text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {r.access === "free" ? "Free" : `${r.access} plan`}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)] group-hover:text-[var(--foreground)]">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{r.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border)] pt-4 text-[12px] text-[var(--muted)]">
                  <span>{r.analyst.split("(")[0].trim()}</span>
                  <span className="text-[var(--border)]">|</span>
                  <span>{new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
                  <span className="text-[var(--border)]">|</span>
                  <span>{r.readTime}</span>
                  <span className="ml-auto inline-flex items-center gap-1 font-display font-medium text-[var(--foreground)]">
                    Read <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Transparency() {
  const items = [
    {
      icon: <FileText size={20} />,
      title: "Methodology, not mystery",
      body: "Every research note includes how it was built — the inputs, the framework, and what would invalidate the view.",
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Risk shown up front",
      body: "Disclosures and risk warnings are part of the product, not hidden in a footer. We say what we don't know.",
    },
    {
      icon: <Layers size={20} />,
      title: "Version history",
      body: "When a view changes, we record it. Research pages show publication dates, updates, and status changes.",
    },
    {
      icon: <Lock size={20} />,
      title: "Compliance-aware",
      body: "Regulated recommendations and paid advisory stay disabled until applicable registration and compliance approvals are verified.",
    },
  ];
  return (
    <section className="section-pad border-b border-[var(--border)] bg-ink text-offwhite">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow text-offwhite/60 before:bg-lime">Research transparency</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl text-balance">
              Trust is a feature.
              <span className="block text-lime">We build it in.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-offwhite/65">
              The problem with most financial content: loud claims, no receipts. Paisoo is built the other
              way — clear inputs, visible risks, and an honest record of what changed.
            </p>
            <div className="mt-10 border border-white/10 bg-white/5 p-5">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-lime">The Paisoo standard</p>
              <ul className="mt-4 space-y-3 text-sm text-offwhite/75">
                {["No invented performance or testimonials", "No hidden SEBI registration claims", "Demo data always labelled", "Risk & disclosure on every research page"].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-lime" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Stagger className="grid gap-px bg-white/10 sm:grid-cols-2">
            {items.map((it) => (
              <StaggerItem key={it.title}>
                <div className="h-full bg-[#151c2b] p-7">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/15 text-lime">
                    {it.icon}
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-offwhite">{it.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-offwhite/60">{it.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function CalculatorsPreview() {
  const calcs = [
    { name: "SIP Calculator", desc: "See how regular investing compounds over time.", href: "/calculators#sip" },
    { name: "Lumpsum Calculator", desc: "Project the future value of a one-time investment.", href: "/calculators#lumpsum" },
    { name: "CAGR Calculator", desc: "Measure the real annual growth rate of any investment.", href: "/calculators#cagr" },
    { name: "EMI Calculator", desc: "Plan loan repayments before you sign.", href: "/calculators#emi" },
  ];
  return (
    <section className="section-pad border-b border-[var(--border)]">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Financial calculators"
            title="Do the math before the money moves."
            description="Simple, honest calculators that turn guesswork into a plan. No sign-up needed for the basics."
            action={<ButtonLink href="/calculators" variant="ghost">All calculators</ButtonLink>}
          />
        </Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {calcs.map((c) => (
            <StaggerItem key={c.name}>
              <Link href={c.href} className="group block border border-[var(--border)] p-6 transition hover:border-[var(--foreground)]/30 focus-ring">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Calculator</span>
                  <ArrowUpRight size={16} className="text-[var(--muted)] transition group-hover:text-lime" />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">{c.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{c.desc}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-[12px] text-[var(--muted)]">Calculator outputs are illustrative estimates only. They do not represent actual returns or guarantees.</p>
      </div>
    </section>
  );
}

function PricingPreview() {
  return (
    <section className="section-pad border-b border-[var(--border)] bg-[var(--card)]" id="pricing">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Start free. Go deeper when you're ready."
            description="Simple plans for learners, investors, and serious market participants. No confusing tiers, no hidden math."
            action={<ButtonLink href="/pricing" variant="ghost">Full pricing</ButtonLink>}
          />
        </Reveal>
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-4">
          {plans.map((p) => (
            <StaggerItem key={p.id}>
              <div className={`relative flex h-full flex-col border p-6 ${p.featured ? "border-lime bg-ink text-offwhite shadow-glow" : "border-[var(--border)] bg-[var(--background)]"}`}>
                {p.featured && (
                  <span className="absolute -top-3 left-6 bg-lime px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                    Most popular
                  </span>
                )}
                <p className={`font-display text-[11px] font-semibold uppercase tracking-[0.18em] ${p.featured ? "text-offwhite/60" : "text-[var(--muted)]"}`}>{p.name}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className={`font-display text-4xl font-semibold tracking-[-0.03em] ${p.featured ? "text-offwhite" : "text-[var(--foreground)]"}`}>
                    {p.priceMonthly === 0 ? "₹0" : `₹${p.priceMonthly.toLocaleString("en-IN")}`}
                  </span>
                  <span className={`text-sm ${p.featured ? "text-offwhite/55" : "text-[var(--muted)]"}`}>/month</span>
                </div>
                <p className={`mt-4 text-sm leading-7 ${p.featured ? "text-offwhite/70" : "text-[var(--muted)]"}`}>{p.description}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check size={15} className={`mt-0.5 shrink-0 ${p.featured ? "text-lime" : "text-[var(--foreground)]"}`} />
                      <span className={p.featured ? "text-offwhite/80" : "text-[var(--muted)]"}>{f}</span>
                    </li>
                  ))}
                  {p.features.length > 5 && (
                    <li className={`text-xs ${p.featured ? "text-offwhite/50" : "text-[var(--muted)]"}`}>+ {p.features.length - 5} more</li>
                  )}
                </ul>
                <Link
                  href={`/signup?plan=${p.id}`}
                  className={`mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-sm font-semibold transition focus-ring ${
                    p.featured
                      ? "bg-lime text-ink hover:bg-offwhite"
                      : "border border-[var(--border)] text-[var(--foreground)] hover:bg-ink hover:text-offwhite dark:hover:bg-lime dark:hover:text-ink"
                  }`}
                >
                  {p.cta} <ArrowUpRight size={15} />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-[12px] leading-6 text-[var(--muted)]">
          Prices shown in INR. GST may apply as applicable. Subscriptions are for research/education access — not for advisory services. Eligible AVC Dhanam clients may receive complimentary access subject to admin verification.
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section-pad border-b border-[var(--border)]">
      <div className="container-shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <p className="eyebrow">About Paisoo</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl text-balance">
            Built by AVC Dhanam.
            <span className="block text-[var(--muted)]">Made for how you actually think about money.</span>
          </h2>
          <p className="mt-6 text-base leading-8 text-[var(--muted)]">
            Paisoo is the research and education arm of <span className="text-[var(--foreground)] font-medium">AVC Dhanam</span> — created to give Indian investors and traders something the internet rarely does: clarity without the noise.
          </p>
          <p className="mt-4 text-base leading-8 text-[var(--muted)]">
            We believe good financial decisions come from good frameworks, not hot tips. So we build structured research, honest tools, and learning that respects your intelligence — whether you&apos;re placing your first SIP or managing an active portfolio.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/about" variant="secondary">More about us</ButtonLink>
            <ButtonLink href="/products" variant="ghost">Explore the ecosystem</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)]">
            {[
              { value: "6", label: "Products in the ecosystem" },
              { value: "4", label: "Subscription tiers" },
              { value: "100%", label: "Demo data clearly labelled" },
              { value: "0", label: "Fake claims or testimonials" },
            ].map((s) => (
              <div key={s.label} className="bg-[var(--background)] p-7">
                <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">{s.value}</p>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-5 text-[var(--muted)]">
            The figures above describe the platform structure, not financial performance or customer counts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const faqs = [
    {
      q: "Is Paisoo a stock tip or advisory service?",
      a: "No. Paisoo is a financial research and education platform. We provide structured research frameworks, learning content, and tools. We do not provide personalised investment advice, stock tips, or buy/sell/hold recommendations. Any regulated advisory functionality remains disabled until applicable registration and compliance approvals are verified.",
    },
    {
      q: "Is the market data on Paisoo real?",
      a: "Where live licensed market data credentials are configured, Paisoo can display market data from licensed providers. Until then, any market prices or charts shown are clearly labelled as demonstration/sample data and must not be used for investment decisions.",
    },
    {
      q: "Who is Paisoo built for?",
      a: "Gen Z, millennials, new investors, and active traders in India who want clarity over noise. Whether you're learning the basics or managing a portfolio, Paisoo gives you structured research and honest tools.",
    },
    {
      q: "What does 'Powered by AVC Dhanam' mean?",
      a: "Paisoo is built and operated under AVC Dhanam. AVC Dhanam brings the research discipline and financial domain foundation; Paisoo brings the modern product experience.",
    },
    {
      q: "Can I use Paisoo for free?",
      a: "Yes. The Free plan gives you access to market overviews, public research summaries, basic calculators, and starter Academy lessons. Paid plans unlock the full research archive, advanced tools, and more.",
    },
    {
      q: "How does Paisoo handle risk and compliance?",
      a: "Every research page includes methodology, risk disclosures, and version history. We do not claim SEBI registration numbers we don't hold, and we keep regulated features disabled until compliance approvals are verified. See our Disclosures page for full details.",
    },
  ];
  return (
    <section className="section-pad border-b border-[var(--border)] bg-[var(--card)]">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl text-balance">
            Questions, answered plainly.
          </h2>
          <p className="mt-5 text-base leading-7 text-[var(--muted)]">
            No fine-print energy. If you have a question we haven&apos;t covered, reach out.
          </p>
          <div className="mt-8">
            <ButtonLink href="/support" variant="secondary">Contact support</ButtonLink>
          </div>
        </Reveal>
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-[16px] font-medium leading-7 text-[var(--foreground)] focus-ring">
                <span>{f.q}</span>
                <ChevronDown size={18} className="mt-1 shrink-0 text-[var(--muted)] transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 max-w-2xl pr-8 text-sm leading-7 text-[var(--muted)]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="section-pad" id="newsletter">
      <div className="container-shell">
        <div className="grid gap-10 border border-[var(--border)] bg-ink p-8 text-offwhite lg:grid-cols-[1fr_1fr] lg:items-end lg:p-12">
          <div>
            <p className="eyebrow text-offwhite/60 before:bg-lime">Paisoo Pulse</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl">
              Get the signal.
              <span className="block text-lime">Skip the noise.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-offwhite/65">
              One thoughtful note on markets, money, and research — written for people who&apos;d rather understand than guess. No spam. Unsubscribe anytime.
            </p>
          </div>
          <NewsletterForm />
        </div>
        <div className="mt-6">
          <DisclaimerBanner />
        </div>
      </div>
    </section>
  );
}
