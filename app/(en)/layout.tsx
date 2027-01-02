import type { Metadata } from "next";
import { preload } from "react-dom";
import Shell from "@/components/layout/Shell";
import { siteMetadata } from "@/lib/siteMetadata";
import "../fonts.css";
import "../globals.css";

/** Needed for the first words on every page. */
const FIRST_FONTS = ["/fonts/hanken-grotesk-latin.woff2", "/fonts/inter-latin.woff2"];

export const metadata: Metadata = siteMetadata;

/** The English website. The Arabic one is in app/ar. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  for (const font of FIRST_FONTS) preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <Shell lang="en">{children}</Shell>;
}
