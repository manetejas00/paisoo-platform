import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Pulse", description: "Curated market news and research notes, filtered for relevance and written in plain language." };

export default function Page() {
  return (
    <ProductPage
      p={{
        slug: "pulse",
        name: "Paisoo Pulse",
        eyebrow: "The signal",
        headline: "Market news, minus the panic.",
        sub: "Paisoo Pulse filters the day's noise into clear, relevant notes — so you understand what's happening and why it matters.",
        color: "#AEE6D8",
        forWho: [
          "Investors who want context, not clickbait",
          "Busy professionals who need a clean daily read",
          "Learners connecting news to concepts",
          "Anyone overwhelmed by market noise",
        ],
        features: [
          { title: "Curated notes", desc: "Hand-picked, plain-language notes on what actually matters." },
          { title: "Context, not hype", desc: "We explain the 'why it matters' — not just the headline." },
          { title: "Research-linked", desc: "Pulse notes connect back to deeper Paisoo research when relevant." },
          { title: "Newsletter delivery", desc: "Get the signal in your inbox on your schedule." },
        ],
        workflow: [
          { step: "01 / Filter", title: "Cut the noise", desc: "We pick what matters and leave out the rest." },
          { step: "02 / Explain", title: "Add context", desc: "Every note answers: what happened, and why it matters." },
          { step: "03 / Act calmly", title: "Decide with clarity", desc: "Use the context to inform your process — not trigger it." },
        ],
        previewTitle: "Pulse feed (demo)",
        previewRows: [
          { label: "Format", value: "Short, plain-language notes" },
          { label: "Cadence", value: "Regular updates" },
          { label: "Delivery", value: "Web + newsletter" },
          { label: "Tone", value: "Calm, contextual" },
        ],
        cta: "Read Pulse",
      }}
    />
  );
}
