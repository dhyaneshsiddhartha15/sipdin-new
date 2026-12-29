import { HOURS_FOR_SEARCH } from "@/lib/office";
import { REVIEWS_URL } from "@/lib/reviews";
import { SITE_URL } from "@/lib/site";

/** Business details for search engines. Keep in step with the Google Business Profile. */
const OFFICE = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Sidpin Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  slogan: "From Vision to Success",
  telephone: "+917453869244",
  email: "sidpindigital@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1st Floor, Birla Farm, Miyawalai Dharamshala",
    addressLocality: "Haripur Kalan",
    addressRegion: "Uttarakhand",
    postalCode: "249205",
    addressCountry: "IN",
  },
  hasMap: REVIEWS_URL,
  openingHoursSpecification: HOURS_FOR_SEARCH,
  priceRange: "₹₹",
  founder: ["Gautam", "Preeti", "Anand Siddhartha"].map((name) => ({ "@type": "Person", name })),
  knowsAbout: ["Digital marketing", "Website design", "Video production", "Social media management", "Google Ads", "Search engine optimisation", "Branding", "CRM software"],
  areaServed: ["Rishikesh", "Haridwar", "Dehradun", "Uttarakhand", "India", "Qatar", "United Arab Emirates"],
  sameAs: [
    "https://www.instagram.com/sidpindigital/",
    "https://www.linkedin.com/company/sidpindigital",
    "https://www.facebook.com/p/SidPin-Digital-Ads-Branding-61569971203136/",
  ],
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Sidpin Digital",
  alternateName: "Sidpin",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const DATA = { "@context": "https://schema.org", "@graph": [OFFICE, WEBSITE] };

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replace(/</g, "\\u003c") }}
    />
  );
}
