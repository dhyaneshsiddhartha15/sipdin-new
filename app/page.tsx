import type { Metadata } from "next";
import CompanyHome from "@/components/journey/CompanyHome";

const TITLE = "Sidpin Digital | Wellness and Travel Marketing Agency, Rishikesh";
const DESCRIPTION =
  "Websites, films, ads and social media for yoga schools, retreats, hotels, resorts and tour companies. A team of 15 in Rishikesh, with clients across India and in Qatar.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "We build wellness and travel brands.",
    description: DESCRIPTION,
    url: "/",
    siteName: "Sidpin Digital",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Sidpin Digital: we build wellness and travel brands" }],
  },
  twitter: { card: "summary_large_image", images: ["/share.jpg"] },
};

export default function Page() {
  return <CompanyHome />;
}
