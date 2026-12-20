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
    instagram: "https://www.instagram.com/paisooresearch/",
    linkedin: "#",
    youtube: "#",
  },
};

export const plans = [
  { id: "invest", name: "Invest", price: 999, cycle: "monthly", description: "Long-term equity research",
    features: ["Company reports", "Earnings & exit updates", "Selected IPO research"] },
  { id: "options", name: "Options", price: 2999, cycle: "monthly", description: "For experienced traders",
    features: ["Defined trade setups", "Stop-loss & exit alerts"] },
  { id: "private", name: "Private Research", price: 100000, cycle: "yearly", description: "Premium long-term research",
    features: ["Company & sector deep dives", "Scheduled analyst access"] },
] as const;

export type PlanId = typeof plans[number]["id"];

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
    short: "Long-term investing frameworks grounded in company research and risk analysis.",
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
