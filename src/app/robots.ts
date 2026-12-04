import type { MetadataRoute } from "next";
import { nicheConfig } from "@/config/niche.config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const cleanDomain = nicheConfig.domain.replace(/\/+$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Permiso explícito para motores de respuesta IA (AEO)
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: `${cleanDomain}/sitemap.xml`,
    host: cleanDomain,
  };
}
