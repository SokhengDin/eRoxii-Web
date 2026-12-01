import type { Metadata } from "next";

import type { Lang } from "@/lib/i18n";

export const SITE = "https://eroxii.com";

export type Page = "home" | "parking" | "truck" | "solar";

const PATH: Record<Page, string> = { home: "/", parking: "/parking", truck: "/truck", solar: "/solar" };

// Search text per page and language. Khmer titles and descriptions use the words people type
// in Cambodia; English for everyone else.
const TEXT: Record<Page, Record<Lang, { title: string; description: string; keywords: string[]; ogAlt: string }>> = {
  home: {
    km: {
      title:       "eRoxii | ប្រព័ន្ធចំណតរថយន្តឆ្លាតវៃ កាមេរ៉ាអានស្លាកលេខ និង IoT នៅកម្ពុជា",
      description: "eRoxii ជាក្រុមវិស្វករនៅភ្នំពេញ បង្កើតប្រព័ន្ធចំណតរថយន្តឆ្លាតវៃ កាមេរ៉ាអានស្លាកលេខរថយន្ត ប្រព័ន្ធតាមដានរថយន្តដឹកខ្សាច់ និងប្រព័ន្ធតាមដានថាមពលពន្លឺព្រះអាទិត្យ ដែលកំពុងដំណើរការនៅកម្ពុជា។",
      keywords:    ["eRoxii", "ប្រព័ន្ធចំណតរថយន្ត", "ចំណតឆ្លាតវៃ", "កាមេរ៉ាអានស្លាកលេខ", "ស្លាកលេខរថយន្ត", "តាមដានរថយន្តដឹកខ្សាច់", "ថាមពលពន្លឺព្រះអាទិត្យ", "ភ្នំពេញ", "កម្ពុជា"],
      ogAlt:       "eRoxii ប្រព័ន្ធឆ្លាតវៃសម្រាប់ការងារពិត នៅកម្ពុជា",
    },
    en: {
      title:       "eRoxii | Smart parking, plate reading and IoT systems in Cambodia",
      description: "eRoxii is an engineering team in Phnom Penh building smart parking with plate reading, truck monitoring for construction sites and solar monitoring, running at real sites across Cambodia.",
      keywords:    ["eRoxii", "smart parking Cambodia", "license plate recognition Cambodia", "parking system Phnom Penh", "truck monitoring", "solar monitoring Cambodia", "IoT Cambodia"],
      ogAlt:       "eRoxii, smart systems for real work in Cambodia",
    },
  },
  parking: {
    km: {
      title:       "ប្រព័ន្ធចំណតរថយន្តឆ្លាតវៃ អានស្លាកលេខស្វ័យប្រវត្តិ | eRoxii",
      description: "ប្រព័ន្ធចំណតរថយន្ត eRoxii អានស្លាកលេខកម្ពុជានៅច្រក បើកឱ្យសមាជិក គិតថ្លៃភ្ញៀវជារៀល ដុល្លារ ឬ KHQR និងកត់ត្រាគ្រប់វេនការងារ។ ដំណើរការនៅស្ថានីយ៍ ៨។ ស្នើសុំតម្លៃឥឡូវនេះ។",
      keywords:    ["ប្រព័ន្ធចំណតរថយន្ត", "ចំណតឆ្លាតវៃ", "កាមេរ៉ាអានស្លាកលេខ", "របាំងច្រកចំណត", "គិតថ្លៃចំណត", "KHQR", "ចំណតខុនដូ", "ចំណតផ្សារទំនើប", "ភ្នំពេញ"],
      ogAlt:       "អេក្រង់បេឡាករ ប្រព័ន្ធចំណតរថយន្ត eRoxii",
    },
    en: {
      title:       "Smart parking system with automatic plate reading | eRoxii",
      description: "eRoxii parking reads Cambodian plates at your gates, opens for members, charges visitors in riel, dollars or KHQR and keeps every shift accounted for. Running at 8 stations. Request a quote.",
      keywords:    ["parking system Cambodia", "smart parking Phnom Penh", "license plate recognition", "ALPR Cambodia", "parking barrier", "KHQR parking payment", "condo parking system"],
      ogAlt:       "Cashier screen of the eRoxii parking system",
    },
  },
  truck: {
    km: {
      title:       "ប្រព័ន្ធតាមដានរថយន្តដឹកខ្សាច់ និងថ្ម នៅការដ្ឋាន | eRoxii",
      description: "កាមេរ៉ានៅច្រកការដ្ឋានរាប់រថយន្តដឹកខ្សាច់ ថ្ម និងដី អានស្លាកលេខ កត់ត្រាជើងដឹកនីមួយៗជាមួយរូបថត ផ្ញើការជូនដំណឹងតាម Telegram និងរបាយការណ៍ប្រចាំថ្ងៃ។ មិនចាំបាច់សៀវភៅកត់ត្រា។",
      keywords:    ["តាមដានរថយន្តដឹកខ្សាច់", "រាប់ជើងដឹក", "ការដ្ឋានសំណង់", "រថយន្តដឹកថ្ម", "កាមេរ៉ាការដ្ឋាន", "របាយការណ៍ដឹកជញ្ជូន", "កម្ពុជា"],
      ogAlt:       "កាមេរ៉ាការដ្ឋាន តាមដានរថយន្តដឹកខ្សាច់",
    },
    en: {
      title:       "Truck monitoring for sand and rock deliveries | eRoxii",
      description: "Cameras at a construction site count every sand, rock and soil truck, read its plate and log each trip with photos, Telegram alerts and daily reports. No paper logbook.",
      keywords:    ["truck monitoring Cambodia", "construction site cameras", "delivery trip counting", "sand truck tracking", "site gate camera"],
      ogAlt:       "Site cameras following a sand truck",
    },
  },
  solar: {
    km: {
      title:       "ប្រព័ន្ធតាមដានថាមពលពន្លឺព្រះអាទិត្យ (សូឡា) ផ្ទាល់ | eRoxii",
      description: "eRoxii Solar វាស់ខ្សែផ្ទាំងសូឡានីមួយៗ បង្ហាញថាមពលផ្ទាល់ ព្រមានភ្លាមៗពេលហ្វុយហ្ស៊ីបដាច់ និងផ្ញើរបាយការណ៍ PDF និង Excel ប្រចាំថ្ងៃទៅ Telegram។ សម្រាប់ដំបូល រោងចក្រ និងកសិដ្ឋានសូឡានៅកម្ពុជា។",
      keywords:    ["តាមដានសូឡា", "ថាមពលពន្លឺព្រះអាទិត្យ", "ផ្ទាំងសូឡា", "ប្រព័ន្ធសូឡា", "ដំបូលសូឡា", "កសិដ្ឋានសូឡា", "របាយការណ៍ថាមពល", "កម្ពុជា"],
      ogAlt:       "ផ្ទាំងគ្រប់គ្រង eRoxii Solar",
    },
    en: {
      title:       "Live solar monitoring for every string | eRoxii",
      description: "eRoxii Solar measures every string of your solar system, shows live power, warns you the moment a fuse blows and sends daily PDF and Excel reports to Telegram. For rooftops, factories and solar farms in Cambodia.",
      keywords:    ["solar monitoring Cambodia", "solar string monitoring", "rooftop solar Phnom Penh", "solar farm monitoring", "solar energy report", "PV monitoring"],
      ogAlt:       "The eRoxii Solar dashboard",
    },
  },
};

const OG: Record<Page, string> = { home: "/og/home.jpg", parking: "/og/parking.jpg", truck: "/og/truck.jpg", solar: "/og/solar.jpg" };

export function url(page: Page, lang: Lang): string {
  const p = PATH[page];
  return lang === "en" ? (p === "/" ? "/en" : `/en${p}`) : p;
}

export function pageMeta(page: Page, lang: Lang): Metadata {
  const t = TEXT[page][lang];
  return {
    title:       { absolute: t.title },
    description: t.description,
    keywords:    t.keywords,
    alternates:  {
      canonical: url(page, lang),
      languages: { km: url(page, "km"), en: url(page, "en"), "x-default": url(page, "km") },
    },
    openGraph: {
      type:            "website",
      siteName:        "eRoxii",
      title:           t.title,
      description:     t.description,
      url:             url(page, lang),
      locale:          lang === "km" ? "km_KH" : "en_US",
      alternateLocale: [lang === "km" ? "en_US" : "km_KH"],
      images:          [{ url: OG[page], width: 1200, height: 630, alt: t.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [OG[page]] },
  };
}

// Structured data for search results: the company on every page, and the product on its page.
export function jsonLd(page: Page, lang: Lang) {
  const t   = TEXT[page][lang];
  const org = {
    "@type":        "Organization",
    "@id":          `${SITE}/#org`,
    name:           "eRoxii",
    alternateName:  ["ElectRobonics Matrix and Innovative Integration", "អ៊ីរ៉ុកស៊ី"],
    url:            `${SITE}/`,
    logo:           `${SITE}/logo.png`,
    image:          `${SITE}/og/home.jpg`,
    description:    TEXT.home[lang].description,
    address:        { "@type": "PostalAddress", addressLocality: "Phnom Penh", addressCountry: "KH" },
    areaServed:     { "@type": "Country", name: "Cambodia" },
    contactPoint:   [{
      "@type": "ContactPoint", contactType: "sales", telephone: "+855-97-859-6749",
      email: "din.sokheng08@gmail.com", areaServed: "KH", availableLanguage: ["km", "en"],
    }],
  };
  const site = { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "eRoxii", inLanguage: ["km", "en"], publisher: { "@id": `${SITE}/#org` } };
  const graph: object[] = [org, site];
  if (page !== "home") {
    graph.push({
      "@type":       "Service",
      name:          t.title.split(" | ")[0],
      description:   t.description,
      url:           `${SITE}${url(page, lang)}`,
      provider:      { "@id": `${SITE}/#org` },
      areaServed:    { "@type": "Country", name: "Cambodia" },
      serviceType:   page === "parking" ? "Smart parking system" : page === "truck" ? "Construction site truck monitoring" : "Solar power monitoring",
      inLanguage:    lang,
      image:         `${SITE}${OG[page]}`,
    });
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "eRoxii", item: `${SITE}${url("home", lang)}` },
        { "@type": "ListItem", position: 2, name: t.title.split(" | ")[0], item: `${SITE}${url(page, lang)}` },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
