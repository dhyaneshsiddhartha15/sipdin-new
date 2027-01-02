/** NichePage — one page per kind of business: see your website, why it works, three ways to get it, our work, questions. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import Faq from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import ReviewStrip from "@/components/shared/ReviewStrip";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import StudyCard from "@/components/work/StudyCard";
import { getCaseStudy } from "@/lib/caseStudies";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { READY, READY_FAQ, type Niche } from "@/lib/readySites";
import HowReady from "./HowReady";
import { builderPath } from "./share";
import TryDesign from "./TryDesign";
import Ways from "./Ways";

export default function NichePage({ niche: original }: { niche: Niche }) {
  const niche = t(original);
  const ask = (what: string) => buildEnquiry(t("Namaste Sidpin Digital, I need a website for my business ({name}).", { name: niche.name.toLowerCase() }), { "I am interested in": what, "Name and city": " " }).chat;
  return (
    <>
      <Navbar />
      <ServiceJsonLd name={t("{name}: website design", { name: niche.name })} description={niche.seo.description} path={niche.path} from={READY.own} />
      <main>
        <section className="bg-bg pb-[64px] pt-[124px] md:pb-[120px] md:pt-[164px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[860px] text-fg`} style={HEAD}>
              {niche.title}
            </h1>
            <p className="mt-4 max-w-[680px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {niche.intro}
            </p>
            <div className="mt-8 md:mt-12">
              <TryDesign design={niche.key} yours={niche.yours} />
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
              {t("Three ways to get it")}
            </h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              {t("Start small if you are new. If you move up within a year, we take what you paid off the bigger price.")}
            </p>
            <div className="mt-7 md:mt-10"><Ways builder={builderPath(niche.key)} ask={ask(t("A website made only for me"))} bigger={niche.bigger} /></div>

            <div className="mt-12 md:mt-20 lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-fg md:text-[36px]" style={HEAD}>
                {t("Already use WordPress or Shopify?")}
              </h2>
              <ul className="mt-4 border-t border-line text-[18px] text-fg lg:mt-1" style={BODY}>
                {[
                  { what: t("This design on your WordPress, set up by us"), why: t("We install it, fill it in and show you how to change it"), price: t("From {rupees}", { rupees: rupees(READY.wordpress) }), chat: t("This design on WordPress, set up for me") },
                  { what: t("A small Shopify shop"), why: t("Up to 15 products, with online payment. Shopify's monthly fee is extra"), price: t("From {rupees}", { rupees: rupees(READY.shopify) }), chat: t("A small Shopify shop") },
                  { what: t("Another platform"), why: t("Send us the link. We tell you if it works there"), price: t("Ask"), chat: t("This design on another platform") },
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
              {t("When the ready design is not enough")}
            </h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              {t("We would rather say it now than after you pay. Choose the website made for you if you need any of these.")}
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
                {t("Before you decide")}
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={[...(niche.faq ?? []), ...t(READY_FAQ)]} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={t("Shall we do it for you?")} text={t("Send us your photos and prices on WhatsApp. We put them in the design, and you see the website before it goes online.")} message={t("Namaste Sidpin Digital, please show me my website ({name}).\nName of my business: \nCity: ", { name: niche.name.toLowerCase() })} />
              <Link href="/website-builder" className={`mt-5 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                {t("Designs for other businesses")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
