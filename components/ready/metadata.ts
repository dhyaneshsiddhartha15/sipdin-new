import type { Metadata } from "next";
import type { City } from "@/lib/cities";
import type { Niche } from "@/lib/readySites";
import { bothLanguages, sharePicture, sharing } from "@/lib/share";
import { SITE_URL } from "@/lib/site";

export function nicheMetadata(niche: Niche): Metadata {
  return { ...niche.seo, alternates: bothLanguages(`${SITE_URL}${niche.path}`), openGraph: sharing(niche.seo, niche.path, `/share-card?design=${niche.key}`) };
}

export function cityMetadata(city: City): Metadata {
  return { ...city.seo, alternates: bothLanguages(`${SITE_URL}${city.path}`), openGraph: sharing(city.seo, city.path, sharePicture(city.share)) };
}
