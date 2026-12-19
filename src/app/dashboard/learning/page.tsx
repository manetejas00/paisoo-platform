import type { Metadata } from "next";
import { LearningClient } from "@/components/learning-client";
export const metadata: Metadata = { title: "Learning", description: "Track your Paisoo Academy progress." };
export default function Page() { return <LearningClient />; }
