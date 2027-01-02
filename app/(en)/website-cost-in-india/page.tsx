import { rich, t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhichWebsite from "@/components/cost/WhichWebsite";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";
import { bothLanguages, sharing } from "@/lib/share";

/** /website-cost-in-india — an honest price guide with our own prices. Domain prices were checked on 29 December 2026. */

const URL = "https://www.sidpin.digital/website-cost-in-india";
const TITLE = "Website Cost in India 2027: Real Prices from ₹2,499";
const DESCRIPTION = "Website design prices in India for one page, a small business, bookings and an online store. With yearly costs and six questions to ask first.";

export const metadata: Metadata = { title: TITLE, description: DESCRIPTION, alternates: bothLanguages(URL), openGraph: sharing({ title: TITLE, description: DESCRIPTION }, "/website-cost-in-india") };

const link = `font-semibold underline underline-offset-4 ${LINK}`;

const PRICES = [
  { name: "You make it, in our website builder", price: rupees(READY.own), get: "A finished design where you change every text, photo and price. Download it as code or for WordPress.", href: "/website-builder" },
  { name: "Up to 5 pages, filled in by us", price: rupees(READY.full), get: "The same designs with your things put in, a .in address for the first year and Google setup.", href: "/website-builder" },
  { name: "Up to 6 pages, made for you", price: planPrice("website", 0), get: "A design of your own, contact form, basic Google setup.", href: "/services/web-development" },
  { name: "Up to 15 pages, made for you", price: planPrice("website", 1), get: "Pages you can edit, a blog, business email and more work for Google.", href: "/services/web-development" },
  { name: "With bookings or payments", price: planPrice("website", 2), get: "Online payment, booking, customer login, more languages.", href: "/services/web-development" },
  { name: "Online store, up to 50 products", price: planPrice("ecommerce", 0), get: "Shopify, stock, shipping, UPI and cards. Shopify's own monthly fee is extra.", href: "/services/ecommerce-development" },
];

const REASONS = [
  { title: "Who writes the words and takes the photos", text: "This is the biggest hidden cost. If you send everything ready, a website is cheap. If somebody has to write and photograph it, that is real work." },
  { title: "Ready-made or made for you", text: "A ready design is shared by many businesses, so its cost is shared too. A design only for you takes days of drawing and changes." },
  { title: "What it has to do", text: "Showing information is simple. Taking a payment, a booking or a login has to be built, tested and kept safe." },
  { title: "Being found", text: "A website that people find when they search your name is one thing. Being found by people who never heard of you needs more pages and months of work." },
];

const YEARLY = [
  { name: "Web address (.in)", price: "About ₹900 a year", text: "The first year is often much cheaper. Look at the price of year two." },
  { name: "Web address (.com)", price: "About ₹1,500 a year", text: "The same rule: the offer is for year one only." },
  { name: "Our hosting for a ready-made design", price: `${rupees(READY.ownYear)} or ${rupees(READY.fullYear)}`, text: "The one you made yourself, or the one we filled in, with its .in address." },
  { name: "Payment company", price: "A part of each sale", text: "Only if people pay online. It is taken from the sale, not billed to you." },
];

const ASK = [
  "Is the web address registered in my name?",
  "What do I pay in the second year?",
  "Who writes the text, and who takes the photos?",
  "How many changes are included?",
  "On which date is it ready?",
  "If I leave, what do I take with me?",
];

const questions = (): FaqItem[] => [
  { q: "How much does a one-page website cost in India?", a: rich("With us, {price} if you make it yourself in our {0}. If we design it only for you, plans start at {start}.", [<Link href="/website-builder" key="builder" className={link}>{t("website builder")}</Link>], { price: rupees(READY.own), start: planPrice("website", 0) }) },
  { q: "How much does a small business website cost?", a: t("For most small businesses, between {low} and {high}. The lower price is a ready design with your content. The higher one is made for you, with up to 15 pages and work for Google.", { low: rupees(READY.full), high: planPrice("website", 1) }) },
  { q: "Why do some companies offer a website for under ₹3,000?", a: "It is possible when the design is ready and you put in the photos and text yourself. Ours works the same way. Ask what year two costs, and whether the address is in your name. That is where cheap offers become expensive." },
  { q: "Is GST added to these prices?", a: "Not to ours. Sidpin Digital is not registered for GST at present. Many other companies add 18%, so compare the final amounts." },
  { q: "Can I make a website for free?", a: "Yes. Google Business Profile is free and every local business should have one. Free website builders work too, usually with their name in your address. When you want your own address and look, start paying." },
  { q: "Which is cheaper, WordPress or a ready-made website?", a: `They can cost the same. Our builder gives you a WordPress theme for ${rupees(READY.own)}, if you install it yourself. If we install it and fill it in, it starts at ${rupees(READY.wordpress)}. WordPress hosting is extra.` },
];

export default function WebsiteCostPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[56px] pt-[124px] md:pb-[88px] md:pt-[168px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[860px] text-fg`} style={HEAD}>
              {t("What a website costs in India")}
            </h1>
            <p className="mt-4 max-w-[680px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("Published prices run from under ₹4,000 to more than ₹10 lakh, and most don't say why. Here are ours, what you get for each one, and what you pay every year.")}
            </p>
            <ul className="mt-8 border-t border-line md:mt-12">
              {t(PRICES).map((row) => (
                <li key={row.name} className="border-b border-line">
                  <Link href={row.href} className="group block py-5 md:grid md:grid-cols-[1.1fr_1.6fr_160px] md:items-baseline md:gap-8">
                    <span className="block text-[21px] font-semibold leading-tight text-fg group-hover:underline group-hover:underline-offset-4" style={HEAD}>
                      {row.name}
                    </span>
                    <span className="mt-1 block text-[17px] leading-relaxed text-fg-2 md:mt-0" style={BODY}>
                      {row.get}
                    </span>
                    <span className="mt-2 block whitespace-nowrap text-[25px] font-semibold text-fg md:mt-0 md:text-end" style={HEAD}>
                      {row.price}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} mb-8 text-fg md:mb-12`} style={HEAD}>
              {t("Which one do you need?")}
            </h2>
            <WhichWebsite />
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("Why the same website is ₹5,000 here and ₹1,00,000 there")}
            </h2>
            <dl className="mt-6 border-t border-line lg:mt-2">
              {t(REASONS).map((row) => (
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

        <section className={`bg-[#F6F1EA] dark:bg-[#14110B] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What you pay every year")}
            </h2>
            <ul className="mt-6 grid gap-x-12 border-t border-fg/20 md:mt-9 md:grid-cols-2">
              {t(YEARLY).map((row) => (
                <li key={row.name} className="border-b border-fg/20 py-5">
                  <p className="text-[18px] text-fg" style={BODY}>
                    {row.name}
                  </p>
                  <p className="mt-1 text-[25px] font-semibold leading-tight text-fg" style={HEAD}>
                    {row.price}
                  </p>
                  <p className="mt-1.5 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                    {row.text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[16px] text-fg-2" style={BODY}>
              {t("Web address prices are the renewal prices we saw at Hostinger India in December 2026, before tax.")}
            </p>
          </div>
        </section>

        <section className={`bg-[#0C1424] text-white ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <h2 className={H2} style={HEAD}>
                {t("Ask this before you pay anyone")}
              </h2>
              <p className="mt-4 text-[18px] leading-relaxed text-white/85" style={BODY}>
                {t("Also ask us. We answer all six in writing.")}
              </p>
            </div>
            <ol className="mt-7 border-t border-white/25 lg:mt-2" style={HEAD}>
              {t(ASK).map((line, index) => (
                <li key={line} className="flex gap-5 border-b border-white/25 py-4 text-[21px] font-semibold leading-snug md:text-[25px]">
                  <span aria-hidden className="w-6 shrink-0 text-white/70">{index + 1}</span>
                  {line}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className={`${H2} text-fg`} style={HEAD}>
                {t("Questions about price")}
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={t(questions())} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={t("Got a quote from somebody else?")} text={t("Send it to us. We tell you if the price is fair for what is in it, also when the answer is to take it.")} message={t("Namaste Sidpin Digital, please look at this website quote for me.\nMy business: \nThe quote: ")} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
