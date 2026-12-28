import { SITE_URL } from "@/lib/site";

/** Tells search engines what a page offers and where, linked to the business details. */
export default function ServiceJsonLd({ name, description, path, areas }: { name: string; description: string; path: string; areas: string[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    areaServed: areas,
    provider: { "@id": `${SITE_URL}/#organization` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
