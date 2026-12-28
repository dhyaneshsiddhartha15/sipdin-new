import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceDetail from "@/components/services/ServiceDetail";
import {
  getAllServices,
  getServiceBySlug,
  getCategoryForService,
} from "@/lib/services";

export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }));
}

/** Search titles that name the area we serve. Other services use their page heading. */
const SEARCH_TITLES: Record<string, string> = {
  "video-production": "Video Production in Haridwar & Rishikesh",
  "web-development": "Website Design & Development in Haridwar",
  "social-media-management": "Social Media Management in Haridwar",
  ppc: "Google & Meta Ads in Haridwar",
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
    description: service.description,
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
  const category = getCategoryForService(slug);

  if (!service || !category) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <ServiceDetail service={service} category={category} />
      <Footer />
    </>
  );
}
