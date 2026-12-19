import type { Metadata } from "next";
import { NotificationsClient } from "@/components/notifications-client";
export const metadata: Metadata = { title: "Notifications", description: "Research alerts and account notifications." };
export default function Page() { return <NotificationsClient />; }
