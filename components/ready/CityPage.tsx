/** CityPage — websites in one city: real local work first, then what people run there, prices, how to meet us. */

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import ReviewStrip from "@/components/shared/ReviewStrip";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import StudyCard from "@/components/work/StudyCard";
import { getCaseStudy } from "@/lib/caseStudies";
import type { City } from "@/lib/cities";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { REVIEWS_URL } from "@/lib/reviews";
import { planPrice } from "@/lib/servicePrices";

export default function CityPage({ city }: { city: City }) {
  const message = `Namaste Sidpin Digital, I need a website in ${city.name}.\nName of my business: \nWhat I run: `;
  const prices = [
    { name: "Ready-made, one page", price: rupees(READY.onePage), text: "Your name, photos and prices in a finished design.", href: "/ready-websites" },
    { name: "Ready-made, up to 5 pages", price: rupees(READY.full), text: "With your own .in address and Google setup.", href: "/ready-websites" },
    { name: "Made for you, up to 6 pages", price: planPrice("website", 0), text: "A design nobody else has.", href: "/services/web-development" },
    { name: "Made for you, up to 15 pages", price: planPrice("website", 1), text: "With a blog and more work for Google.", href: "/services/web-development" },
  ];
  const questions: FaqItem[] = [
    { q: "Can we meet?", a: "Yes. Come to our office at Haripur Kalan, or we come to you. Message us first, so somebody is there." },
    { q: `Where do you work around ${city.name}?`, a: `${city.areas}. For places further away, we plan by phone and WhatsApp.` },
    { q: "Do you take the photos too?", a: "Yes. Film and photography are what we do most. A shoot is priced separately, and you know the amount before we come." },
    { q: "Can you help with our Google Maps listing?", a: "Yes. For a local business it is as important as the website: the right category, your hours, good photos and answers to reviews." },
    { q: "Will we be first on Google?", a: "Nobody can promise that. We set the website up properly, link it to your Google listing and tell you what else would help." },
  ];
  return (
    <>
      <Navbar />
      <ServiceJsonLd name={`Website design in ${city.name}`} description={city.seo.description} path={city.path} from={READY.onePage} area={city.name} />
      <main dir="ltr" lang="en">
        <section className="bg-bg pb-[56px] pt-[124px] md:pb-[88px] md:pt-[168px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[860px] text-fg`} style={HEAD}>
              {city.title}
            </h1>
            <p className="mt-4 max-w-[680px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {city.intro}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={buildEnquiry(message, {}).chat} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BLUE}`} style={HEAD}>
                Message us on WhatsApp
              </a>
              <Link href="/ready-websites" className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
                See your name on a design
              </Link>
            </div>
            <h2 className="mt-14 text-[28px] font-semibold tracking-tight text-fg md:mt-20 md:text-[36px]" style={HEAD}>
              {city.workTitle}
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-8">
              {city.work.map(([base, slug], index) => {
                const study = getCaseStudy(base, slug);
                return study && (
                  <li key={slug} className={city.work.length % 2 ? "max-md:last:hidden" : ""}>
                    <StudyCard study={study} priority={index < 2} />
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {city.kindsTitle}
            </h2>
            <ul className="mt-6 border-t border-line lg:mt-2">
              {city.kinds.map((kind) => (
                <li key={kind.title} className="border-b border-line py-5">
                  <h3 className="text-[22px] font-semibold leading-tight text-fg md:text-[25px]" style={HEAD}>
                    {kind.title}
                  </h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-fg-2 md:text-[18px]" style={BODY}>
                    {kind.text}
                  </p>
                  <Link href={kind.href} className={`inline-flex min-h-[44px] items-center text-[17px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                    {kind.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              What it costs
            </h2>
            <ul className="mt-6 border-t border-line md:mt-9">
              {prices.map((row) => (
                <li key={row.name} className="border-b border-line">
                  <Link href={row.href} className="group block py-5 md:grid md:grid-cols-[1.1fr_1.6fr_160px] md:items-baseline md:gap-8">
                    <span className="block text-[21px] font-semibold leading-tight text-fg group-hover:underline group-hover:underline-offset-4" style={HEAD}>{row.name}</span>
                    <span className="mt-1 block text-[17px] text-fg-2 md:mt-0" style={BODY}>{row.text}</span>
                    <span className="mt-2 block text-[25px] font-semibold text-fg md:mt-0 md:text-right" style={HEAD}>{row.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/website-cost-in-india" className={`mt-4 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
              Why prices differ, and what you pay every year
            </Link>
          </div>
        </section>

        <ReviewStrip />

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <div>
                <h2 className={`${H2} text-fg`} style={HEAD}>
                  Come and see us
                </h2>
                <address className="mt-4 max-w-[340px] text-[18px] not-italic leading-relaxed text-fg" style={BODY}>
                  1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Uttarakhand 249205
                </address>
                <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                  Open in Google Maps
                </a>
              </div>
              <div className="mt-8 lg:mt-0">
                <Faq items={questions} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={`Do you have a business in ${city.name}?`} text="Send us your website or Instagram. We look at it the way a customer would and tell you what is missing. That check is free." message={message} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
