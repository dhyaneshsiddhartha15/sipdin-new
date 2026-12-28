import type { MetadataRoute } from "next";
import { getAllCaseStudies } from "@/lib/caseStudies";
import { getAllRecentWork } from "@/lib/recentWork";
import { getAllServices } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

/** Add new public pages here so search engines can find them. */
const PAGES = [
  "/",
  "/about",
  "/wellness-yoga-marketing-agency",
  "/hotel-travel-marketing-agency",
  "/services",
  "/case-studies",
  "/pricing",
  "/website-development-cost-in-india",
  "/hotel-website-design",
  "/contact",
  "/sidpin-ai",
  "/digital-marketing-haridwar",
  "/digital-marketing-rishikesh",
  "/digital-marketing-dehradun",
  "/dubai-qatar-website-development",
  "/qatar/tourism-website-development",
  "/hotel-video-production-rishikesh",
  "/cafe-reels-rishikesh",
  "/solar-enquiries",
  "/sample-website",
  "/pay",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
  "/shipping-delivery-policy",
  "/fair-usage-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...PAGES,
    ...getAllServices().map((s) => `/services/${s.slug}`),
    ...getAllCaseStudies().map((c) => `/case-studies/${c.slug}`),
    ...getAllRecentWork().map((w) => `/recent-work/${w.slug}`),
  ];
  return paths.map((path) => ({ url: path === "/" ? SITE_URL : `${SITE_URL}${path}` }));
}
