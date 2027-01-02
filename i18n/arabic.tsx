import type { Metadata } from "next";
import type { ReactNode } from "react";
import { speakArabic, t } from "#i18n";
import { bothLanguages } from "@/lib/share";
import { SITE_URL } from "@/lib/site";
import { pathIn } from "./core";

/** Turns an English page into its Arabic one. Every page in app/ar is made with these two helpers. */

export function arabicPage<Props>(Page: (props: Props) => ReactNode | Promise<ReactNode>) {
  return function ArabicPage(props: Props) {
    speakArabic();
    return Page(props);
  };
}

type Source<Props> = { metadata?: Metadata; generateMetadata?: (props: Props) => Metadata | Promise<Metadata> };

const arabicAddress = (url: string) => `${SITE_URL}${pathIn("ar", url.replace(SITE_URL, "") || "/")}`;

/** Title, description and sharing text in Arabic, with the Arabic address and a link to the English page. */
export function arabicMetadata<Props>(page: Source<Props>) {
  return async (props: Props): Promise<Metadata> => {
    speakArabic();
    const english = page.metadata ?? (await page.generateMetadata?.(props)) ?? {};
    const { alternates, openGraph, ...rest } = english;
    const canonical = typeof alternates?.canonical === "string" ? alternates.canonical : undefined;
    return {
      ...t(rest),
      ...(openGraph && { openGraph: { ...t(openGraph), locale: "ar", ...(typeof openGraph.url === "string" && { url: arabicAddress(openGraph.url) }) } }),
      ...(canonical && { alternates: { ...bothLanguages(canonical), canonical: arabicAddress(canonical) } }),
    };
  };
}

