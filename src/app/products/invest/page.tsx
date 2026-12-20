import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Invest", description: "Long-term investing frameworks grounded in company research and risk analysis." };

export default function Page() {
  return (
    <ProductPage
      p={{
        slug: "invest",
        name: "Paisoo Invest",
        eyebrow: "For long-term builders",
        headline: "Invest with a thesis, not a hunch.",
        sub: "Paisoo Invest helps you build and track a long-term investing process — grounded in research, framed by risk, and free from daily noise.",
        color: "#B8D9FF",
        forWho: [
          "Long-term investors building wealth steadily",
          "People who want research before they buy",
          "Investors comparing companies and sectors",
          "Anyone who wants to track a thesis over time",
        ],
        features: [
          { title: "Thesis notes", desc: "Write down why you own something — and what would change your mind." },
          { title: "Model templates", desc: "Educational allocation templates to help you think in structure. Not advice." },
        ],
        workflow: [
          { step: "01 / Research", title: "Understand the business", desc: "Read structured research with method and risk up front." },
          { step: "02 / Decide", title: "Build your thesis", desc: "Document why you own it, your horizon, and invalidation." },
          { step: "03 / Track", title: "Stay honest", desc: "Review holdings against the thesis, not the price alone." },
        ],
        previewTitle: "Invest workspace (demo)",
        previewRows: [
          { label: "Research access", value: "Plan-based" },
          { label: "Data status", value: "Demo mode" },
        ],
        cta: "Start investing smarter",
      }}
    />
  );
}
