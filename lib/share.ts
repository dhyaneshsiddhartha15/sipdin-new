import type { Metadata } from "next";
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
