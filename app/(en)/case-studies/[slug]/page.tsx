import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WorkStory from "@/components/work/WorkStory";
import { getAllCaseStudies, getCaseStudy, workPath } from "@/lib/caseStudies";
import { bothLanguages, sharePicture, sharing } from "@/lib/share";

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
    alternates: bothLanguages(workPath(study)),
    openGraph: sharing(study.seo, workPath(study), sharePicture(image)),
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
