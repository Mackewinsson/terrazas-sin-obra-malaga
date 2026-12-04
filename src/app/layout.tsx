import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { nicheConfig } from "@/config/niche.config";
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
  return (
    <html lang={nicheConfig.language} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
