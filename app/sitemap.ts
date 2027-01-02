import type { MetadataRoute } from "next";
import { getAllCaseStudies, workPath } from "@/lib/caseStudies";
import { serviceCategories } from "@/lib/services";
import { LOCAL_PAGES } from "@/lib/cities";
import { NICHES } from "@/lib/readySites";
import { bothLanguages } from "@/lib/share";

/** Add new public pages here so search engines can find them. */
const PAGES = [
  "/",
  "/about",
  "/services",
  "/case-studies",
  "/pricing",
  "/contact",
  "/our-products",
  "/buy",
  "/sidpin-ai",
  "/qatar/tourism-website-development",
  "/hotel-video-production-rishikesh",
  "/cafe-reels-rishikesh",
  "/solar-enquiries",
  "/ngo-website-design",
  "/website-builder",
  "/website-cost-in-india",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
  "/shipping-delivery-policy",
  "/fair-usage-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...PAGES,
    ...NICHES.map((niche) => niche.path),
    ...LOCAL_PAGES.map((page) => page.path),
    // The services we list on /services. The others stay open, but Google should spend its time on these first.
    ...serviceCategories.filter((category) => !category.hidden).flatMap((category) => category.services).map((s) => `/services/${s.slug}`),
    ...getAllCaseStudies().map(workPath),
  ];
  return paths.flatMap((path) => {
    const { languages } = bothLanguages(path);
    return [languages.en, languages.ar].map((url) => ({ url, alternates: { languages } }));
  });
}
