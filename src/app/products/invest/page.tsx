import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Invest", description: "Research-led investing frameworks, watchlists, and portfolio tracking that keeps you honest." };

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
          "Investors who need a clean portfolio view",
          "Anyone who wants to track a thesis over time",
        ],
        features: [
          { title: "Research-led watchlists", desc: "Build watchlists around ideas and sectors, not social-media hype." },
          { title: "Portfolio tracking", desc: "See holdings, allocation, and notes in one place. (Demo portfolio tracker.)" },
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
          { label: "Watchlist symbols", value: "5 tracked", note: "Demo watchlist" },
          { label: "Portfolio view", value: "Holdings + notes" },
          { label: "Research access", value: "Plan-based" },
          { label: "Data status", value: "Demo mode" },
        ],
        cta: "Start investing smarter",
      }}
    />
  );
}
