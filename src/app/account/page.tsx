import type { Metadata } from "next";
import { AccountClient } from "@/components/account-client";
export const metadata: Metadata = { title: "Account settings", description: "Manage your Paisoo demo account settings." };
export default function Page() { return <AccountClient />; }
