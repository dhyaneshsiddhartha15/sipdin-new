import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceDetail from "@/components/services/ServiceDetail";
import { getAllServices, getServiceBySlug } from "@/lib/services";
import { SERVICE_EXTRAS } from "@/lib/serviceExtras";

export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }));
}

/** One main Google search per page. Volumes were checked on 28 December 2026. Other services use their page heading. */
const SEARCH_TITLES: Record<string, string> = {
  "video-production": "Video Production in Haridwar & Rishikesh",
  "web-development": "Website Development Company, Dehradun and Haridwar",
  "social-media-management": "Social Media Marketing Packages and Management",
  "social-media-marketing": "Facebook and Instagram Ads Agency, Uttarakhand",
  ppc: "Google Ads for Hotels and Local Businesses",
  seo: "SEO Company in Dehradun, Haridwar and Rishikesh",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service | Sidpin Digital" };
  return {
    title: `${SEARCH_TITLES[slug] ?? service.heroTitle} | Sidpin Digital`,
    description: SERVICE_EXTRAS[slug]?.text ?? service.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <ServiceDetail service={service} />
      <Footer />
    </>
  );
}
