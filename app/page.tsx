import type { Metadata } from "next";
import { Gloock } from "next/font/google";
import WebHomePage from "@/components/live/WebHomePage";

/** Serif for the hotel and yoga samples on the homepage. */
const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" });

export const metadata: Metadata = {
  title: "Websites, Ads and CRM for Growing Businesses | Sidpin Digital",
  description:
    "Type your business name and see a sample of your website. Sidpin Digital builds websites and online stores, runs Meta and Google ads, and follows up every enquiry with Sidpin CRM. Haridwar, Dehradun, Dubai and Qatar.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Type your name. See your website.",
    description: "Websites, ads and Sidpin CRM for growing businesses.",
    url: "/",
    siteName: "Sidpin Digital",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/share-home.jpg", width: 1200, height: 630, alt: "A sample hotel website made on the Sidpin Digital homepage" }],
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
