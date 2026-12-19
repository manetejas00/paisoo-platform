import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Options", description: "Options education, payoff visualisers, and strategy context — without the hype." };

export default function Page() {
  return (
    <ProductPage
      p={{
        slug: "options",
        name: "Paisoo Options",
        eyebrow: "For defined risk",
        headline: "Know the max loss before the max profit.",
        sub: "Paisoo Options is built around risk-defined thinking. Learn payoffs, understand strategies, and approach derivatives with respect — not adrenaline.",
        color: "#F2C6A6",
        forWho: [
          "Traders curious about options but wary of the risk",
          "Options users who want to think in payoffs",
          "Learners who want plain-language Greeks and strategy",
          "Anyone who wants defined-risk discipline",
        ],
        features: [
          { title: "Payoff visualiser", desc: "See how a strategy behaves at expiry before you think about entering. (Educational tool.)" },
          { title: "Strategy education", desc: "Spreads, hedges, and defined-risk structures explained clearly." },
          { title: "Greeks, made human", desc: "Understand delta, theta, and volatility without the textbook fog." },
          { title: "Risk-defined checklists", desc: "Max loss, margin, liquidity, and exit — the non-negotiables." },
        ],
        workflow: [
          { step: "01 / Learn", title: "Understand the payoff", desc: "Know what you can lose, what you can make, and when." },
          { step: "02 / Structure", title: "Define the risk", desc: "Pick structures where the downside is known." },
          { step: "03 / Execute", title: "Plan the exit", desc: "Entry is easy. Exits need a plan. Write it first." },
        ],
        previewTitle: "Options workspace (demo)",
        previewRows: [
          { label: "Mode", value: "Education / paper context", note: "No live trading" },
          { label: "Payoff tool", value: "Available" },
          { label: "Risk focus", value: "Defined-risk first" },
          { label: "Data status", value: "Demo mode" },
        ],
        cta: "Explore Options",
      }}
    />
  );
}
