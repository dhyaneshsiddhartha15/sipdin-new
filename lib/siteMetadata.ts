import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

/** Shown when a page without a picture of its own is shared. */
const PICTURE = {
  url: "/opengraph-image.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Sidpin Digital: video and marketing that bring enquiries. Haridwar, Rishikesh, Dehradun",
};

/** What every page shares in search and in messages. Kept out of the layouts: one that imports the other would also load its fonts. */
export const siteMetadata: Metadata = {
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
