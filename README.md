# SEO + AEO Static Template (Next.js + Tailwind CSS)

Plantilla estática (`output: "export"`) diseñada para lanzar activos web nicho a coste cero en VPS, optimizada para **indexación rápida en Google** y **citación en motores de respuesta IA** (Google AI Overviews, ChatGPT Search, Perplexity).

## Qué incluye este esqueleto

- **Exportación estática pura (`out/`):** Cero servidor Node en producción, TTFB mínimo en Nginx/Caddy, cero mantenimiento.
- **AEO nativo en cada página:**
  - `DirectAnswerBox`: bloque de 50–70 palabras con cifras exactas bajo el `<h1>` + fecha de actualización `<time>`.
  - `ComparisonTable`: `<table>` semántica con `<caption>`, `<thead>` y `<th scope="col">`.
  - `InteractiveCalculator`: calculadora interactiva por m²/unidades + municipio para retención y conversión.
  - `HowToSteps` y `FaqSection` renderizados en HTML estático (sin depender de JS para leer las respuestas).
  - `JsonLd`: grafo `@graph` automático con `WebSite`, `Article`, `BreadcrumbList`, `Service` + `AggregateOffer`, `FAQPage` y `HowTo`.
- **Indexación rápida y rastreadores IA:**
  - `/sitemap.xml` autogenerado desde `src/data/pages.ts`.
  - `/robots.ts` con permiso explícito para `Googlebot`, `Bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot` y `Google-Extended`.
  - `/llms.txt` autogenerado con el resumen de todas las páginas y sus respuestas directas.
- **Monetización cero-backend (`LeadCaptureCta`):** Envía a tu webhook (n8n / Formspree / Make) o abre WhatsApp pre-rellenado si `webhookUrl` está vacío.

## Cómo atacar un nuevo nicho en 48 horas

1. Duplica esta carpeta (`cp -r seo-aeo-template nuevo-nicho`).
2. Edita `src/config/niche.config.ts` (dominio, marca, idioma, municipios/zonas, opciones de calculadora y webhook/WhatsApp).
3. Edita `src/data/pages.ts` con tu página pilar (`homePageData`) y tus primeras 5–10 páginas objetivo (`nichePages`).
4. Compila:
   ```bash
   npm install
   npm run build
   ```
5. Sube la carpeta `out/` a tu VPS (Nginx o Caddy con SSL automático).
6. **Indexación rápida:**
   - Verifica el dominio en **Google Search Console** y envía `https://tudominio.es/sitemap.xml`.
   - Verifica en **Bing Webmaster Tools** (alimenta directamente a **ChatGPT Search**) y envía el mismo sitemap.
