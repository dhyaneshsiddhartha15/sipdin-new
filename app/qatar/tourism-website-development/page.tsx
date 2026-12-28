import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/**
 * /qatar/tourism-website-development — landing page for Qatar tour, safari and transport companies.
 * Built around SIDPIN's Dohabus project. Only facts from the published case study are used:
 * no invented results, numbers or testimonials.
 */

const WHATSAPP_TEXT = encodeURIComponent(
  "Hi Sidpin Digital, I run a tourism / transport business in Qatar and would like a free website check.",
);
const WHATSAPP_URL = `https://wa.me/917453869244?text=${WHATSAPP_TEXT}`;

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
    title: "Most bookings go through OTAs",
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
  { title: "Mobile-first and fast", text: "Designed for phones first and built to load quickly on mobile networks." },
  { title: "English and Arabic", text: "Multilingual pages, with right-to-left support for Arabic where you need it." },
  { title: "Search-ready (SEO)", text: "Page titles, descriptions, headings and structure set up for travel searches like \"desert safari Doha\"." },
];

const STEPS = [
  { n: "01", title: "Free website check", text: "Send us your current website or Instagram. We reply with a short, honest list of what to fix first." },
  { n: "02", title: "Proposal and fixed quote", text: "After a short call, you get the scope, timeline and a fixed price in writing." },
  { n: "03", title: "Design and build", text: "You review the design and the working site on a private test link before anything goes live." },
  { n: "04", title: "Launch and support", text: "We launch on your domain, connect search tools and stay available for changes after launch." },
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
    a: "Yes. Your own website works alongside your OTA listings. The aim is more direct bookings, not leaving the platforms.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on the number of tours, languages and whether you need online payments. After the free check and a short call, we send a fixed quote.",
  },
];

const H = { fontFamily: "Hanken Grotesk, sans-serif" };
const B = { fontFamily: "Inter, sans-serif" };
const G = { fontFamily: "Geist, sans-serif" };

export default function QatarTourismWebsitesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-b-[40px] bg-[#12245c] pb-16 pt-32 md:rounded-b-[52px] md:pb-20 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(1100px 420px at 12% -30%, rgba(65,105,225,0.65), transparent), radial-gradient(800px 420px at 100% 130%, rgba(65,105,225,0.4), transparent)",
            }}
          />
          <div className="relative mx-auto grid max-w-[1120px] items-center gap-10 px-[24px] md:px-[40px] lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/60" style={G}>
                Doha · Qatar
              </span>
              <h1 className="mt-4 text-[38px] font-extrabold leading-[1.05] tracking-tight text-white md:text-[56px]" style={H}>
                Booking websites for Qatar&apos;s tour and transport companies
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/75" style={B}>
                We build fast, mobile-first websites for tour operators, desert safari, transport and DMC companies, so travellers can find you
                and book with you directly. We built the Dohabus platform for Qatar&apos;s Hop-On Hop-Off sightseeing company.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#12245c] transition-opacity hover:opacity-90"
                  style={B}
                >
                  Get a free website check
                </a>
                <Link
                  href="/case-studies/dohabus-qatar-tourism-platform"
                  className="rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                  style={B}
                >
                  See the Dohabus project
                </Link>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
              <Image
                src="/case-study/Doha-bus/1.jpg"
                alt="The Dohabus website designed and built by Sidpin Digital"
                width={1280}
                height={1011}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* Problems */}
        <section className="mx-auto max-w-[1120px] px-[24px] py-16 md:px-[40px] md:py-24">
          <h2 className="max-w-2xl text-[30px] font-bold leading-tight text-[#1a1a1a] md:text-[40px]" style={H}>
            Why many Qatar tour companies lose direct bookings
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="rounded-2xl bg-[#f3f5fb] p-6">
                <h3 className="text-[19px] font-bold text-[#1a1a1a]" style={H}>
                  {p.title}
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#4a4a4a]" style={B}>
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dohabus proof */}
        <section className="bg-[#0b1638]">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-[24px] py-16 md:px-[40px] md:py-24 lg:grid-cols-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/50" style={G}>
                Our work in Qatar
              </span>
              <h2 className="mt-4 text-[30px] font-bold leading-tight text-white md:text-[40px]" style={H}>
                Dohabus: one home for every tour
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/70" style={B}>
                Dohabus has run sightseeing tours in Doha since 2013: Hop-On Hop-Off buses with audio guides in 9 languages, desert safaris,
                city tours, cruises, airport transfers and private transport. These services had no single place online where international
                tourists could discover and book them.
              </p>
              <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-white/80" style={B}>
                <li>• A tour discovery platform organised by category</li>
                <li>• An online booking flow, so tourists book directly</li>
                <li>• A mobile-first design for travellers on the move</li>
                <li>• Premium visual design in line with Qatar&apos;s tourism image</li>
              </ul>
              <Link
                href="/case-studies/dohabus-qatar-tourism-platform"
                className="mt-8 inline-block rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0b1638] transition-opacity hover:opacity-90"
                style={B}
              >
                Read the full case study
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["8", "9", "10", "11"].map((n) => (
                <div key={n} className="overflow-hidden rounded-2xl">
                  <Image
                    src={`/case-study/Doha-bus/${n}.jpg`}
                    alt="Screen from the Dohabus website by Sidpin Digital"
                    width={346}
                    height={768}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-[1120px] px-[24px] py-16 md:px-[40px] md:py-24">
          <h2 className="max-w-2xl text-[30px] font-bold leading-tight text-[#1a1a1a] md:text-[40px]" style={H}>
            What your website can include
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <h3 className="text-[18px] font-bold text-[#1a1a1a]" style={H}>
                  {f.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4a4a4a]" style={B}>
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#f3f5fb]">
          <div className="mx-auto max-w-[1120px] px-[24px] py-16 md:px-[40px] md:py-24">
            <h2 className="text-[30px] font-bold leading-tight text-[#1a1a1a] md:text-[40px]" style={H}>
              How we work with you
            </h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-4">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="text-[13px] font-semibold tracking-[0.2em] text-brand" style={G}>
                    {s.n}
                  </span>
                  <h3 className="mt-2 text-[18px] font-bold text-[#1a1a1a]" style={H}>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4a4a4a]" style={B}>
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-[860px] px-[24px] py-16 md:px-[40px] md:py-24">
          <h2 className="text-[30px] font-bold leading-tight text-[#1a1a1a] md:text-[40px]" style={H}>
            Questions
          </h2>
          <div className="mt-8 divide-y divide-[#e5e7ee]">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none text-[18px] font-semibold text-[#1a1a1a]" style={H}>
                  {f.q}
                </summary>
                <p className="mt-3 text-[16px] leading-relaxed text-[#4a4a4a]" style={B}>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto mb-20 max-w-[1120px] px-[24px] md:px-[40px]">
          <div className="rounded-3xl bg-[#12245c] px-8 py-12 text-center md:px-16 md:py-16">
            <h2 className="text-[28px] font-bold leading-tight text-white md:text-[38px]" style={H}>
              Get a free check of your tour website
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/70" style={B}>
              Send us your website or Instagram on WhatsApp. We will reply with the three things that would bring you more direct bookings.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#12245c] transition-opacity hover:opacity-90"
                style={B}
              >
                Chat on WhatsApp
              </a>
              <a
                href="mailto:sidpindigital@gmail.com?subject=Free%20website%20check%20-%20Qatar"
                className="rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                style={B}
              >
                sidpindigital@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
