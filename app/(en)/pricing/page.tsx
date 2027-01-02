import { rich, t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicePricer from "@/components/pricing/ServicePricer";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import ReviewStrip from "@/components/shared/ReviewStrip";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, TOP, WRAP } from "@/components/shared/styles";
import { serviceCategories } from "@/lib/services";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Website Plans and Pricing | Sidpin Digital",
  description:
    "Websites from ₹2,499, made for you from ₹15,000, online stores from ₹35,000, ads ₹18,000 a month, hotel films from ₹18,000. See what you get.",
  alternates: bothLanguages("/pricing"),
};

/** Fixed prices for ready-made websites, films and ads. AI and software prices stay on their own pages. */
const FIXED = [
  { name: "Your own website, made in our builder", price: "₹2,499", text: "Change every text, photo and price yourself, then download it. Trying it is free.", href: "/website-builder" },
  { name: "The same website, filled in by us", price: "₹6,999", text: "You send photos and prices. With your own .in address and Google search setup.", href: "/website-builder" },
  { name: "Cafe Reel Pack", price: "₹6,999", text: "One shoot of up to 2 hours at your cafe and 3 finished reels.", href: "/cafe-reels-rishikesh" },
  { name: "Homestay film", price: "From ₹18,000", text: "Half a day, up to 5 rooms. One film and 3 reels.", href: "/hotel-video-production-rishikesh" },
  { name: "Hotel film", price: "From ₹35,000", text: "One full day. One film, 6 reels and 20 photos.", href: "/hotel-video-production-rishikesh" },
  { name: "Resort or retreat film", price: "From ₹65,000", text: "Two days. One film, 10 reels and 40 photos.", href: "/hotel-video-production-rishikesh" },
  { name: "Google or Meta ads", price: "₹18,000 a month", text: "Ads, an enquiry page, tracking and a weekly check. You pay the ad money yourself.", href: "/services/ppc" },
];

const OTHERS = serviceCategories.flatMap((group) => group.services).filter((service) => service.price.kind === "ask" && !["it-consulting", "software-consulting", "mobile-consulting", "ai-consulting", "machine-learning"].includes(service.slug));

const link = `font-semibold underline underline-offset-4 ${LINK}`;

const questions = (): FaqItem[] => [
  { q: "When do I pay?", a: "You pay an advance before the work starts and the balance before the final delivery or launch. The amounts are written in your proposal." },
  { q: "How can I pay?", a: rich("By UPI, card or net banking on Razorpay's secure page, or by bank transfer. Things with a fixed price can be {0}. If you already have an invoice, {1}.", [<Link href="/buy" key="buy" className={link}>{t("bought online")}</Link>, <Link href="/pay" key="pay" className={link}>{t("pay it here")}</Link>]) },
  { q: "Is GST added?", a: "No. Sidpin Digital is not registered for GST at present, so no tax is added." },
  { q: "What if I cancel?", a: rich("Before we start, we refund the advance minus the payment charges. After that, you pay for the work already done. Read the full {0}.", [<Link href="/refund-policy" key="refund" className={link}>{t("refund policy")}</Link>]) },
  { q: "Can the price go up later?", a: "Not for what is written in your proposal. If you ask for something new, we tell you the extra price first and you decide." },
  { q: "Why do some services have no price here?", a: "Social media, SEO and design are different for every business. A price without knowing yours would be a guess. Send us two lines and you get a real one in writing." },
  { q: "Can one team do everything each month?", a: "Yes. Videos, posts, ads, website and follow-ups for one monthly amount. We look at your business first and then agree the amount with you." },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className={`bg-bg ${TOP}`}>
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[760px] text-fg`} style={HEAD}>
              {t("Know the price before you call")}
            </h1>
            <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("Choose what you need and see what it costs. You get the exact amount in writing before any work starts.")}
            </p>
          </div>
        </section>

        <section className={`bg-[#0a0618] text-white ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} mb-7`} style={HEAD}>
              {t("Websites, stores, apps and CRM")}
            </h2>
            <ServicePricer />
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("Films and ads")}
            </h2>
            <div className="mt-6 lg:mt-0">
            <ul className="border-t border-line">
              {t(FIXED).map((item) => (
                <li key={item.name} className="border-b border-line">
                  <Link href={item.href} className="group block py-5 md:grid md:grid-cols-[1fr_auto] md:gap-8">
                    <span>
                      <span className="block text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[16px] leading-relaxed text-fg-2" style={BODY}>
                        {item.text}
                      </span>
                    </span>
                    <span className="mt-2 flex items-center gap-2 whitespace-nowrap text-[21px] font-semibold text-fg md:mt-0 md:self-start" style={HEAD}>
                      {item.price}
                      <ArrowRight size={18} aria-hidden className={`${LINK} transition-transform duration-200 group-hover:translate-x-1`} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/buy" className={`${BUTTON} ${BLUE} mt-6 w-full sm:w-auto`} style={HEAD}>
              {t("Buy online")}
            </Link>
            </div>
          </div>
        </section>

        <section className={`bg-surface-2/50 ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <h2 className={`${H2} text-fg`} style={HEAD}>
                {t("Priced for your business")}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                {t("These depend on how much you need. Open one to see what you get, then ask for a price.")}
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5 lg:mt-2 lg:content-start">
              {t(OTHERS).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="inline-flex min-h-[50px] items-center rounded-full border border-fg/25 bg-surface px-5 text-[17px] font-medium text-fg transition-colors duration-200 hover:border-fg" style={HEAD}>
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services#ai" className="inline-flex min-h-[50px] items-center rounded-full border border-fg/25 bg-surface px-5 text-[17px] font-medium text-fg transition-colors duration-200 hover:border-fg" style={HEAD}>
                  {t("AI and software prices")}
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("Questions about money")}
            </h2>
            <div className="mt-6 lg:mt-0">
              <Faq items={t(questions())} />
            </div>
          </div>
        </section>

        <ReviewStrip from={3} />

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <FinalStep title={t("Not sure which plan fits you?")} text={t("Tell us what you run. We suggest the smallest plan that does the job.")} />
            <p className="mt-6 text-[15px] text-fg-2" style={BODY}>
              {t("“Unlimited” in a plan follows our")}{" "}
              <Link href="/fair-usage-policy" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
                {t("fair usage policy")}
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
