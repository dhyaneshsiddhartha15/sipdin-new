import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RudradharmaCaseStudy from "@/components/case-studies/RudradharmaCaseStudy";
import DohabusCaseStudy from "@/components/case-studies/DohabusCaseStudy";
import RITMCaseStudy from "@/components/case-studies/RITMCaseStudy";
import CameraMarketCaseStudy from "@/components/case-studies/CameraMarketCaseStudy";
import WafeeqCaseStudy from "@/components/case-studies/WafeeqCaseStudy";
import SolbitCaseStudy from "@/components/case-studies/SolbitCaseStudy";
import PremiumCaseStudy from "@/components/case-studies/PremiumCaseStudy";
import { CallToAction, Rows, Split } from "@/components/site/Parts";
import { whatsappUrl } from "@/lib/site";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/caseStudies";

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

/** Google shows about 60 letters, so these say who it was for and what we made. */
const SEARCH_TITLES: Record<string, string> = {
  "rudradharma-spiritual-ecommerce": "Rudradharma: Online Store and Ads | Sidpin Digital",
  "akhil-bhartiya-shri-shyam-akhada-parishad": "Shri Shyam Akhada Parishad Website | Sidpin Digital",
  "dohabus-qatar-tourism-platform": "Dohabus: Tour Booking Website, Qatar | Sidpin Digital",
  "anvi-partners-landing-page": "Anvi Partners: Landing Page | Sidpin Digital",
  "cro-fragrance-beauty-retailer": "Beauty Retailer: Website Improvements | Sidpin Digital",
  "ritm-hospitality-institute-website": "RITM: Hotel Management Institute Website | Sidpin Digital",
  "dharohar-dhaagon-ki-brand-identity": "धरोहर धागों की: Logo and Brand Identity | Sidpin Digital",
  "wafeeq-inclusive-digital-learning": "Wafeeq: Learning Platform in Arabic | Sidpin Digital",
  "solbit-crm-ai-business-os": "SOLBiT: Business Software | Sidpin Digital",
  "camera-market-dehradun-photography-e-commerce": "Camera Market Dehradun: Online Store | Sidpin Digital",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study | Sidpin Digital" };
  return { title: SEARCH_TITLES[slug] ?? `${study.product} Case Study | Sidpin Digital`, description: study.description, alternates: { canonical: `/case-studies/${slug}` } };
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
      <BreadcrumbJsonLd trail={[["Our work", "/case-studies"], [study.product, `/case-studies/${slug}`]]} />
      <main className="bg-bg text-fg [&_p]:max-w-[78ch]">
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
        <CallToAction
          title="Want something like this?"
          text="Tell us your business and city. We will show you how we would do it for you, what it costs and how long it takes."
          href={whatsappUrl(`Namaste Sidpin Digital, I saw your work for ${study.product} and want something like it.\nBusiness name:\nCity:`)}
          label="Message us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
