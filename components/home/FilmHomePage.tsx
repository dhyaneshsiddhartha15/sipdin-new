import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FilmHero from "@/components/home/FilmHero";
import FilmPlayer from "@/components/home/FilmPlayer";
import { CRM_URL, GOOGLE_REVIEWS_URL, VIDEO_CHECK_URL } from "@/lib/site";

/**
 * Homepage. One message: films and marketing for hotels, yoga schools, cafes and
 * travel businesses in Uttarakhand. Every price here matches its own page, and every
 * claim can be checked by the visitor. The earlier homepage is still in HomePage.tsx.
 */

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const WRAP = "mx-auto max-w-[1280px] px-6 md:px-10";
const H2 = "text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] md:text-[54px]";

/** Clients who have agreed to be shown. */
const CLIENTS = [
  { src: "/work/raga-rishikesh.jpg", name: "Raga on the Ganges" },
  { src: "/logos/wall/25.webp", name: "Mazri Grant Resort" },
  { src: "/logos/wall/3.webp", name: "Yes Retreat" },
  { src: "/logos/wall/vacation.webp", name: "Yog Adhyayan Yoga School" },
  { src: "/logos/wall/9.webp", name: "Panchbhoot Yog" },
  { src: "/logos/wall/20.webp", name: "Himalayan Yogi" },
  { src: "/logos/wall/15.webp", name: "Rudradharma" },
  { src: "/logos/wall/26.webp", name: "Nautiyal Drilling Co." },
];

const STEPS = [
  {
    title: "Get seen",
    text: "A film, reels and photos that show your place as it really is, on a good day.",
    price: "Hotel films from ₹18,000",
    href: "/hotel-video-production-rishikesh",
    link: "See hotel films",
  },
  {
    title: "Get enquiries",
    text: "Instagram, Facebook and Google ads, and a page that makes it easy to message you.",
    price: "Ads managed for ₹18,000 a month, plus your ad budget",
    href: "/services/social-media-marketing",
    link: "See how ads work",
  },
  {
    title: "Lose none",
    text: "Sidpin CRM keeps every enquiry, booking and follow-up in one app, so nobody is forgotten.",
    price: "Free plan, then from ₹999 a month",
    href: CRM_URL,
    link: "Open Sidpin CRM",
  },
];

const PEOPLE = [
  { name: "Hotels and homestays", need: "Guests want to see the real room and the real view before they book.", href: "/hotel-video-production-rishikesh" },
  { name: "Yoga schools and retreats", need: "Students far away want to meet the teachers and see where they will stay.", href: "/recent-work/hith-yoga" },
  { name: "Cafes", need: "People choose a table from a reel, not from a menu.", href: "/cafe-reels-rishikesh" },
  { name: "Travel companies", need: "Travellers trust a trip they can watch.", href: "/case-studies/dohabus-qatar-tourism-platform" },
  { name: "Shops and brands", need: "Buyers want a store that looks as honest as the product.", href: "/case-studies/rudradharma-spiritual-ecommerce" },
];

const PRICES = [
  { name: "Cafe Reel Pack", what: "One visit of up to 2 hours, 3 reels with captions", price: "₹6,999", href: "/cafe-reels-rishikesh" },
  { name: "Homestay film", what: "Half a day, one film and 3 reels", price: "From ₹18,000", href: "/hotel-video-production-rishikesh#prices" },
  { name: "Hotel film", what: "One day, one film, 6 reels and 20 photos", price: "From ₹35,000", href: "/hotel-video-production-rishikesh#prices" },
  { name: "Resort or retreat film", what: "Two days, one film, 10 reels and 40 photos", price: "From ₹65,000", href: "/hotel-video-production-rishikesh#prices" },
  { name: "Business website", what: "Up to 6 pages, with WhatsApp and Google Maps", price: "From ₹15,000", href: "/pricing" },
];

const FOUNDERS = [
  { name: "Gautam", role: "Marketing. He gets your work in front of the right people." },
  { name: "Preeti", role: "Social media and operations. She keeps every date and every post." },
  { name: "Anand", role: "Films. He shoots, directs and edits what you see here." },
];

const PROMISE = [
  "A shot list and a date before we start",
  "A fixed price, in writing",
  "Your guests are never filmed without asking them",
  "Final files that are yours to use anywhere",
];

const NO_PROMISE = [
  "A number of bookings",
  "A number of followers or views",
  "First place on Google",
];

export default function FilmHomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={{ fontFamily: "Inter, sans-serif" }}>
        <FilmHero />

        {/* Clients and rating */}
        <section className={`${WRAP} py-14 md:py-16`} aria-label="Clients">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
            <p className="max-w-[26ch] shrink-0 text-[17px] leading-relaxed text-fg-2">
              Rated 5.0 on Google.{" "}
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline-offset-4 hover:underline">
                Read the reviews
              </a>
            </p>
            <ul className="grid grid-cols-4 gap-3 sm:gap-4 lg:grid-cols-8">
              {CLIENTS.map((c) => (
                <li key={c.src} className="aspect-square overflow-hidden rounded-2xl border border-line bg-white p-2 sm:p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.src} alt={c.name} loading="lazy" className="h-full w-full rounded-lg object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What we do */}
        <section className="bg-surface-2">
          <div className={`${WRAP} py-20 md:py-28`}>
            <h2 className={H2} style={HEAD}>
              Get seen. Get enquiries.
              <br />
              Lose none.
            </h2>
            <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
              {STEPS.map((s) => (
                <div key={s.title} className="flex flex-col border-t-2 border-fg pt-6">
                  <h3 className="text-[24px] font-semibold tracking-[-0.01em]" style={HEAD}>{s.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-fg-2">{s.text}</p>
                  <p className="mt-5 text-[16px] font-semibold leading-snug">{s.price}</p>
                  <a
                    href={s.href}
                    className="mt-3 inline-flex min-h-[44px] w-fit items-center gap-2 text-[16px] font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    {s.link}
                    <ArrowRight size={17} aria-hidden className="rtl:rotate-180" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* A film */}
        <section className={`${WRAP} py-20 md:py-28`}>
          <FilmPlayer
            id="5jEn7CBPMf0"
            title="Raga on the Ganges, resort film"
            className="group relative block w-full overflow-hidden rounded-[28px] text-start"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/film/raga-valley.webp"
              alt="The Ganga running through a valley near Rishikesh, the first shot of our film for Raga on the Ganges"
              width={1280}
              height={720}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none sm:aspect-video"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-[#0b1226] transition-transform duration-300 group-hover:scale-105 md:h-24 md:w-24">
                <Play size={30} fill="currentColor" aria-hidden />
                <span className="sr-only">Play the film</span>
              </span>
            </span>
          </FilmPlayer>
          <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
            <p className="text-[20px] font-semibold tracking-[-0.01em]" style={HEAD}>
              Raga on the Ganges, a resort near Rishikesh
            </p>
            <p className="text-[16px] text-fg-2">1 minute 9 seconds. Filmed and edited by Sidpin Digital.</p>
          </div>
        </section>

        {/* Who it is for */}
        <section className={`${WRAP} pb-20 md:pb-28`}>
          <h2 className={H2} style={HEAD}>Made for people who host people</h2>
          <ul className="mt-10 border-b border-line md:mt-14">
            {PEOPLE.map((p) => (
              <li key={p.name} className="border-t border-line">
                <Link href={p.href} className="group grid gap-2 py-7 md:grid-cols-[1fr_1.1fr_auto] md:items-center md:gap-10">
                  <span className="text-[25px] font-semibold tracking-[-0.015em] transition-colors duration-200 group-hover:text-brand md:text-[30px]" style={HEAD}>
                    {p.name}
                  </span>
                  <span className="text-[17px] leading-relaxed text-fg-2">{p.need}</span>
                  <ArrowRight size={22} aria-hidden className="hidden text-fg-2 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand md:block rtl:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Prices */}
        <section className="bg-surface-2" id="prices">
          <div className={`${WRAP} grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div>
              <h2 className={H2} style={HEAD}>What it costs</h2>
              <p className="mt-5 max-w-[38ch] text-[17px] leading-relaxed text-fg-2">
                These are starting prices. You get a fixed quote in writing before anything begins.
              </p>
            </div>
            <ul className="border-b border-line">
              {PRICES.map((p) => (
                <li key={p.name} className="border-t border-line">
                  <Link href={p.href} className="group grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                    <span>
                      <span className="block text-[20px] font-semibold transition-colors duration-200 group-hover:text-brand" style={HEAD}>{p.name}</span>
                      <span className="mt-1 block text-[16px] leading-relaxed text-fg-2">{p.what}</span>
                    </span>
                    <span className="text-[20px] font-semibold tabular-nums" style={HEAD}>{p.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Founders */}
        <section className={`${WRAP} grid gap-14 py-20 md:py-28 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <h2 className={H2} style={HEAD}>It started with a camera</h2>
            <p className="mt-6 max-w-[48ch] text-[18px] leading-relaxed text-fg-2">
              We began by taking photographs and making films. Then the people we filmed asked for help with Instagram, then ads, then
              websites. In October 2023 we made it a company.
            </p>
            <p dir="ltr" aria-hidden className="mt-12 text-start text-[clamp(72px,11vw,148px)] font-semibold leading-[0.95] tracking-[-0.05em]" style={HEAD}>
              Sid<span className="text-brand">pin</span>
            </p>
            <dl className="mt-6 grid max-w-[480px] grid-cols-2 gap-6 text-[16px] leading-relaxed">
                <div>
                  <dt className="font-semibold">Sid</dt>
                  <dd className="text-fg-2">from Siddhartha</dd>
                </div>
                <div>
                  <dt className="font-semibold text-brand">pin</dt>
                  <dd className="text-fg-2">from Pintu, our father&apos;s name</dd>
                </div>
            </dl>
          </div>
          <div className="lg:pt-3">
            <ul className="border-b border-line">
              {FOUNDERS.map((f) => (
                <li key={f.name} className="border-t border-line py-7">
                  <h3 className="text-[26px] font-semibold tracking-[-0.015em]" style={HEAD}>{f.name}</h3>
                  <p className="mt-1.5 text-[17px] leading-relaxed text-fg-2">{f.role}</p>
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-[16px] font-semibold text-brand underline-offset-4 hover:underline">
              Read our story
              <ArrowRight size={17} aria-hidden className="rtl:rotate-180" />
            </Link>
          </div>
        </section>

        {/* Honest promise */}
        <section className="bg-surface-2">
          <div className={`${WRAP} grid gap-12 py-20 md:grid-cols-2 md:gap-16 md:py-28`}>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[38px]" style={HEAD}>What we promise</h2>
              <ul className="mt-7 space-y-4 text-[18px] leading-relaxed">
                {PROMISE.map((x) => <li key={x} className="border-t border-line pt-4">{x}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[38px]" style={HEAD}>What nobody can promise</h2>
              <ul className="mt-7 space-y-4 text-[18px] leading-relaxed text-fg-2">
                {NO_PROMISE.map((x) => <li key={x} className="border-t border-line pt-4">{x}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Final call */}
        <section className={`${WRAP} py-20 md:py-28`}>
          <div className="rounded-[32px] bg-[#12245c] p-8 text-white md:p-16">
            <h2 className="max-w-[18ch] text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] md:text-[54px]" style={HEAD}>
              Send us the name of your place
            </h2>
            <p className="mt-5 max-w-[52ch] text-[18px] leading-relaxed text-white/80">
              We will look at your Instagram, website and booking pages, and tell you which videos are missing. It is free.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={VIDEO_CHECK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center whitespace-nowrap rounded-full bg-white px-6 text-[17px] font-semibold text-[#12245c] sm:px-8 transition-colors duration-200 hover:bg-[#dfe7ff]"
              >
                Message us on WhatsApp
              </a>
              <a href="tel:+917453869244" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">
                Call 74538 69244
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
