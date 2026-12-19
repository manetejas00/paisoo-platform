import type { Metadata } from "next";
import { AdminClient } from "@/components/admin-client";
export const metadata: Metadata = { title: "Admin", description: "Role-based Paisoo admin dashboard (demonstration)." };
export default function Page() { return <AdminClient />; }
