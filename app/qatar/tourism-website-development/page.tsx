import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BODY, CallToAction, H2, HEAD, MainButton, MsmeNote, PageHead, Points, Questions, Split, TextLink, WRAP } from "@/components/site/Parts";
import { EMAIL, whatsappUrl } from "@/lib/site";

/** Landing page for Qatar tour, safari and transport companies. Only facts from the published Dohabus case study are used. */

const WHATSAPP_URL = whatsappUrl("Hello Sidpin Digital, I run a tourism or transport business in Qatar and would like a free website check.");

export const metadata: Metadata = {
  title: "Tourism Website Development in Qatar | Tour & Safari Booking Websites | Sidpin Digital",
  description:
    "Booking websites for tour operators, desert safari, transport and DMC companies in Doha and across Qatar. Built by Sidpin Digital, the team behind the Dohabus platform.",
  alternates: { canonical: "/qatar/tourism-website-development" },
  openGraph: {
    title: "Tourism Website Development in Qatar | Sidpin Digital",
    description:
      "Mobile-first booking websites for Qatar tour operators, desert safari and transport companies. See our Dohabus project.",
    images: ["/case-study/Doha-bus/1.jpg"],
  },
};

const PROBLEMS = [
  {
    title: "Most bookings go through other platforms",
    text: "GetYourGuide, Viator and similar platforms bring travellers, but they take a commission on every booking and own the customer relationship.",
  },
  {
    title: "Tourists book on their phones",
    text: "Visitors search and book while they are already travelling. A slow or hard-to-use mobile site loses them to the next result.",
  },
  {
    title: "Many tours, no clear structure",
    text: "Desert safaris, city tours, dhow cruises, transfers and private transport need to be easy to compare and book in a few taps.",
  },
  {
    title: "Travellers come from everywhere",
    text: "Guests from the GCC, Asia and Europe expect clear prices, clear inclusions and a page in a language they read.",
  },
];

const FEATURES = [
  { title: "Online booking", text: "Travellers choose a tour, date and number of guests and send a booking or pay online, without phone calls." },
  { title: "Tour catalogue", text: "Every tour with photos, duration, pickup, inclusions and price, organised by category." },
  { title: "WhatsApp enquiries", text: "A WhatsApp button on every tour, so guests can ask a question in one tap." },
  { title: "Fast on phones", text: "Designed for phones first, and quick to open on mobile data." },
  { title: "English and Arabic", text: "Multilingual pages, with right-to-left support for Arabic where you need it." },
  { title: "Ready for Google", text: "Page titles, descriptions, headings and structure set up for travel searches like \"desert safari Doha\"." },
];

const STEPS = [
  { title: "Free website check", text: "Send us your current website or Instagram. We reply with a short, honest list of what to fix first." },
  { title: "Proposal and fixed quote", text: "After a short call, you get the scope, timeline and a fixed price in writing." },
  { title: "Design and build", text: "You review the design and the working site on a private test link before anything goes live." },
  { title: "Launch and support", text: "We launch on your domain, connect search tools and stay available for changes after launch." },
];

const FAQS = [
  {
    q: "You are based in India. How do we work together?",
    a: "Everything runs online: video calls, WhatsApp and a shared test link where you see progress. India is only 2.5 hours ahead of Qatar, so our working days overlap.",
  },
  {
    q: "Can you connect online payments?",
    a: "Yes. We connect the payment gateway that suits your business and your bank. We confirm the options with you during the proposal.",
  },
  {
    q: "Can we keep selling on GetYourGuide and other platforms?",
    a: "Yes. Your own website works together with those listings. The aim is more direct bookings beside them.",
  },
  {
    q: "How much does a website cost?",
    a: "Websites start at AED 2,499. A site with online booking and payment starts at AED 17,999. After the free check and a short call, we send a fixed quote, in riyals if you prefer.",
  },
];


export default function QatarTourismWebsitesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="Booking websites for tour companies in Qatar"
          text="For tour operators, desert safari, transport and travel companies in Doha and across Qatar. Travellers find you, choose a tour and book with you directly. We built the Dohabus website for Qatar's Hop-On Hop-Off sightseeing company."
        >
          <MainButton href={WHATSAPP_URL}>Get a free website check</MainButton>
          <TextLink href="/dubai-qatar-website-development#prices">See prices</TextLink>
        </PageHead>

        <section className={`${WRAP} pb-16 md:pb-24`}>
          <Link href="/case-studies/dohabus-qatar-tourism-platform" className="group block">
            <span className="block overflow-hidden rounded-[28px] border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/sites/dohabus.webp" alt="Home page of the Dohabus website, built by Sidpin Digital" width={1120} height={630} className="aspect-video w-full object-cover object-top md:aspect-[2/1]" />
            </span>
            <span className="mt-4 block text-[20px] font-semibold transition-colors duration-200 group-hover:text-brand" style={HEAD}>Dohabus, Doha</span>
            <span className="mt-0.5 block max-w-[70ch] text-[16px] leading-relaxed text-fg-2">
              Hop-On Hop-Off buses, desert safaris, city tours, cruises and transfers, now in one place where tourists can find and book them.
            </span>
          </Link>
        </section>

        <Split tint title="Why direct bookings are lost">
          <Points items={PROBLEMS} />
        </Split>

        <section aria-labelledby="screens">
          <div className={`${WRAP} py-16 md:py-24`}>
            <h2 id="screens" className={H2} style={HEAD}>The same site on a phone</h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
              {["8", "9", "10", "11"].map((n) => (
                <li key={n} className="overflow-hidden rounded-[24px] border border-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/case-study/Doha-bus/${n}.jpg`} alt="The Dohabus website on a phone" width={346} height={768} loading="lazy" className="aspect-[346/768] w-full object-cover object-top" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Split tint title="What your website can include">
          <Points items={FEATURES} />
        </Split>

        <Split title="How we work with you">
          <Points items={STEPS} numbered />
        </Split>

        <Split tint title="Questions">
          <Questions items={FAQS} />
          <MsmeNote className="mt-8 max-w-[62ch]" />
        </Split>

        <CallToAction
          title="Get a free check of your tour website"
          text="Send us your website or Instagram on WhatsApp. We will reply with the first three things we would fix to get more direct bookings."
          href={WHATSAPP_URL}
          label="Message us on WhatsApp"
          tel={false}
        >
          <a href={`mailto:${EMAIL}?subject=Free%20website%20check%20-%20Qatar`} className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">{EMAIL}</a>
        </CallToAction>
      </main>
      <Footer />
    </>
  );
}
