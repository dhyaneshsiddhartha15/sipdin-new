import { GOOGLE_REVIEWS_URL, SITE_URL, UDYAM_NUMBER } from "@/lib/site";

/** Business details for search engines. Keep in step with the Google Business Profile. */
const DATA = {
  "@context": "https://schema.org",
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
  areaServed: ["Haridwar", "Rishikesh", "Dehradun", "Uttarakhand", "India", "United Arab Emirates", "Qatar"],
  foundingDate: "2023-10",
  founder: ["Gautam", "Preeti", "Anand Siddhartha"].map((name) => ({ "@type": "Person", name })),
  identifier: { "@type": "PropertyValue", propertyID: "Udyam Registration Number (MSME, Government of India)", value: UDYAM_NUMBER },
  hasMap: GOOGLE_REVIEWS_URL,
  sameAs: ["https://www.instagram.com/sidpindigital/"],
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replace(/</g, "\\u003c") }}
    />
  );
}
