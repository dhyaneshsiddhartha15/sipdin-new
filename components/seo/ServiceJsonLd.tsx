import { t, to } from "#i18n";
import { SITE_URL } from "@/lib/site";

/** Tells search engines what a page offers, where and from which price. Only what the page itself says. */
export default function ServiceJsonLd({ name, description, path, from, area = t("India") }: { name: string; description: string; path: string; from?: number; area?: string | string[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${to(path)}`,
    areaServed: area,
    provider: { "@id": `${SITE_URL}/#organization` },
    ...(from ? { offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: from, availability: "https://schema.org/InStock" } } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
