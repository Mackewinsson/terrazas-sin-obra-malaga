import type { Metadata } from "next";
import { nicheConfig } from "@/config/niche.config";
import type { NichePageData } from "@/types/seo";

export function getCanonicalUrl(slug: string): string {
  const cleanDomain = nicheConfig.domain.replace(/\/+$/, "");
  if (!slug) {
    return `${cleanDomain}/`;
  }
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
  return `${cleanDomain}/${cleanSlug}/`;
}

export function buildPageMetadata(page: NichePageData): Metadata {
  const canonical = getCanonicalUrl(page.slug);

  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "article",
      locale: nicheConfig.locale,
      url: canonical,
      siteName: nicheConfig.brandName,
      title: page.title,
      description: page.metaDescription,
      publishedTime: page.datePublished,
      modifiedTime: page.dateModified,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
    },
  };
}
