export const site = {
  name: "PAISOO",
  legalName: "Paisoo",
  parent: "AVC Dhanam",
  tagline: "Your money, with a little more direction.",
  description:
    "Paisoo is a modern Indian financial research and education platform built for Gen Z, millennials, investors and traders. Powered by AVC Dhanam.",
  email: "hello@paisoo.in",
  supportEmail: "support@paisoo.in",
  grievanceEmail: "grievance@paisoo.in",
  phone: "+91 00000 00000 (placeholder)",
  address: "Mumbai, Maharashtra, India (office address placeholder)",
  // Placeholder only. Replace with verified official handles before production.
  socials: {
    x: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
  },
};

export type PlanId = "free" | "plus" | "pro" | "elite";

export const plans: {
  id: PlanId;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  featured?: boolean;
  cta: string;
  features: string[];
  note?: string;
}[] = [
  {
    id: "free",
    name: "Free",
    priceMonthly: 0,
    priceYearly: 0,
    description: "For getting oriented. Market context, learning basics, and a feel for the Paisoo workflow.",
    cta: "Start free",
    features: [
      "Market overview & delayed demo charts",
      "Limited public research summaries",
      "3 watchlist symbols (demo)",
      "Basic calculators",
      "Paisoo Academy starter lessons",
      "Newsletter & market notes",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    priceMonthly: 499,
    priceYearly: 4990,
    description: "For learners and early investors who want structured research and practical tools.",
    cta: "Choose Plus",
    features: [
      "Everything in Free",
      "Full research archive access",
      "Unlimited watchlists (demo)",
      "Portfolio tracker (demo)",
      "Research alerts & notifications",
      "All financial calculators",
      "Academy modules & progress tracking",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthly: 1499,
    priceYearly: 14990,
    description: "For active market participants who need deeper screens, options context, and faster workflows.",
    featured: true,
    cta: "Choose Pro",
    features: [
      "Everything in Plus",
      "Paisoo Options education & screeners",
      "Advanced screeners & filters (demo)",
      "Model portfolio templates (educational)",
      "Priority research notifications",
      "Exportable notes & reports",
      "Priority support",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    priceMonthly: 3999,
    priceYearly: 39990,
    description: "For serious investors who want the full research desk experience and guided onboarding.",
    cta: "Choose Elite",
    features: [
      "Everything in Pro",
      "Full platform access",
      "Early access to new tools",
      "1:1 onboarding session (scheduled)",
      "Dedicated support channel",
      "Eligible AVC Dhanam client benefits*",
    ],
    note: "*Complimentary access for eligible AVC Dhanam clients is configurable by admin and subject to verification.",
  },
];

export const products = [
  {
    slug: "trade",
    name: "Paisoo Trade",
    eyebrow: "For active decisions",
    short: "Market context, screeners, and trade-ready workflows built for clarity, not noise.",
    color: "#D8F36A",
  },
  {
    slug: "invest",
    name: "Paisoo Invest",
    eyebrow: "For long-term builders",
    short: "Research-led investing frameworks, watchlists, and portfolio tracking that keeps you honest.",
    color: "#B8D9FF",
  },
  {
    slug: "options",
    name: "Paisoo Options",
    eyebrow: "For defined risk",
    short: "Options education, payoff visualisers, and strategy context — without the hype.",
    color: "#F2C6A6",
  },
  {
    slug: "academy",
    name: "Paisoo Academy",
    eyebrow: "Learn the craft",
    short: "Practical lessons on markets, risk, and money decisions, made for how Gen Z actually learns.",
    color: "#D7C8FF",
  },
  {
    slug: "pulse",
    name: "Paisoo Pulse",
    eyebrow: "The signal",
    short: "Curated market news and research notes, filtered for relevance and written in plain language.",
    color: "#AEE6D8",
  },
  {
    slug: "tools",
    name: "Paisoo Tools",
    eyebrow: "Do the math",
    short: "Calculators and planners that turn 'I think' into 'I know' before you commit money.",
    color: "#F6E7A8",
  },
];
