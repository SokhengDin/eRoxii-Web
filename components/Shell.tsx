import type { Metadata, Viewport } from "next";
import { Noto_Sans_Khmer } from "next/font/google";

import "@/app/globals.css";
import { LangProvider, type Lang } from "@/lib/i18n";
import { SITE } from "@/lib/seo";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

// One family for Khmer and Latin, the same as the product showcases.
const notoKhmer = Noto_Sans_Khmer({
  subsets:  ["khmer", "latin"],
  weight:   ["400", "500", "600", "700"],
  variable: "--font-noto-khmer",
  display:  "swap",
});

export const viewport: Viewport = {
  themeColor:   "#0f1e3d",
  width:        "device-width",
  initialScale: 1,
};

// Shared by both languages; each page adds its own title, description and alternates.
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: "eRoxii",
  authors:      [{ name: "eRoxii" }],
  creator:      "eRoxii",
  publisher:    "eRoxii",
  category:     "technology",
  robots:       { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons:        { icon: "/logo.png", apple: "/logo.png" },
  formatDetection: { telephone: true, email: true },
  // Set these to the codes Google Search Console and Bing Webmaster Tools give for eroxii.com.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other:  process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={notoKhmer.variable}>
      <body>
        <LangProvider lang={lang}>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
