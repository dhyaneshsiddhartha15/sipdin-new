import type { Metadata } from "next";
import { preload } from "react-dom";
import Shell from "@/components/layout/Shell";
import { SITE_URL } from "@/lib/site";
import "../fonts.css";
import "../globals.css";

/** Needed for the first words on every page. */
const FIRST_FONTS = ["/fonts/hanken-grotesk-latin.woff2", "/fonts/inter-latin.woff2"];

/** Shown when a page without a picture of its own is shared. */
const PICTURE = {
  url: "/opengraph-image.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Sidpin Digital: video and marketing that bring enquiries. Haridwar, Rishikesh, Dehradun",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Digital Agency in Rishikesh & Haridwar | Sidpin Digital",
  description:
    "Digital marketing, website design and films for hotels, yoga schools, shops and brands in Rishikesh, Haridwar and Dehradun. 5.0 on Google.",
  openGraph: { siteName: "Sidpin Digital", type: "website", locale: "en_IN", images: [PICTURE] },
  twitter: { card: "summary_large_image" },
  verification: {
    other: {
      "facebook-domain-verification": "qcxm2f0wjta3t5s0hw8n53dumc7tvn",
    },
  },
};

/** The English website. The Arabic one is in app/ar. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  for (const font of FIRST_FONTS) preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <Shell lang="en">{children}</Shell>;
}
