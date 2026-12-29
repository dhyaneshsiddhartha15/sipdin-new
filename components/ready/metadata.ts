import type { Metadata } from "next";
import type { Niche } from "@/lib/readySites";

export function nicheMetadata(niche: Niche): Metadata {
  const { title, description } = niche.seo;
  const url = `https://www.sidpin.digital${niche.path}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}
