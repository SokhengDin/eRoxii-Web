import type { Metadata, Viewport } from "next";
import { Noto_Sans_Khmer } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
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
  themeColor: "#0f1e3d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eroxii.com"),
  title: {
    default:
      "eRoxii | AI vision and IoT systems built in Cambodia",
    template: "%s | eRoxii",
  },
  description:
    "eRoxii (ElectRobonics Matrix and Innovative Integration) engineers AI vision systems and IoT platforms deployed at scale in Cambodia — smart parking ALPR gateways, solar energy monitoring, and edge hardware.",
  keywords: [
    "eRoxii",
    "ElectRobonics",
    "AI Cambodia",
    "IoT Cambodia",
    "ALPR",
    "license plate recognition",
    "smart parking Cambodia",
    "YOLOv8",
    "solar monitoring",
    "edge AI",
    "Phnom Penh tech startup",
  ],
  authors: [
    { name: "eRoxii — ElectRobonics Matrix and Innovative Integration" },
  ],
  creator: "eRoxii",
  publisher: "eRoxii",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      km: "/",
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    siteName: "eRoxii",
    title: "eRoxii | Intelligent infrastructure for real work",
    description:
      "AI vision systems & IoT platforms deployed at scale — from smart parking gates to solar energy grids across Cambodia.",
    url: "https://eroxii.com/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "eRoxii — Intelligent Infrastructure",
      },
    ],
    locale: "en_US",
    alternateLocale: ["km_KH"],
  },
  twitter: {
    card: "summary_large_image",
    title: "eRoxii | Intelligent infrastructure for real work",
    description:
      "AI vision systems & IoT platforms deployed at scale across Cambodia.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "eRoxii",
  alternateName: "ElectRobonics Matrix and Innovative Integration",
  url: "https://eroxii.com/",
  logo: "https://eroxii.com/logo.png",
  image: "https://eroxii.com/og-image.png",
  description:
    "Deep-tech startup building AI vision systems and IoT platforms deployed at scale across Cambodia — smart parking ALPR, solar energy monitoring, and edge hardware.",
  foundingLocation: "Phnom Penh, Cambodia",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "din.sokheng08@gmail.com",
      telephone: "+855-97-859-6749",
      areaServed: "KH",
      availableLanguage: ["en", "km"],
    },
  ],
  sameAs: ["https://eroxii.com"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="km"
      data-scroll-behavior="smooth"
      className={notoKhmer.variable}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LangProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
