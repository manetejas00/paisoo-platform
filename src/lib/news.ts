import { XMLParser } from "fast-xml-parser";

const origin = "https://economictimes.indiatimes.com";
export async function marketHeadlines() {
  try {
    const response = await fetch(`${origin}/markets/rssfeeds/1977021501.cms`, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    const xml = await response.text();
    if (xml.length > 1500000 || /<!DOCTYPE/i.test(xml)) return [];
    const items = new XMLParser({ parseTagValue: false }).parse(xml)?.rss?.channel?.item;
    if (!Array.isArray(items)) return [];
    const seen = new Set<string>();
    const headlines: { title: string; link: string; date: string }[] = [];
    for (const item of items) {
      const { title, link, pubDate } = item ?? {};
      if (typeof title !== "string" || !title.trim() || typeof link !== "string" ||
          !link.startsWith(`${origin}/`) || seen.has(link) || !Number.isFinite(Date.parse(pubDate))) continue;
      seen.add(link);
      headlines.push({title: title.trim(), link, date: new Date(pubDate).toISOString()});
    }
    return headlines.sort((a,b) => b.date.localeCompare(a.date)).slice(0,12);
  } catch {
    return [];
  }
}
