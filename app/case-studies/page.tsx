import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BODY, CallToAction, H2, HEAD, PageHead, Rows, Split, WRAP, type Row } from "@/components/site/Parts";
import ClientWork from "@/components/site/ClientWork";
import { CLIENTS } from "@/lib/clients";
import Films from "@/components/site/Films";
import { HIMALAYAN_YOGI_FILMS, RAGA_FILMS } from "@/lib/films";
import { getAllRecentWork } from "@/lib/recentWork";
import { VIDEO_CHECK_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work: Films, Social Media and Websites | Sidpin Digital",
  description:
    "Films for A Himalayan Yogi, websites for Panchbhoot Yatra, AG Fitness, Rudradharma and Dohabus, and the brand of Rishikesh Pottery Studio. See the work of Sidpin Digital.",
  alternates: { canonical: "/case-studies" },
};

const SITES = [
  { slug: "dohabus-qatar-tourism-platform", image: "dohabus", name: "Dohabus, Qatar", what: "Tour booking website for a sightseeing company in Doha" },
  { slug: "ritm-hospitality-institute-website", image: "ritm", name: "RITM, Dehradun", what: "Website for a hotel management institute" },
  { slug: "akhil-bhartiya-shri-shyam-akhada-parishad", image: "shri-shyam", name: "Shri Shyam Akhada Parishad, Haridwar", what: "Website for a spiritual and social service organisation" },
  { slug: "wafeeq-inclusive-digital-learning", image: "wafeeq", name: "Wafeeq", what: "Learning platform for deaf students, in Arabic and English" },
  { slug: "solbit-crm-ai-business-os", image: "solbit", name: "SOLBiT", what: "Website and business software" },
  { slug: "anvi-partners-landing-page", image: "anvi", name: "Anvi Partners", what: "Landing page for a consulting firm" },
];

const MORE: Row[] = [
  { name: "Dharohar Dhaagon Ki", what: "Logo, colours and packaging for a women's ethnic wear shop", href: "/case-studies/dharohar-dhaagon-ki-brand-identity" },
  { name: "Online fragrance and beauty shop", what: "Five tested changes to help shoppers decide faster", href: "/case-studies/cro-fragrance-beauty-retailer" },
];

export default function CaseStudiesPage() {
  const social: Row[] = getAllRecentWork().filter((w) => w.duration).map((w) => ({
    name: w.brand,
    what: `${w.platforms.join(", ")}`,
    href: `/recent-work/${w.slug}`,
  }));

  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="Work you can watch and visit"
          text="Press play, open the websites, look at the pages. That tells you more about us than we can."
        />

        <section className={`${WRAP} pb-16 md:pb-24`} aria-label="Clients">
          <ClientWork lead={CLIENTS.himalayanYogi} clients={[CLIENTS.agFitness, CLIENTS.potteryStudio, CLIENTS.panchbhootYatra, CLIENTS.trimurti, CLIENTS.rudradharma, CLIENTS.cameraMarket]} />
        </section>

        <section className={`${WRAP} pb-16 md:pb-24`} aria-labelledby="films">
          <h2 id="films" className={H2} style={HEAD}>Films</h2>
          <Films films={[...HIMALAYAN_YOGI_FILMS, ...RAGA_FILMS]} className="mt-10" />
        </section>

        <section className="bg-surface-2" aria-labelledby="websites">
          <div className={`${WRAP} py-16 md:py-24`}>
            <h2 id="websites" className={H2} style={HEAD}>More websites</h2>
            <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {SITES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/case-studies/${s.slug}`} className="group block">
                    <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/work/sites/${s.image}.webp`} alt={`Home page of the ${s.name} website`} width={1120} height={630} loading="lazy" className="aspect-video w-full object-cover object-top" />
                    </span>
                    <span className="mt-4 block text-[20px] font-semibold leading-snug transition-colors duration-200 group-hover:text-brand" style={HEAD}>{s.name}</span>
                    <span className="mt-0.5 block text-[16px] leading-relaxed text-fg-2">{s.what}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Split title="Social media" text="Pages we have planned, filmed or posted for. Open one to see the client's own channel.">
          <Rows rows={social} />
        </Split>

        <Split tint title="Brand and shop design">
          <Rows rows={MORE} />
        </Split>

        <CallToAction
          title="Yours could be next"
          text="Send us the name of your place. We will look at what you have now and tell you what is missing. It is free."
          href={VIDEO_CHECK_URL}
          label="Message us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
