import Link from "next/link";
import { Play } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FilmPlayer from "@/components/home/FilmPlayer";
import { BODY, H2, HEAD, MsmeNote, Rows, TextLink, WRAP, type Row } from "@/components/site/Parts";
import { CRM_URL, GOOGLE_REVIEWS_URL } from "@/lib/site";
import { DemoProvider } from "./DemoContext";
import FinalCall from "./FinalCall";
import LiveHero from "./LiveHero";
import Story from "./Story";

/**
 * Homepage. Websites lead, ads and Sidpin CRM keep them working, films set them apart.
 * The visitor types a business name and the whole page talks about that business.
 */

const SITES = [
  { href: "/case-studies/rudradharma-spiritual-ecommerce", image: "rudradharma", name: "Rudradharma", what: "Online store and Meta ads, Haridwar" },
  { href: "/case-studies/dohabus-qatar-tourism-platform", image: "dohabus", name: "Dohabus", what: "Tour booking website, Doha, Qatar" },
  { href: "/case-studies/camera-market-dehradun-photography-e-commerce", image: "camera-market", name: "Camera Market", what: "Online store, Dehradun" },
  { href: "/case-studies/wafeeq-inclusive-digital-learning", image: "wafeeq", name: "Wafeeq", what: "Learning platform in Arabic and English" },
  { href: "/case-studies/ritm-hospitality-institute-website", image: "ritm", name: "RITM", what: "Hotel management institute, Dehradun" },
  { href: "/case-studies/akhil-bhartiya-shri-shyam-akhada-parishad", image: "shri-shyam", name: "Shri Shyam Akhada Parishad", what: "Spiritual organisation, Haridwar" },
  { href: "/case-studies/solbit-crm-ai-business-os", image: "solbit", name: "SOLBiT", what: "Website and business software" },
];

/** Lines the row of websites up with the heading above it, on any screen. */
const EDGE = { paddingInline: "max(24px, calc((100vw - 1200px) / 2))", scrollPaddingInline: "max(24px, calc((100vw - 1200px) / 2))" };

const PRICES: Row[] = [
  { name: "Business website", what: "Up to 6 pages, with WhatsApp and Google Maps", price: "From ₹15,000", href: "/pricing#websites" },
  { name: "Online store", what: "Your products, online payment and delivery set up", price: "From ₹35,000", href: "/services/ecommerce-development" },
  { name: "Website for Dubai or Qatar", what: "In English, or in English and Arabic", price: "From AED 2,499", href: "/dubai-qatar-website-development" },
  { name: "Ads on Meta or Google", what: "We make them, run them and report every week", price: "₹18,000 a month, plus ad budget", href: "/services/social-media-marketing" },
  { name: "Sidpin CRM", what: "Enquiries, bookings, bills and follow-ups in one app", price: "Free, then from ₹999 a month", href: CRM_URL },
  { name: "Films and photos", what: "For your website, your ads and your Instagram", price: "From ₹18,000", href: "/hotel-video-production-rishikesh" },
];

const FOUNDERS = [
  { name: "Gautam", role: "Marketing and ads" },
  { name: "Preeti", role: "Social media and operations" },
  { name: "Anand", role: "Films and creative direction" },
];

export default function WebHomePage() {
  return (
    <DemoProvider>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <LiveHero />
        {/* Not translated yet, so it keeps its own direction when the visitor picks Arabic. */}
        <div dir="ltr" lang="en">
        <Story />

        {/* Real websites */}
        <section id="work" className="scroll-mt-24 py-20 md:py-32" aria-labelledby="work-title">
          <div className={`${WRAP} flex flex-wrap items-end justify-between gap-6`}>
            <h2 id="work-title" className={`${H2} max-w-[14ch] md:!text-[72px] md:!leading-[1]`} style={HEAD}>That was a sample. These are real.</h2>
            <TextLink href="/case-studies">See all our work</TextLink>
          </div>
          <ul tabIndex={0} aria-label="Websites we have built" className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:gap-8" style={EDGE}>
            {SITES.map((w) => (
              <li key={w.href} className="w-[84vw] max-w-[820px] shrink-0 snap-start">
                <Link href={w.href} className="group block">
                  <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/work/sites/${w.image}.webp`} alt={`Home page of the ${w.name} website`} width={1120} height={630} loading="lazy" className="aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none" />
                  </span>
                  <span className="mt-5 block text-[26px] font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-brand" style={HEAD}>{w.name}</span>
                  <span className="mt-0.5 block text-[17px] text-fg-2">{w.what}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* The camera */}
        <section className="relative isolate overflow-hidden bg-[#06191c] text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/film/raga-steps.webp" alt="Three people meditating on stone steps beside the Ganga, from our film for Raga on the Ganges" width={1280} height={720} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover object-[72%_center]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,22,25,0.88)_0%,rgba(4,22,25,0.6)_45%,rgba(4,22,25,0.05)_80%)] max-md:bg-[rgba(4,22,25,0.62)]" />
          <div className={`${WRAP} flex min-h-[620px] flex-col justify-end py-16 md:min-h-[760px] md:py-24`}>
            <h2 className={`${H2} max-w-[13ch] md:!text-[72px] md:!leading-[1]`} style={HEAD}>We also bring the camera</h2>
            <p className="mt-6 max-w-[46ch] text-[19px] leading-relaxed text-white/85">
              A website with bought photos looks like every other website. We started as filmmakers, so yours can open with your real place and your real people.
            </p>
            <FilmPlayer id="5jEn7CBPMf0" title="Raga on the Ganges, resort film" className="group mt-8 inline-flex min-h-[56px] w-fit items-center gap-4 text-[18px] font-semibold">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#0b1226] transition-colors duration-200 group-hover:bg-[#eef2ff]"><Play size={20} fill="currentColor" aria-hidden /></span>
              Watch a film we made
            </FilmPlayer>
          </div>
        </section>

        {/* Prices */}
        <section className="bg-surface-2">
          <div className={`${WRAP} grid gap-12 py-20 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div>
              <h2 className={H2} style={HEAD}>What it costs</h2>
              <p className="mt-5 max-w-[38ch] text-[17px] leading-relaxed text-fg-2">Start with one thing. You get a fixed price in writing before anything begins.</p>
              <div className="mt-3"><TextLink href="/pricing">See every price</TextLink></div>
            </div>
            <Rows rows={PRICES} />
          </div>
        </section>

        {/* Who we are */}
        <section className={`${WRAP} grid gap-12 py-20 md:py-32 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <h2 className={H2} style={HEAD}>You talk to the people who do the work</h2>
            <p className="mt-6 max-w-[48ch] text-[18px] leading-relaxed text-fg-2">
              Sidpin Digital is a small team near Haridwar, run by three founders. There is no sales team in between. When the work is paid for, the code, the domain and the logins are yours.
            </p>
            <div className="mt-3"><TextLink href="/about">Read our story</TextLink></div>
          </div>
          <div>
            <ul className="border-b border-line">
              {FOUNDERS.map((f) => (
                <li key={f.name} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-line py-6">
                  <span className="text-[28px] font-semibold tracking-[-0.02em]" style={HEAD}>{f.name}</span>
                  <span className="text-[17px] text-fg-2">{f.role}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-[17px] leading-relaxed text-fg-2">
              Rated 5.0 on Google.{" "}
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline-offset-4 hover:underline">Read the reviews</a>
            </p>
            <MsmeNote className="mt-3" />
          </div>
        </section>

        <FinalCall />
        </div>
      </main>
      <Footer />
    </DemoProvider>
  );
}
