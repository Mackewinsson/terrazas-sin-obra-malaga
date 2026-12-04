import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NichePageTemplate } from "@/components/templates/NichePageTemplate";
import { getPageBySlug, nichePages } from "@/data/pages";
import { buildPageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return nichePages.map((page) => ({
    slug: page.slug.split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug.join("/"));
  if (!page) return {};
  return buildPageMetadata(page);
}

export default async function DynamicNichePage({ params }: PageProps) {
  const { slug } = await params;
  const page = getPageBySlug(slug.join("/"));

  if (!page) {
    notFound();
  }

  return <NichePageTemplate page={page} />;
}
