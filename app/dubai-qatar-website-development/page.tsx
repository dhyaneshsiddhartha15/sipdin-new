import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import WebsitePrices from "@/components/pricing/WebsitePrices";
import WebsiteCompare from "@/components/pricing/WebsiteCompare";
import { BODY, CallToAction, H2, HEAD, MainButton, MsmeNote, PageHead, Points, Questions, Split, TextLink, WRAP } from "@/components/site/Parts";
import { EMAIL, whatsappUrl } from "@/lib/site";

/** Websites for businesses in the UAE and Qatar. Only facts from published projects are used. */

const PATH = "/dubai-qatar-website-development";
const DESCRIPTION =
  "Websites and online stores for businesses in Dubai, the UAE and Qatar, in English or in English and Arabic. From AED 2,499. By Sidpin Digital, who built the Dohabus website in Doha.";

export const metadata: Metadata = {
  title: "Website Development for Dubai and Qatar Businesses | Sidpin Digital",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: "Website Development for Dubai and Qatar Businesses | Sidpin Digital",
    description: DESCRIPTION,
    url: PATH,
    images: ["/work/sites/dohabus.webp"],
  },
};

const CHECK = whatsappUrl("Hello Sidpin Digital, please check my website for free.\nBusiness name:\nCity:\nWebsite or Instagram:");

const WORK = [
  { href: "/case-studies/dohabus-qatar-tourism-platform", image: "dohabus", name: "Dohabus, Doha", what: "Tour and bus booking website for a sightseeing company in Qatar" },
  { href: "/case-studies/wafeeq-inclusive-digital-learning", image: "wafeeq", name: "Wafeeq", what: "Learning platform for deaf students, fully in Arabic and English" },
];

const INCLUDED = [
  { title: "English and Arabic", text: "Arabic pages read from right to left, with menus, forms and prices laid out properly. Available on the Enterprise plan." },
  { title: "Made for the phone first", text: "Your customers will open it from WhatsApp, Instagram or Google Maps, so we design that screen first." },
  { title: "WhatsApp on every page", text: "One tap to ask a question, with the product or service name already in the message." },
  { title: "Booking and online payment", text: "We connect the payment company that works with your own bank, and test it with you before launch." },
];

const STEPS = [
  { title: "Free check", text: "Send us your website or Instagram. We reply with the first three things we would fix." },
  { title: "Fixed quote", text: "After a video call you get the pages, the dates and one price in writing, in dirhams or riyals." },
  { title: "You watch it being built", text: "You get a private link and can open the site on your own phone while we work." },
  { title: "Launch", text: "It goes live on your domain, in your name. We stay available for changes." },
];

const FAQ = [
  { q: "Are you in Dubai or Doha?", a: "No. We are in Uttarakhand, India, and we work with you by video call and WhatsApp. India is 1.5 hours ahead of the UAE and 2.5 hours ahead of Qatar, so we share most of the working day." },
  { q: "Are you a registered company?", a: "Yes. Sidpin Digital is a registered micro enterprise in India, Udyam Registration No. UDYAM-UK-05-0104688. We are not registered in the UAE or Qatar. Your invoice comes from India." },
  { q: "How do I pay?", a: "You pay an advance to start and the balance before launch. We agree the currency with you and send the payment details with the invoice, so you know the exact amount before you pay." },
  { q: "Who owns the website?", a: "You do. The domain, the code, the pictures we make and all the logins are yours after the final payment." },
  { q: "Do I need a website if I already get customers on Instagram?", a: "Maybe not yet. If people keep asking the same questions about price, timing or location, a small website will save you time. If they do not, we will tell you to wait." },
];

export default function GulfWebsitesPage() {
  return (
    <>
      <Navbar />
      <ServiceJsonLd name="Website development for Dubai and Qatar" description={DESCRIPTION} path={PATH} areas={["Dubai", "United Arab Emirates", "Doha", "Qatar"]} />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="Websites for businesses in Dubai and Qatar"
          text="For tour companies, restaurants, clinics, shops and service companies. In English, or in English and Arabic. Prices start at AED 2,499, and you deal with the people who build it."
        >
          <MainButton href={CHECK}>Get a free website check</MainButton>
          <TextLink href="#prices">See prices in dirhams</TextLink>
        </PageHead>

        <section className={`${WRAP} pb-16 md:pb-24`} aria-labelledby="work">
          <h2 id="work" className="sr-only">Our work for the region</h2>
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {WORK.map((w) => (
              <li key={w.href}>
                <Link href={w.href} className="group block">
                  <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/work/sites/${w.image}.webp`} alt={`Home page of the ${w.name} website`} width={1120} height={630} className="aspect-video w-full object-cover object-top" />
                  </span>
                  <span className="mt-4 block text-[20px] font-semibold leading-snug transition-colors duration-200 group-hover:text-brand" style={HEAD}>{w.name}</span>
                  <span className="mt-0.5 block text-[16px] leading-relaxed text-fg-2">{w.what}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="prices" className="scroll-mt-28 bg-surface-2">
          <div className={`${WRAP} py-16 md:py-24`}>
            <h2 className={`${H2} mb-10`} style={HEAD}>Prices in dirhams</h2>
            <WebsitePrices only="gulf" />
            <WebsiteCompare />
          </div>
        </section>

        <Split title="What we take care of">
          <Points items={INCLUDED} />
          <div className="mt-5">
            <TextLink href="/qatar/tourism-website-development">For tour and transport companies in Qatar</TextLink>
          </div>
        </Split>

        <Split tint title="How we work from India">
          <Points items={STEPS} numbered />
        </Split>

        <Split title="Fair questions to ask us">
          <Questions items={FAQ} />
          <MsmeNote className="mt-8 max-w-[62ch]" />
        </Split>

        <CallToAction
          title="Send us your website or Instagram"
          text="We will reply with the first three things we would fix. It is free, and you can use the list with anyone you like."
          href={CHECK}
          label="Message us on WhatsApp"
          tel={false}
        >
          <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">{EMAIL}</a>
        </CallToAction>
      </main>
      <Footer />
    </>
  );
}
