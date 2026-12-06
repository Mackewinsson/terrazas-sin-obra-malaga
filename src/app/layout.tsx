import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";
import { nicheConfig } from "@/config/niche.config";
import { getThemeCssVars, themeConfig } from "@/config/theme.config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(nicheConfig.domain),
  title: {
    default: nicheConfig.brandName,
    template: `%s | ${nicheConfig.brandName}`,
  },
  description: nicheConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const themeStyle = {
    ...getThemeCssVars(),
    colorScheme: themeConfig.colorScheme,
  } as CSSProperties;

  return (
    <html
      lang={nicheConfig.language}
      style={themeStyle}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[var(--theme-bg)] text-[var(--theme-text)] font-sans selection:bg-[var(--theme-accent)] selection:text-[var(--theme-accent-text)]">
        <SiteHeader />
        <div className="flex-1 min-w-0">{children}</div>
        <SiteFooter />
        <StickyMobileCta />
      </body>
    </html>
  );
}
