import type { Metadata } from "next";
import { Gloock } from "next/font/google";
import WebHomePage from "@/components/live/WebHomePage";

/** Serif for the hotel and yoga samples. */
const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" });

/**
 * The visitor types a business name and sees a sample website.
 * The sales team can send /sample-website?type=hotel&name=Ganga+View to an owner.
 */
export const metadata: Metadata = {
  title: "See a Sample of Your Website | Sidpin Digital",
  description: "Type your business name and see a sample website for your hotel, cafe, yoga school, clinic, shop or tour company in seconds.",
  alternates: { canonical: "/sample-website" },
  openGraph: {
    title: "Type your name. See your website.",
    description: "A sample website for your business, in seconds. By Sidpin Digital.",
    url: "/sample-website",
    siteName: "Sidpin Digital",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/share-home.jpg", width: 1200, height: 630, alt: "A sample hotel website made on the Sidpin Digital website" }],
  },
  twitter: { card: "summary_large_image", images: ["/share-home.jpg"] },
};

export default function Page() {
  return (
    <div className={gloock.variable}>
      <WebHomePage />
    </div>
  );
}
