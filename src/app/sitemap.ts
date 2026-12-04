import type { MetadataRoute } from "next";
import { homePageData, nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const allPages = [homePageData, ...nichePages];

  return allPages.map((page) => ({
    url: getCanonicalUrl(page.slug),
    lastModified: new Date(page.dateModified),
    changeFrequency: page.slug === "" ? "weekly" : "monthly",
    priority: page.slug === "" ? 1.0 : 0.85,
  }));
}
