import { NichePageTemplate } from "@/components/templates/NichePageTemplate";
import { homePageData } from "@/data/pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata(homePageData);

export default function HomePage() {
  return <NichePageTemplate page={homePageData} />;
}
