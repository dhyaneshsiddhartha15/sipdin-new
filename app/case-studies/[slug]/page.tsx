import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WorkStory from "@/components/work/WorkStory";
import { getAllCaseStudies, getCaseStudy, workPath } from "@/lib/caseStudies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudies().filter((study) => study.base === "case-studies").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy("case-studies", (await params).slug);
  if (!study) return { title: "Our work | Sidpin Digital" };
  const image = study.picture?.src ?? study.film?.image;
  return {
    title: study.seo.title,
    description: study.seo.description,
    alternates: { canonical: workPath(study) },
    openGraph: { title: study.seo.title, description: study.seo.description, url: workPath(study), ...(image ? { images: [image] } : {}) },
  };
}

export default async function WorkPage({ params }: Props) {
  const study = getCaseStudy("case-studies", (await params).slug);
  if (!study) notFound();
  return (
    <>
      <Navbar />
      <WorkStory study={study} />
      <Footer />
    </>
  );
}
