/** CityPage — one service in one city: real local work first, then what people run there, prices, how to meet us. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import ReviewStrip from "@/components/shared/ReviewStrip";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import Films from "@/components/work/Films";
import StudyCard from "@/components/work/StudyCard";
import { getCaseStudy } from "@/lib/caseStudies";
import { adviceFor, pageName, samePlace, type City } from "@/lib/cities";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { OPEN_HOURS } from "@/lib/office";
import { REVIEWS_URL } from "@/lib/reviews";
import { planPrice } from "@/lib/servicePrices";

export default function CityPage({ city: original }: { city: City }) {
  const city = t(original);
  const { own } = city;
  const advice = t(adviceFor(original));
  const message = t("Namaste Sidpin Digital, {x} in {name}.\nName of my business: \nWhat I run: ", { x: own?.ask ?? t("I need a website"), name: city.name });
  const prices = own?.prices ?? [
    { name: t("You make it in our builder"), price: rupees(READY.own), text: t("A finished design. You change every text, photo and price."), href: "/website-builder" },
    { name: t("Ready-made, filled in by us"), price: rupees(READY.full), text: t("Up to 5 pages, with your own .in address and Google setup."), href: "/website-builder" },
    { name: t("Made for you, up to 6 pages"), price: planPrice("website", 0), text: t("A design nobody else has."), href: "/services/web-development" },
    { name: t("Made for you, up to 15 pages"), price: planPrice("website", 1), text: t("With a blog and more work for Google."), href: "/services/web-development" },
  ];
  const questions: FaqItem[] = own?.questions ?? [
    { q: t("Can we meet?"), a: t("Yes. Come to our office at Haripur Kalan, or we come to you. Message us first, so somebody is there.") },
    { q: t("Where do you work around {name}?", { name: city.name }), a: t("{areas}. For places further away, we plan by phone and WhatsApp.", { areas: city.areas }) },
    { q: t("Do you take the photos too?"), a: t("Yes. Film and photography are what we do most. A shoot is priced separately, and you know the amount before we come.") },
    { q: t("Can you help with our Google Maps listing?"), a: t("Yes. For a local business it is as important as the website: the right category, your hours, good photos and answers to reviews.") },
    { q: t("Will we be first on Google?"), a: t("Nobody can promise that. We set the website up properly, link it to your Google listing and tell you what else would help.") },
  ];
  const cells = city.work.length + (own?.result ? 1 : 0);
  return (
    <>
      <Navbar />
      <ServiceJsonLd name={pageName(original)} description={city.seo.description} path={city.path} from={own?.from ?? READY.own} area={city.name} />
      <main>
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
                {t("Message us on WhatsApp")}
              </a>
              {own ? (
                <a href="#prices" className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
                  {t("See what it costs")}
                </a>
              ) : (
                <Link href="/website-builder" className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
                  {t("See your name on a design")}
                </Link>
              )}
            </div>
            <h2 className="mt-14 text-[28px] font-semibold tracking-tight text-fg md:mt-20 md:text-[36px]" style={HEAD}>
              {city.workTitle}
            </h2>
            {own?.films ? (
              <div className="mt-6 text-fg">
                <Films />
              </div>
            ) : (
              <ul className={`mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-8 ${cells === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                {city.work.map(([base, slug], index) => {
                  const study = getCaseStudy(base, slug);
                  return study && (
                    <li key={slug} className={cells % 2 && !own ? "max-md:last:hidden" : ""}>
                      <StudyCard study={study} priority={index < 2} />
                    </li>
                  );
                })}
                {own?.result && (
                  <li className="max-md:col-span-2">
                    <p className="flex h-full flex-col justify-center rounded-xl bg-[#0C1424] p-6 text-white md:aspect-[3/2] md:h-auto md:rounded-2xl">
                      <span className="block text-[44px] font-semibold leading-none tracking-tight md:text-[52px]" style={HEAD}>{own.result.number}</span>
                      <span className="mt-3 block text-[16px] leading-relaxed text-white/85" style={BODY}>{own.result.text}</span>
                    </p>
                  </li>
                )}
              </ul>
            )}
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

        <section id="prices" className={`scroll-mt-[72px] bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What it costs")}
            </h2>
            <ul className="mt-6 border-t border-line md:mt-9">
              {prices.map((row) => (
                <li key={row.name} className="border-b border-line">
                  <Link href={row.href} className="group block py-5 md:grid md:grid-cols-[1.1fr_1.6fr_210px] md:items-baseline md:gap-8">
                    <span className="block text-[21px] font-semibold leading-tight text-fg group-hover:underline group-hover:underline-offset-4" style={HEAD}>{row.name}</span>
                    <span className="mt-1 block text-[17px] text-fg-2 md:mt-0" style={BODY}>{row.text}</span>
                    <span className="mt-2 block whitespace-nowrap text-[25px] font-semibold text-fg md:mt-0 md:text-end" style={HEAD}>{row.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex flex-col items-start gap-x-8 md:flex-row md:flex-wrap">
              {!own && (
                <Link href="/website-cost-in-india" className={`inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                  {t("Why prices differ, and what you pay every year")}
                </Link>
              )}
              {own && (
                <Link href="/website-builder" className={`inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                  {t("Make your own website for {rupees}", { rupees: rupees(READY.own) })}
                </Link>
              )}
              {samePlace(original).map((other) => (
                <Link key={other.path} href={other.path} className={`inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                  {pageName(other)}
                </Link>
              ))}
            </p>
          </div>
        </section>

        {advice && (
          <section className={`bg-surface ${PAD}`}>
            <div className={WRAP}>
              <h2 className={`${H2} max-w-[760px] text-fg`} style={HEAD}>
                {advice.title}
              </h2>
              <p className="mt-3 max-w-[620px] text-[18px] leading-relaxed text-fg-2" style={BODY}>
                {advice.text}
              </p>
              <ol className="mt-8 grid gap-x-14 gap-y-8 md:mt-10 md:grid-cols-2 md:gap-y-10">
                {advice.items.map((item) => (
                  <li key={item.title} className="border-t border-fg/20 pt-4">
                    <h3 className="text-[21px] font-semibold leading-tight text-fg md:text-[23px]" style={HEAD}>
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[520px] text-[17px] leading-relaxed text-fg-2" style={BODY}>
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <ReviewStrip />

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <div>
                <h2 className={`${H2} text-fg`} style={HEAD}>
                  {t("Come and see us")}
                </h2>
                <address className="mt-4 max-w-[340px] text-[18px] not-italic leading-relaxed text-fg" style={BODY}>
                  {t("1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Uttarakhand 249205")}
                </address>
                <p className="mt-3 max-w-[340px] text-[17px] leading-relaxed text-fg-2" style={BODY}>
                  {t(OPEN_HOURS)}
                </p>
                <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                  {t("Open in Google Maps")}
                </a>
              </div>
              <div className="mt-8 lg:mt-0">
                <Faq items={questions} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={t("Do you have a business in {name}?", { name: city.name })} text={t("Send us your website or Instagram. We look at it the way a customer would and tell you what is missing. That check is free.")} message={message} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
