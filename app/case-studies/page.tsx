import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FilmPlayer from "@/components/home/FilmPlayer";
import { BODY, CallToAction, H2, HEAD, PageHead, Rows, Split, WRAP, type Row } from "@/components/site/Parts";
import { getAllRecentWork } from "@/lib/recentWork";
import { VIDEO_CHECK_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work: Films, Social Media and Websites | Sidpin Digital",
  description:
    "Films for Raga on the Ganges, social media for yoga schools and shops, and websites for Dohabus, Rudradharma, Camera Market Dehradun and more.",
  alternates: { canonical: "/case-studies" },
};

const FILMS = [
  { id: "5jEn7CBPMf0", image: "/film/raga-valley.webp", alt: "The Ganga running through a valley near Rishikesh", title: "Raga on the Ganges, resort film", note: "1 minute 9 seconds" },
  { id: "C_1qnbg2_0w", image: "/film/raga-steps.webp", alt: "Three people meditating on stone steps beside the Ganga", title: "Raga on the Ganges, rooms and gardens", note: "45 seconds" },
];

const SITES = [
  { slug: "rudradharma-spiritual-ecommerce", image: "rudradharma", name: "Rudradharma", what: "Online store for a Rudraksha shop, with product photos and Meta ads" },
  { slug: "dohabus-qatar-tourism-platform", image: "dohabus", name: "Dohabus, Qatar", what: "Tour booking website for a sightseeing company in Doha" },
  { slug: "camera-market-dehradun-photography-e-commerce", image: "camera-market", name: "Camera Market Dehradun", what: "Online store for a camera shop in Dehradun" },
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
  const social: Row[] = getAllRecentWork().map((w) => ({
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

        <section className={`${WRAP} pb-16 md:pb-24`} aria-labelledby="films">
          <h2 id="films" className={H2} style={HEAD}>Films</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {FILMS.map((f) => (
              <FilmPlayer key={f.id} id={f.id} title={f.title} className="group block w-full text-start">
                <span className="relative block overflow-hidden rounded-[24px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.image} alt={f.alt} width={1280} height={720} className="aspect-video w-full object-cover" />
                  <span className="absolute bottom-5 start-5 grid h-14 w-14 place-items-center rounded-full bg-white text-[#0b1226] transition-colors duration-200 group-hover:bg-[#eef2ff]">
                    <Play size={20} fill="currentColor" aria-hidden />
                  </span>
                </span>
                <span className="mt-4 block text-[20px] font-semibold leading-snug" style={HEAD}>{f.title}</span>
                <span className="mt-0.5 block text-[16px] text-fg-2">{f.note}</span>
              </FilmPlayer>
            ))}
          </div>
        </section>

        <section className="bg-surface-2" aria-labelledby="websites">
          <div className={`${WRAP} py-16 md:py-24`}>
            <h2 id="websites" className={H2} style={HEAD}>Websites and stores</h2>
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
