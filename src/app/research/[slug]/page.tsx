import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { researchReports } from "@/data/demo";
import { ResearchBody } from "@/components/research-body";

export function generateStaticParams() {
  return researchReports.map((r) => ({ slug: r.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = researchReports.find((x) => x.slug === slug);
  return { title: r?.title ?? "Research", description: r?.summary };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const report = researchReports.find((x) => x.slug === slug);
  if (!report) notFound();
  return <ResearchBody report={report} />;
}
