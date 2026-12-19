import type { MetadataRoute } from "next";
import { getAllCaseStudies } from "@/lib/caseStudies";
import { getAllRecentWork } from "@/lib/recentWork";
import { getAllServices } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

/** Add new public pages here so search engines can find them. */
const PAGES = [
  "/",
  "/about",
  "/services",
  "/case-studies",
  "/pricing",
  "/contact",
  "/our-products",
  "/sidpin-ai",
  "/qatar/tourism-website-development",
  "/hotel-video-production-rishikesh",
  "/cafe-reels-rishikesh",
  "/solar-enquiries",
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
