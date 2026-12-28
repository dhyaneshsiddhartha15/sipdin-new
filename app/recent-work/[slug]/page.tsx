import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RecentWorkDetail from "@/components/recent-work/RecentWorkDetail";
import { getAllRecentWork, getRecentWorkBySlug } from "@/lib/recentWork";

export function generateStaticParams() {
  return getAllRecentWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const work = getRecentWorkBySlug(slug);
  if (!work) return { title: "Recent Work | Sidpin Digital" };
  return {
    title: `${work.brand}: What We Made | Sidpin Digital`,
    description: work.intro,
    alternates: { canonical: `/recent-work/${slug}` },
  };
}

export default async function RecentWorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getRecentWorkBySlug(slug);
  if (!work) notFound();

  return (
    <>
      <Navbar />
      <BreadcrumbJsonLd trail={[["Our work", "/case-studies"], [work.brand, `/recent-work/${slug}`]]} />
      <RecentWorkDetail work={work} />
      <Footer />
    </>
  );
}
