export interface CalculatorOption {
  id: string;
  label: string;
  minPerUnit: number;
  maxPerUnit: number;
  notes: string;
}

const siteUrl = (
  process.env.SITE_URL || "https://terrazassinobra.com"
).replace(/\/+$/, "");

export const nicheConfig = {
  brandName: "TerrazasSinObra Málaga",
  domain: siteUrl,
  language: "es",
  locale: "es_ES",
  tagline: "Comparativa técnica y precios reales de impermeabilización sin obras en Málaga",
  description:
    "Guía técnica independiente con precios por m², comparativa de poliurea, poliuretano y membranas transparentes en Málaga y Costa del Sol.",
  author: {
    name: "Equipo Técnico TerrazasSinObra",
    role: "Especialistas en patologías de cubiertas y edificación",
    url: `${siteUrl}/`,
  },
  areaServed: [
    "Málaga",
    "Marbella",
    "Estepona",
    "Mijas",
    "Fuengirola",
    "Benalmádena",
    "Torremolinos",
    "Nerja",
    "Vélez-Málaga",
  ],
  monetization: {
    mode: "lead-gen" as "lead-gen" | "affiliate",
    /** Pon aquí tu webhook de n8n / Formspree / Make (o usa LEAD_WEBHOOK_URL en Coolify) */
    webhookUrl: process.env.LEAD_WEBHOOK_URL || "",
    /** Número sin '+' para fallback o botón directo de WhatsApp (o WHATSAPP_NUMBER en Coolify) */
    whatsappNumber: process.env.WHATSAPP_NUMBER || "34600000000",
    ctaTitle: "Solicita presupuesto técnico sin compromiso",
    ctaSubtitle:
      "Conectamos tu caso con 1–2 aplicadores homologados en tu municipio. Respuesta en menos de 24 h.",
    ctaButtonText: "Recibir presupuesto estimado",
  },
  calculator: {
    title: "Calculadora rápida de presupuesto por m²",
    unitLabel: "m² de terraza",
    minUnits: 15,
    maxUnits: 200,
    defaultUnits: 60,
    options: [
      {
        id: "transparente",
        label: "Membrana transparente alifática (conserva baldosa)",
        minPerUnit: 28,
        maxPerUnit: 40,
        notes: "Ideal para gres o barro en buen estado sin juntas rotas.",
      },
      {
        id: "poliuretano",
        label: "Poliuretano líquido transitable (acabado continuo)",
        minPerUnit: 30,
        maxPerUnit: 45,
        notes: "Sistema elástico UV resistente, ejecución en 24–48 h.",
      },
      {
        id: "poliurea",
        label: "Poliurea proyectada en caliente (alta resistencia)",
        minPerUnit: 48,
        maxPerUnit: 75,
        notes: "Curado ultrarrápido y máxima vida útil (15–25 años).",
      },
    ] satisfies CalculatorOption[],
  },
  navLinks: [
    { label: "Precios Málaga", href: "/precios/impermeabilizar-terraza-sin-obras-malaga/" },
    { label: "80–100 m²", href: "/guias/como-impermeabilizar-terraza-80-100-m2/" },
    { label: "Poliurea vs Poliuretano", href: "/sistemas/poliurea-vs-poliuretano-terrazas/" },
    { label: "Transparente", href: "/sistemas/impermeabilizacion-transparente-baldosas/" },
    { label: "Marbella", href: "/zonas/marbella/" },
    { label: "Blog", href: "/blog/" },
  ],
};
