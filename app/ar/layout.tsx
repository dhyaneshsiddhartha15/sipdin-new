import type { Metadata } from "next";
import { preload } from "react-dom";
import { speakArabic } from "#i18n";
import Shell from "@/components/layout/Shell";
import { arabicMetadata } from "@/i18n/arabic";
import ArabicProvider from "@/i18n/ArabicProvider";
import { siteMetadata as english } from "@/lib/siteMetadata";
import "./fonts.css";
import "../globals.css";
import "./arabic.css";

/** Needed for the first words on every page. */
const FIRST_FONTS = ["/fonts/plex-arabic-400.woff2", "/fonts/plex-arabic-600.woff2"];

const words = arabicMetadata({ metadata: english });

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await words({})), metadataBase: english.metadataBase, verification: english.verification };
}

/** The Arabic website: the pages of app/(en), in Arabic and from right to left. */
export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  speakArabic();
  for (const font of FIRST_FONTS) preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <ArabicProvider>
      <Shell lang="ar">{children}</Shell>
    </ArabicProvider>
  );
}
