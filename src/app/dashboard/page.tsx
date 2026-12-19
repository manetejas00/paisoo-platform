import type { Metadata } from "next";
import { DashboardOverview } from "@/components/dashboard-overview";

export const metadata: Metadata = { title: "Dashboard", description: "Your Paisoo demo dashboard." };

export default function DashboardPage() {
  return <DashboardOverview />;
}
