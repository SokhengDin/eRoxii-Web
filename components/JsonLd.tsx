import type { Lang } from "@/lib/i18n";
import { jsonLd, type Page } from "@/lib/seo";

// Structured data, rendered on the server so search engines read it with the page.
export function JsonLd({ page, lang }: { page: Page; lang: Lang }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page, lang)) }} />;
}
