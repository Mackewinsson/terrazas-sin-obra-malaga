# AGENTS.md — SEO + AEO Static Template Guide

This repository is a **static-first Next.js (App Router) + Tailwind CSS** template built for rapid **SEO**, **AEO (Answer Engine Optimization)**, and **fast indexing** on Google, ChatGPT Search, and Perplexity, deployed at €0 hosting cost on a VPS (Nginx/Caddy serving `out/`).

---

## 1. Architecture & Non-Negotiable Constraints

1. **Static Export Only (`output: "export"`):**
   - Configured in `next.config.ts` with `trailingSlash: true` and `images: { unoptimized: true }`.
   - **NEVER** add Server Actions, API Routes requiring Node.js runtime, cookies/headers dynamic reads, or `next/font/google` (keep system fonts in `src/app/layout.tsx` for zero network latency and offline-safe builds).
   - Special metadata/text routes (`src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts`) **MUST** keep `export const dynamic = "force-static"`.

2. **100% SSR HTML Visibility for Crawlers:**
   - All AEO-critical content (`DirectAnswerBox`, `ComparisonTable`, `HowToSteps`, `FaqSection`) **MUST** be rendered in static HTML without requiring client-side JS interaction (no hidden tabs or JS-only accordions for FAQ answers).
   - `InteractiveCalculator` and `LeadCaptureCta` are the only `'use client'` components.

3. **1:1 Parity Between Visible Content and JSON-LD:**
   - `src/components/aeo/JsonLd.tsx` automatically generates `@graph` (`WebSite`, `Article`, `BreadcrumbList`, `Service` + `AggregateOffer`, `FAQPage`, `HowTo`) from `NichePageData`.
   - Never inject schema claims that are not visibly present on the page.

---

## 2. File Map (Where to Edit)

| File | Purpose | When to edit |
| :--- | :--- | :--- |
| `src/config/niche.config.ts` | Brand, `domain`, `language`, `locale`, `author`, `areaServed`, `calculator` options, `monetization` (`webhookUrl`, `whatsappNumber`), `navLinks` | **Always** when adapting template to a new niche |
| `src/data/pages.ts` | `homePageData` and `nichePages` array (`NichePageData[]`) | **Always** when adding/updating pages or programmatic local landings |
| `src/types/seo.ts` | TypeScript contracts (`NichePageData`, `ComparisonTableData`, `FaqItem`, `HowToStep`, `ServiceOfferConfig`) | Only if adding new structured blocks (e.g., `Product` / `Review` schema) |
| `src/components/aeo/JsonLd.tsx` | JSON-LD `@graph` builder | Only if extending schema types |
| `src/components/templates/NichePageTemplate.tsx` | Master page layout assembling all SEO/AEO blocks | Only if changing page section order or adding new block types |
| `src/app/[...slug]/page.tsx` | Catch-all SSG route (`generateStaticParams` + `generateMetadata`) | Rarely; automatically picks up every entry in `nichePages` |
| `src/app/sitemap.ts` / `robots.ts` / `llms.txt/route.ts` | Crawlability & AI index endpoints | Automatically reads from `niche.config.ts` & `pages.ts` |

---

## 3. How to Launch a New Niche (Agent Workflow)

1. **Configure the niche (`src/config/niche.config.ts`):**
   - Set `domain` (exact HTTPS origin, no trailing slash), `brandName`, `language` (`"es"` or `"en"`), and `locale` (`"es_ES"` or `"en_US"`).
   - Update `areaServed` (cities/regions for local niches, or country/categories for national niches).
   - Configure `calculator` (`unitLabel`, `minUnits`, `maxUnits`, `defaultUnits`, `options` with `minPerUnit` / `maxPerUnit`).
   - Set `monetization.webhookUrl` (n8n/Formspree/Make) or `whatsappNumber`.

2. **Author pages (`src/data/pages.ts`):**
   - Keep `slug` without leading/trailing slashes (`""` for home, `"zonas/marbella"` for `/zonas/marbella/`).
   - Write `directAnswer` as **50–70 words** directly answering the target query with **exact numbers/ranges** (prices, timeframes, thresholds) so AI Overviews and LLMs extract it verbatim.
   - Include a `comparisonTable` with clear column headers and units (`€/m²`, `kW`, `mg/L`, etc.).
   - Populate `faqs` with real People Also Ask (PAA) questions and concise 40–60 word answers.
   - Set accurate `datePublished` and `dateModified` (`YYYY-MM-DD`).

3. **Build & Verify:**
   ```bash
   npm run build
   ```
   - Confirm exit code `0` and verify `out/` contains:
     - `out/index.html`
     - `out/<slug>/index.html` for every page in `nichePages`
     - `out/sitemap.xml`, `out/robots.txt`, and `out/llms.txt`

---

## 4. Extending for Product / Affiliate Niches (Optional)

If adapting the template from `lead-gen` to **technical product comparison / affiliate**:
- Add an `affiliateUrl` field to `ComparisonRow` or a new `ProductCardList` component in `src/components/aeo/`.
- Extend `JsonLd.tsx` to emit `Product` / `ItemList` schema when product data is provided.
- Set `monetization.mode = "affiliate"` in `src/config/niche.config.ts` and replace or adapt `LeadCaptureCta.tsx` for outbound affiliate CTAs (`rel="sponsored noopener noreferrer"`).
