import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Trade", description: "Market context, screeners, and trade-ready workflows built for clarity, not noise." };

export default function Page() {
  return (
    <ProductPage
      p={{
        slug: "trade",
        name: "Paisoo Trade",
        eyebrow: "For active decisions",
        headline: "Trade with context, not impulse.",
        sub: "Paisoo Trade gives active market participants a clean workspace for screeners, watchlists, and risk-first decision making — without the noise of tip culture.",
        color: "#D8F36A",
        forWho: [
          "Active traders who want structure before they enter",
          "Market watchers who prefer context over noise",
          "People building a repeatable trade process",
          "Anyone tired of cluttered, hype-driven terminals",
        ],
        features: [
          { title: "Market context view", desc: "See index movement, breadth, and volatility context in one calm dashboard. Demo data until live feed is connected." },
          { title: "Screeners & filters", desc: "Filter instruments by the criteria that matter to your process. (Demo screener workflow.)" },
          { title: "Trade journal mindset", desc: "Log the why behind a decision — setup, risk, and invalidation — before you act." },
          { title: "Risk-first checklists", desc: "Position size, max loss, and exit plan prompts built into the workflow." },
        ],
        workflow: [
          { step: "01 / Scan", title: "Find context", desc: "Start with market structure and a screener, not a tip." },
          { step: "02 / Plan", title: "Define risk", desc: "Write the setup, invalidation, and size before entry." },
          { step: "03 / Review", title: "Learn from it", desc: "Track decisions and outcomes to sharpen your process." },
        ],
        previewTitle: "Trade workspace (demo)",
        previewRows: [
          { label: "Market bias", value: "Neutral / Range", note: "Demo context label" },
          { label: "Watchlist", value: "5 symbols tracked" },
          { label: "Risk per trade", value: "User-defined", note: "Set in your plan" },
          { label: "Data status", value: "Demo mode" },
        ],
        cta: "Start with Trade",
      }}
    />
  );
}
