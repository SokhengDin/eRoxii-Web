import type { MetadataRoute } from "next";

import { SITE, url, type Page } from "@/lib/seo";

const PAGES: { page: Page; priority: number }[] = [
  { page: "home",    priority: 1.0 },
  { page: "parking", priority: 0.9 },
  { page: "truck",   priority: 0.8 },
  { page: "solar",   priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.flatMap(({ page, priority }) => (["km", "en"] as const).map((lang) => ({
    url:             `${SITE}${url(page, lang)}`,
    lastModified:    now,
    changeFrequency: "monthly" as const,
    priority:        lang === "km" ? priority : priority - 0.1,
    alternates:      { languages: { km: `${SITE}${url(page, "km")}`, en: `${SITE}${url(page, "en")}` } },
  })));
}
