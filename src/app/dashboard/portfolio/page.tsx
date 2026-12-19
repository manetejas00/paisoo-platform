import type { Metadata } from "next";
import { PortfolioClient } from "@/components/portfolio-client";
export const metadata: Metadata = { title: "Portfolio", description: "Track demo holdings and notes in your Paisoo portfolio." };
export default function Page() { return <PortfolioClient />; }
