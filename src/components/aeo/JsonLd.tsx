import { nicheConfig } from "@/config/niche.config";
import { getCanonicalUrl } from "@/lib/seo";
import type { NichePageData } from "@/types/seo";

interface JsonLdProps {
  page: NichePageData;
}

export function JsonLd({ page }: JsonLdProps) {
  const canonicalUrl = getCanonicalUrl(page.slug);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${nicheConfig.domain}/#website`,
      url: `${nicheConfig.domain}/`,
      name: nicheConfig.brandName,
      description: nicheConfig.description,
      inLanguage: nicheConfig.language,
    },
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${nicheConfig.domain}/#organization`,
      name: nicheConfig.brandName,
      url: `${nicheConfig.domain}/`,
      description: nicheConfig.description,
      areaServed: nicheConfig.areaServed.map((city) => ({
        "@type": "City",
        name: city,
      })),
    },
    {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      mainEntityOfPage: canonicalUrl,
      headline: page.h1,
      description: page.metaDescription,
      datePublished: page.datePublished,
      dateModified: page.dateModified,
      inLanguage: nicheConfig.language,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", '[data-aeo="direct-answer"]'],
      },
      author: {
        "@type": "Organization",
        name: nicheConfig.author.name,
        url: nicheConfig.author.url,
      },
      publisher: {
        "@id": `${nicheConfig.domain}/#organization`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.label,
        item:
          crumb.href === "/"
            ? `${nicheConfig.domain}/`
            : `${nicheConfig.domain}${crumb.href}`,
      })),
    },
  ];

  if (page.serviceOffer) {
    graph.push({
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      name: page.serviceOffer.name,
      description: page.serviceOffer.description,
      provider: {
        "@id": `${nicheConfig.domain}/#organization`,
      },
      areaServed: page.serviceOffer.areaServed.map((city) => ({
        "@type": "City",
        name: city,
      })),
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: page.serviceOffer.priceCurrency,
        lowPrice: page.serviceOffer.lowPrice,
        highPrice: page.serviceOffer.highPrice,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: page.serviceOffer.priceCurrency,
          unitText: page.serviceOffer.unitText,
        },
      },
    });
  }

  if (page.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  if (page.howTo) {
    graph.push({
      "@type": "HowTo",
      "@id": `${canonicalUrl}#howto`,
      name: page.howTo.title,
      ...(page.howTo.totalTimeIso ? { totalTime: page.howTo.totalTimeIso } : {}),
      step: page.howTo.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
