import type { MetadataRoute } from "next";
import { homePageData, nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const allPages = [homePageData, ...nichePages];

  const pageEntries: MetadataRoute.Sitemap = allPages.map((page) => ({
    url: getCanonicalUrl(page.slug),
    lastModified: new Date(page.dateModified),
    changeFrequency: page.slug === "" ? "weekly" : "monthly",
    priority: page.slug === "" ? 1.0 : 0.85,
  }));

  const blogIndexEntry: MetadataRoute.Sitemap[number] = {
    url: getCanonicalUrl("blog"),
    lastModified: new Date("2026-12-07"),
    changeFrequency: "weekly",
    priority: 0.9,
  };

  return [pageEntries[0], blogIndexEntry, ...pageEntries.slice(1)];
}
