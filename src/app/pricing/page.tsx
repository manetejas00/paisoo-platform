import { PlanPreview } from "@/components/plan-preview";
import { StoryArt } from "@/components/story-art";

export const metadata = {
  title: "Research plans",
  description: "Preview Paisoo Invest, Options and Private Research pricing and AVC Dhanam eligibility terms.",
};

export default function PricingPage() {
  return <PlanPreview standalone artwork={<StoryArt scene="pricing" />} />;
}
