import type { Metadata } from "next";
import { ProductPage } from "@/components/product-page";

export const metadata: Metadata = { title: "Paisoo Tools", description: "Calculators and planners that turn 'I think' into 'I know' before you commit money." };

export default function Page() {
  return (
    <ProductPage
      p={{
        slug: "tools",
        name: "Paisoo Tools",
        eyebrow: "Do the math",
        headline: "Turn 'I think' into 'I know'.",
        sub: "Paisoo Tools gives you honest financial calculators for SIPs, lumpsums, CAGR, EMI, and more — so decisions start with math, not mood.",
        color: "#F6E7A8",
        forWho: [
          "Anyone planning an investment or loan",
          "Investors comparing scenarios before committing",
          "Learners who want to see compounding in action",
          "People who want quick, honest numbers",
        ],
        features: [
          { title: "SIP & lumpsum", desc: "Project growth with clear assumptions you can edit." },
          { title: "CAGR & returns", desc: "Understand the real annualised rate behind a number." },
          { title: "EMI planning", desc: "See the true cost of a loan before you sign." },
          { title: "SWP & goals", desc: "Plan withdrawals and goal timelines with realistic inputs." },
        ],
        workflow: [
          { step: "01 / Enter", title: "Set your numbers", desc: "Amount, rate, time — simple inputs you control." },
          { step: "02 / Compare", title: "See the outcome", desc: "Understand the result and the assumptions behind it." },
          { step: "03 / Decide", title: "Move with clarity", desc: "Use the math to inform the decision, not make it for you." },
        ],
        previewTitle: "Tools (demo)",
        previewRows: [
          { label: "Calculators", value: "SIP, Lumpsum, CAGR, EMI, SWP" },
          { label: "Assumptions", value: "Fully editable" },
          { label: "Output", value: "Illustrative only" },
          { label: "Access", value: "Free basics" },
        ],
        cta: "Open calculators",
      }}
    />
  );
}
