import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RudradharmaCaseStudy from "@/components/case-studies/RudradharmaCaseStudy";
import DohabusCaseStudy from "@/components/case-studies/DohabusCaseStudy";
import RITMCaseStudy from "@/components/case-studies/RITMCaseStudy";
import CameraMarketCaseStudy from "@/components/case-studies/CameraMarketCaseStudy";
import WafeeqCaseStudy from "@/components/case-studies/WafeeqCaseStudy";
import SolbitCaseStudy from "@/components/case-studies/SolbitCaseStudy";
import PremiumCaseStudy from "@/components/case-studies/PremiumCaseStudy";
import { Rows, Split } from "@/components/site/Parts";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/caseStudies";

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study | Sidpin Digital" };
  return { title: `${study.title} | Sidpin Digital`, description: study.description, alternates: { canonical: `/case-studies/${slug}` } };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const more = getAllCaseStudies().filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg">
        {/* Rudradharma, Dohabus, RITM, and Camera Market use custom layouts with Brand Identity sections, others use premium layout */}
        {slug === "rudradharma-spiritual-ecommerce" ? (
          <RudradharmaCaseStudy />
        ) : slug === "dohabus-qatar-tourism-platform" ? (
          <DohabusCaseStudy study={study} />
        ) : slug === "ritm-hospitality-institute-website" ? (
          <RITMCaseStudy study={study} />
        ) : slug === "camera-market-dehradun-photography-e-commerce" ? (
          <CameraMarketCaseStudy study={study} />
        ) : slug === "wafeeq-inclusive-digital-learning" ? (
          <WafeeqCaseStudy study={study} />
        ) : slug === "solbit-crm-ai-business-os" ? (
          <SolbitCaseStudy study={study} />
        ) : (
          <PremiumCaseStudy study={study} />
        )}

        {more.length > 0 && (
          <Split title="More work" text="Other websites and stores we have built.">
            <Rows rows={more.map((m) => ({ name: m.product, what: m.tag, href: `/case-studies/${m.slug}` }))} />
          </Split>
        )}
      </main>
      <Footer />
    </>
  );
}
