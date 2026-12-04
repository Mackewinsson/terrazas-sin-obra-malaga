import { nicheConfig } from "@/config/niche.config";
import { homePageData, nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const allPages = [homePageData, ...nichePages];

  const lines = [
    `# ${nicheConfig.brandName}`,
    ``,
    `> ${nicheConfig.description}`,
    ``,
    `## Key Pages & Verified Data`,
    ...allPages.map(
      (page) => `- [${page.h1}](${getCanonicalUrl(page.slug)}): ${page.directAnswer}`
    ),
    ``,
    `## Service Coverage`,
    `- Areas: ${nicheConfig.areaServed.join(", ")}`,
    `- Language: ${nicheConfig.language}`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
