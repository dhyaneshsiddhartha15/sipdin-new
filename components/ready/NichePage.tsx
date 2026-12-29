/** NichePage — one page per kind of business: see your website, why it works, three ways to get it, our work, questions. */

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import Faq from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import ReviewStrip from "@/components/shared/ReviewStrip";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import StudyCard from "@/components/work/StudyCard";
import { getCaseStudy } from "@/lib/caseStudies";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { READY, READY_FAQ, type Niche } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";
import HowReady from "./HowReady";
import TryDesign from "./TryDesign";

const CARD = "flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8";
const LIST = "mb-7 mt-5 space-y-3 border-t border-line pt-5 text-[17px] leading-snug text-fg";

export default function NichePage({ niche }: { niche: Niche }) {
  const ask = (what: string) => buildEnquiry(`Namaste Sidpin Digital, I need a website for my business (${niche.name.toLowerCase()}).`, { "I am interested in": what, "Name and city": " " }).chat;
  return (
    <>
      <Navbar />
      <ServiceJsonLd name={`${niche.name}: website design`} description={niche.seo.description} path={niche.path} from={READY.onePage} />
      <main dir="ltr" lang="en">
        <section className="bg-bg pb-[64px] pt-[124px] md:pb-[120px] md:pt-[164px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[860px] text-fg`} style={HEAD}>
              {niche.title}
            </h1>
            <p className="mt-4 max-w-[680px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {niche.intro}
            </p>
            <div className="mt-8 md:mt-12">
              <TryDesign design={niche.key} kind={niche.name} yours={niche.yours} />
            </div>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {niche.reasons.title}
            </h2>
            <dl className="mt-6 border-t border-line lg:mt-2">
              {niche.reasons.rows.map((row) => (
                <div key={row.title} className="border-b border-line py-5">
                  <dt className="text-[22px] font-semibold leading-tight text-fg md:text-[25px]" style={HEAD}>
                    {row.title}
                  </dt>
                  <dd className="mt-2 text-[17px] leading-relaxed text-fg-2 md:text-[18px]" style={BODY}>
                    {row.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="prices" className={`scroll-mt-16 bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              Three ways to get it
            </h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              Start small if you are new. If you move up within a year, we take what you paid off the bigger price.
            </p>
            <ul className="mt-7 grid gap-5 md:mt-10 lg:grid-cols-3">
              <li className={CARD}>
                <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>This design, one page</h3>
                <p className="mt-3 text-[44px] font-semibold leading-none tracking-tight text-fg" style={HEAD}>{rupees(READY.onePage)}</p>
                <p className="mt-2 text-[16px] text-fg-2" style={BODY}>Then {rupees(READY.onePageYear)} a year from the second year</p>
                <ul className={LIST} style={BODY}>
                  <li>Your name, colours, prices and up to 12 photos</li>
                  <li>WhatsApp, call and Google Maps buttons</li>
                  <li>Hosting for the first year</li>
                  <li>Ready 3 working days after we have your photos and text</li>
                </ul>
                <Link href="/buy/ready-one-page" className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`} style={HEAD}>
                  See everything included
                </Link>
              </li>
              <li className={`${CARD} border-2 !border-[#2A3CE8]`}>
                <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>This design, up to 5 pages</h3>
                <p className="mt-3 text-[44px] font-semibold leading-none tracking-tight text-fg" style={HEAD}>{rupees(READY.full)}</p>
                <p className="mt-2 text-[16px] text-fg-2" style={BODY}>Then {rupees(READY.fullYear)} a year from the second year</p>
                <ul className={LIST} style={BODY}>
                  <li>Everything in one page, with room for 40 photos</li>
                  <li>Your own .in address for the first year</li>
                  <li>An enquiry form, and Google search setup</li>
                  <li>Ready 7 working days after we have your photos and text</li>
                </ul>
                <Link href="/buy/ready-full-website" className={`${BUTTON} ${BLUE} mt-auto w-full`} style={HEAD}>
                  See everything included
                </Link>
              </li>
              <li className={CARD}>
                <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>Made only for you</h3>
                <p className="mt-3 text-[44px] font-semibold leading-none tracking-tight text-fg" style={HEAD}>{planPrice("website", 1)}</p>
                <p className="mt-2 text-[16px] text-fg-2" style={BODY}>Or a smaller one from {planPrice("website", 0)}</p>
                <ul className={LIST} style={BODY}>
                  <li>A design nobody else has, up to 15 pages</li>
                  {niche.bigger.slice(0, 2).map((line) => <li key={line}>{line}, if you need it</li>)}
                  <li>We help with the words, and work on your place in Google</li>
                </ul>
                <a href={ask("A website made only for me")} target="_blank" rel="noopener noreferrer" className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`} style={HEAD}>
                  Talk to us first
                </a>
              </li>
            </ul>

            <div className="mt-12 md:mt-20 lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-fg md:text-[36px]" style={HEAD}>
                Already use WordPress or Shopify?
              </h2>
              <ul className="mt-4 border-t border-line text-[18px] text-fg lg:mt-1" style={BODY}>
                {[
                  { what: "This design on WordPress", why: "You change text, prices and photos yourself", price: `From ${rupees(READY.wordpress)}`, chat: "This design on WordPress" },
                  { what: "A small Shopify shop", why: "Up to 15 products, with online payment. Shopify's monthly fee is extra", price: `From ${rupees(READY.shopify)}`, chat: "A small Shopify shop" },
                  { what: "Another platform", why: "Send us the link. We tell you if it works there", price: "Ask", chat: "This design on another platform" },
                ].map((row) => (
                  <li key={row.what} className="border-b border-line">
                    <a href={ask(row.chat)} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5">
                      <span>
                        <span className="block font-semibold group-hover:underline group-hover:underline-offset-4">{row.what}</span>
                        <span className="mt-0.5 block text-[16px] leading-snug text-fg-2">{row.why}</span>
                      </span>
                      <span className="whitespace-nowrap text-[18px] font-semibold">{row.price}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <HowReady />

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              When the ready design is not enough
            </h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              We would rather say it now than after you pay. Choose the website made for you if you need any of these.
            </p>
            <ul className="mt-6 grid border-t border-line text-[19px] text-fg md:mt-9 md:grid-cols-2 md:gap-x-12" style={BODY}>
              {niche.bigger.map((line) => (
                <li key={line} className="border-b border-line py-4">{line}</li>
              ))}
            </ul>
            {niche.also && (
              <p className="mt-8 max-w-[760px] text-[18px] leading-relaxed text-fg" style={BODY}>
                {niche.also.text}{" "}
                <Link href={niche.also.href} className={`inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4 ${LINK}`}>
                  {niche.also.label}
                </Link>
              </p>
            )}
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {niche.workTitle}
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-9 md:grid-cols-3 md:gap-8">
              {niche.work.map(([base, slug]) => getCaseStudy(base, slug)).map((study) => study && (
                <li key={study.slug} className="max-md:last:hidden">
                  <StudyCard study={study} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ReviewStrip />

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className={`${H2} text-fg`} style={HEAD}>
                Before you decide
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={[...(niche.faq ?? []), ...READY_FAQ]} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title="Shall we do it for you?" text="Send us the name of your business. We send back a link to the website with your name on it. You pay only if you like it." message={`Namaste Sidpin Digital, please show me my website (${niche.name.toLowerCase()}).\nName of my business: \nCity: `} />
              <Link href="/ready-websites" className={`mt-5 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                Designs for other businesses
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
