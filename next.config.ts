import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    SITE_URL: process.env.SITE_URL ?? "",
    LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL ?? "",
    WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER ?? "",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
