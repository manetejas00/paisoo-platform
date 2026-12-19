import type { MetadataRoute } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://paisoo.in";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/dashboard", "/account"] },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
