import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { researchReports } from "@/data/demo";
import { ResearchBody } from "@/components/research-body";

export function generateStaticParams() {
  return researchReports.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = researchReports.find((x) => x.slug === params.slug);
  return { title: r?.title ?? "Research", description: r?.summary };
}

export default function Page({ params }: { params: { slug: string } }) {
  const report = researchReports.find((x) => x.slug === params.slug);
  if (!report) notFound();
  return <ResearchBody report={report} />;
}
