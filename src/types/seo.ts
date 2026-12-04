export interface FaqItem {
  question: string;
  answer: string;
}

export interface HowToStep {
  name: string;
  text: string;
  duration?: string;
}

export interface ComparisonRow {
  cells: string[];
  highlighted?: boolean;
}

export interface ComparisonTableData {
  caption: string;
  headers: string[];
  rows: ComparisonRow[];
  footnote?: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface ServiceOfferConfig {
  name: string;
  description: string;
  lowPrice: number;
  highPrice: number;
  priceCurrency: string;
  unitText: string;
  areaServed: string[];
}

export interface NichePageData {
  /** Ruta relativa sin barra inicial, "" para la home */
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  kicker?: string;
  /** Bloque de 50-70 palabras con cifras exactas para Google AI Overview / ChatGPT / Perplexity */
  directAnswer: string;
  /** Rango destacado mostrado junto a la respuesta rápida */
  keyMetricBadge?: string;
  datePublished: string;
  dateModified: string;
  breadcrumbs: BreadcrumbItem[];
  comparisonTable?: ComparisonTableData;
  howTo?: {
    title: string;
    totalTimeIso?: string;
    steps: HowToStep[];
  };
  faqs: FaqItem[];
  sections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  showCalculator?: boolean;
  serviceOffer?: ServiceOfferConfig;
  relatedSlugs?: string[];
}
