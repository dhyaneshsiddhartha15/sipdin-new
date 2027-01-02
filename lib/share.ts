import type { Metadata } from "next";
import { pathIn, plainPath } from "@/i18n/core";
import { SITE_URL } from "@/lib/site";

/** The picture people see when a page is sent on WhatsApp. Files in /share are JPEGs of 1200 × 630, made from the picture of the same name. */
export const sharePicture = (src?: string) => (src ? `/share/${src.split("/").pop()!.replace(/\.\w+$/, "")}.jpg` : "/opengraph-image.png");

/** Everything an address shows when it is shared. A page that sets openGraph replaces the site's own, so all fields are here. */
export function sharing({ title, description }: { title: string; description: string }, path: string, image?: string): NonNullable<Metadata["openGraph"]> {
  return {
    title,
    description,
    url: `${SITE_URL}${path}`,
    siteName: "Sidpin Digital",
    type: "website",
    locale: "en_IN",
    images: [{ url: image ?? "/opengraph-image.png", width: 1200, height: 630 }],
  };
}

/** The same page in English and Arabic, for search engines. Visitors with another language get English. */
export function bothLanguages(url: string) {
  const plain = plainPath(url.replace(SITE_URL, "") || "/");
  const english = plain === "/" ? SITE_URL : `${SITE_URL}${plain}`;
  return { canonical: url, languages: { en: english, ar: `${SITE_URL}${pathIn("ar", plain)}`, "x-default": english } };
}
