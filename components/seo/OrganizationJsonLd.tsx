import { GOOGLE_REVIEWS_URL, SITE_URL, UDYAM_NUMBER } from "@/lib/site";

/** Business details for search engines. Keep in step with the Google Business Profile. */
const DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Sidpin Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}/share.jpg`,
  description: "Sidpin Digital builds wellness and travel brands: websites, films, social media and ads for yoga schools, retreats, hotels, resorts and tour companies.",
  slogan: "From Vision to Success",
  knowsAbout: ["Yoga and wellness marketing", "Hotel marketing", "Travel and tourism marketing", "Website development", "Film production", "Social media marketing", "Google and Meta ads", "Search engine optimisation"],
  numberOfEmployees: { "@type": "QuantitativeValue", value: 15 },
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

/** The name Google shows above the page address. */
const WEBSITE = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Sidpin Digital", url: SITE_URL, publisher: { "@id": `${SITE_URL}/#organization` } };

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([DATA, WEBSITE]).replace(/</g, "\\u003c") }}
    />
  );
}
