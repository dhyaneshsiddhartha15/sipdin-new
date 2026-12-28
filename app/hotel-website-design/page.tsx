import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HotelSample from "@/components/live/HotelSample";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { BODY, CallToAction, H2, HEAD, Points, Questions, Rows, Split, TextLink, WRAP, type Row } from "@/components/site/Parts";
import { CLIENTS } from "@/lib/clients";
import { WEBSITE_PLANS } from "@/lib/websitePrices";
import { whatsappUrl } from "@/lib/site";

const PATH = "/hotel-website-design";
const DESCRIPTION =
  "Hotel website design from ₹15,000 for hotels, homestays and resorts in India. Type your hotel's name, see a sample, and read what guests look for before they book.";

export const metadata: Metadata = {
  title: "Hotel Website Design in India, from ₹15,000 | Sidpin Digital",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: "Type your hotel's name. See your website.", description: DESCRIPTION, url: PATH, images: ["/share-home.jpg"] },
};

/** In the order a guest asks. */
const GUEST = [
  { title: "Where is it?", text: "The town, the road and the walk to the river, the market or the temple, near the top of the page. If a guest has to hunt for the place, they go back to the booking site." },
  { title: "What will my room look like?", text: "The real room, door to window, with the bathroom. One photo that does not match makes people doubt the rest." },
  { title: "What is the full price?", text: "The price for the night with breakfast and taxes explained. People leave when they feel something is hidden." },
  { title: "Is it free on my dates?", text: "Dates, guests, one button. On a phone it stays where the thumb can reach it." },
  { title: "Who else stayed here?", text: "Your Google reviews, with a link so the guest can check them." },
  { title: "Who will answer me?", text: "A name, a face and a WhatsApp number. A guest who can ask one small question often books." },
];

const [STARTER, BUSINESS, ENTERPRISE] = WEBSITE_PLANS;
const PRICES: Row[] = [
  { name: "Homestay or small hotel", what: "Up to 6 pages: rooms, food, location, photos, reviews and contact. Guests ask for dates on WhatsApp.", price: STARTER.price.india },
  { name: "Hotel", what: "Up to 15 pages, with a page for each room type. You can change prices and photos yourself.", price: BUSINESS.price.india },
  { name: "Hotel with online booking", what: "Guests see free dates and pay online. Also for more than one property or language.", price: `From ${ENTERPRISE.price.india}` },
  { name: "Website and hotel film", what: "The film goes at the top of your website and the reels go on Instagram.", price: "Film from ₹18,000", href: "/hotel-video-production-rishikesh#prices" },
];

const WORK = [CLIENTS.dohabus, CLIENTS.panchbhootYatra];

const FAQ = [
  { q: "How much does a hotel website cost?", a: "With us, ₹15,000 for up to 6 pages, ₹25,000 for up to 15 pages, and from ₹40,000 with online booking and payment. The domain and hosting for the first year are included." },
  { q: "What pages does a hotel website need?", a: "Six are enough to begin: home, rooms, food, location, reviews and contact. Add a page for each room type when you have good photos of it." },
  { q: "Should I leave the booking sites?", a: "No. Keep them, because new guests find you there. Your own website is for guests who already know your name, so that booking can come to you without a commission." },
  { q: "Can guests pay online?", a: "Yes. We connect a booking system and a payment gateway in your name, so the money goes to your account. Both have their own charges, and we tell you those before you decide." },
  { q: "How long does it take?", a: "Usually 2 to 4 weeks after we have your photos, room details and prices. Most delays come from missing photos, so we can shoot them for you." },
  { q: "Will my hotel come first on Google?", a: "Nobody can promise that. We set the website up so Google can read it, put your Google listing in order, and tell you honestly which searches you can win." },
];

const CHAT = whatsappUrl("Namaste Sidpin Digital, I want a website for my hotel.\nHotel name:\nCity:\nNumber of rooms:\nWebsite or Instagram now:");

export default function HotelWebsitePage() {
  return (
    <>
      <Navbar />
      <ServiceJsonLd name="Hotel website design" description={DESCRIPTION} path={PATH} areas={["India", "Uttarakhand", "Rishikesh"]} />
      <BreadcrumbJsonLd trail={[["Hotels and travel", "/hotel-travel-marketing-agency"], ["Hotel website design", PATH]]} />
      <main className="bg-bg text-fg" style={BODY}>
        <HotelSample />

        <Split title="Six things a guest checks before they book" text="Good hotel website design answers these in this order. Use the list to check your own website today.">
          <Points items={GUEST} numbered />
        </Split>

        <section className="bg-surface-2" aria-labelledby="real">
          <div className={`${WRAP} py-16 md:py-24`}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="real" className={`${H2} max-w-[18ch]`} style={HEAD}>Real websites we built for travellers</h2>
              <TextLink href="/case-studies">See all our work</TextLink>
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {WORK.map((w) => (
                <li key={w.href}>
                  <Link href={w.href} className="group block">
                    <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={w.image} alt={w.alt} width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover object-top" />
                    </span>
                    <span className="mt-4 block text-[24px] font-semibold leading-snug transition-colors duration-200 group-hover:text-brand" style={HEAD}>{w.name}</span>
                    <span className="mt-0.5 block text-[17px] text-fg-2">{w.what}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Split id="prices" title="What it costs" text="One-time prices, in writing before work begins. Domain and hosting are included for the first year.">
          <Rows rows={PRICES} />
          <div className="mt-5"><TextLink href="/website-development-cost-in-india">Work out your exact price</TextLink></div>
        </Split>

        <Split tint title="Questions hotel owners ask">
          <Questions items={FAQ} />
        </Split>

        <CallToAction
          title="Send us your hotel's name"
          text="We open your website, Instagram and booking pages the way a guest would, and tell you the first thing to fix. That check is free."
          href={CHAT}
          label="Message us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
