import type { MetadataRoute } from "next";
import { products } from "@/data/site";
import { researchReports } from "@/data/demo";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://paisoo.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    "", "/products", "/research", "/pricing", "/calculators", "/academy", "/news", "/about", "/support",
    "/login", "/signup", "/dashboard", "/account", "/admin",
    "/legal/disclosures", "/legal/privacy", "/legal/terms", "/legal/refund", "/legal/grievance",
  ];
  return [
    ...staticPages.map((path) => ({ url: `${base}${path}`, lastModified: now, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...researchReports.map((r) => ({ url: `${base}/research/${r.slug}`, lastModified: new Date(r.updated), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
