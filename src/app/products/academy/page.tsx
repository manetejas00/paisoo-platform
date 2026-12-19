import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Academy", description: "Practical lessons on markets, risk, and money decisions, made for how Gen Z actually learns." };

export default function Page() {
  return (
    <ProductPage
      p={{
        slug: "academy",
        name: "Paisoo Academy",
        eyebrow: "Learn the craft",
        headline: "Financial literacy, without the lecture.",
        sub: "Paisoo Academy teaches markets and money the way they should be taught — practical, honest, and built for how a new generation actually learns.",
        color: "#D7C8FF",
        forWho: [
          "Beginners who want a clean starting point",
          "Investors who want to strengthen fundamentals",
          "Traders who need risk and process discipline",
          "Anyone who prefers understanding over tips",
        ],
        features: [
          { title: "Structured learning paths", desc: "Go from basics to advanced in a clear order, not random videos." },
          { title: "India-market context", desc: "Examples and concepts grounded in how Indian markets actually work." },
          { title: "Progress tracking", desc: "See what you've completed and pick up where you left off." },
          { title: "Bite-sized lessons", desc: "Short, focused lessons you can finish — not 3-hour marathons." },
        ],
        workflow: [
          { step: "01 / Pick a track", title: "Start where you are", desc: "Beginner, intermediate, or advanced — choose your level." },
          { step: "02 / Learn by doing", title: "Apply the concept", desc: "Each lesson connects to a real tool or decision." },
          { step: "03 / Build confidence", title: "Track progress", desc: "Finish modules and build a real foundation." },
        ],
        previewTitle: "Academy (demo)",
        previewRows: [
          { label: "Learning tracks", value: "5 modules" },
          { label: "Levels", value: "Beginner → Advanced" },
          { label: "Format", value: "Structured lessons" },
          { label: "Progress", value: "Tracked in account" },
        ],
        cta: "Start learning",
      }}
    />
  );
}
