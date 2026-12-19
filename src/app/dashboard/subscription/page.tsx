import type { Metadata } from "next";
import { SubscriptionClient } from "@/components/subscription-client";
export const metadata: Metadata = { title: "Subscription", description: "Manage your Paisoo demo subscription." };
export default function Page() { return <SubscriptionClient />; }
