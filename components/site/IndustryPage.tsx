import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import Films from "@/components/site/Films";
import type { Film } from "@/lib/films";
import OfferBand from "@/components/site/OfferBand";
import { BODY, CallToAction, H2, HEAD, Points, Questions, Rows, Split, TextLink, WRAP, type Point, type Question, type Row } from "@/components/site/Parts";
import { START_PROJECT_URL } from "@/lib/offer";

/** Page about one kind of client. Use only real work and advice the reader can act on. */
export type Industry = {
  path: string;
  description: string;
  /** Landscape picture in /public/journey. */
  scene: "himalaya" | "ganga" | "desert" | "gulf";
  title: string;
  text: string;
  work: { href: string; image: string; alt: string; name: string; what: string }[];
  /** Films that play on the page. */
  films?: Film[];
  services: { title: string; text: string; rows: Row[] };
  advice: { title: string; text: string; items: Point[] };
  questions: Question[];
};

export default function IndustryPage({ page }: { page: Industry }) {
  return (
    <>
      <Navbar />
      <ServiceJsonLd name={page.title} description={page.description} path={page.path} areas={["Rishikesh", "Uttarakhand", "India", "United Arab Emirates", "Qatar"]} />
      <BreadcrumbJsonLd trail={[[page.title, page.path]]} />
      <main className="bg-bg text-fg" style={BODY}>
        <section className="relative isolate overflow-hidden bg-[#0d1738] text-white">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={`/journey/${page.scene}-tall.webp`} />
            { }
            <img src={`/journey/${page.scene}.webp`} alt="" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          </picture>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,14,38,0.62),rgba(8,14,38,0.3)_50%,rgba(8,14,38,0.05)_80%)]" />
          <div className="mx-auto flex min-h-[min(860px,92svh)] max-w-[1400px] flex-col justify-center px-6 pb-20 pt-36 md:px-10">
            <h1 className="max-w-[13ch] text-balance font-semibold leading-[1] tracking-[-0.035em]" style={{ ...HEAD, fontSize: "clamp(40px, 6.2vw, 100px)" }}>{page.title}</h1>
            <p className="mt-7 max-w-[46ch] text-[18px] leading-relaxed text-white/90 md:text-[21px]">{page.text}</p>
            <a href={START_PROJECT_URL} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex min-h-[56px] w-fit items-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#0d1738] transition-colors duration-200 hover:bg-[#eef2ff]">Start a project</a>
          </div>
        </section>

        <section className={`${WRAP} py-20 md:py-28`} aria-labelledby="work">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="work" className={H2} style={HEAD}>Work we have done</h2>
            <TextLink href="/case-studies">See all our work</TextLink>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:mt-14 md:grid-cols-2">
            {page.work.map((w) => (
              <li key={w.href}>
                <Link href={w.href} className="group block">
                  <span className="block overflow-hidden rounded-[24px] border border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={w.image} alt={w.alt} width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  </span>
                  <span className="mt-5 block text-[26px] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-200 group-hover:text-brand" style={HEAD}>{w.name}</span>
                  <span className="mt-1 block text-[17px] text-fg-2">{w.what}</span>
                </Link>
              </li>
            ))}
          </ul>
          {page.films && (
            <>
              <h3 className="mt-16 text-[26px] font-semibold leading-tight tracking-[-0.02em] md:mt-24" style={HEAD}>Films we made</h3>
              <Films films={page.films} className="mt-8" />
            </>
          )}
        </section>

        <Split tint title={page.services.title} text={page.services.text}>
          <Rows rows={page.services.rows} />
        </Split>
        <Split title={page.advice.title} text={page.advice.text}>
          <Points items={page.advice.items} numbered />
        </Split>
        <OfferBand>
          <Link href="/pricing" className="inline-flex min-h-[56px] items-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#1f2db8] transition-colors duration-200 hover:bg-[#eef2ff]">See every price</Link>
        </OfferBand>
        <Split title="Questions people ask">
          <Questions items={page.questions} />
        </Split>
        <CallToAction title="Tell us about your place" text="Send the name, the city and what you want more of. We look at your website, Instagram and Google listing first, and tell you honestly where to begin." href={START_PROJECT_URL} label="Message us on WhatsApp" />
      </main>
      <Footer />
    </>
  );
}
