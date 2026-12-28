import type { Metadata } from "next";
import Link from "next/link";
import PlacePage, { type Place } from "@/components/site/PlacePage";
import { H2, HEAD, TextLink, WRAP } from "@/components/site/Parts";

const PLACE: Place = {
  city: "Haridwar",
  path: "/digital-marketing-haridwar",
  description:
    "Google Maps, websites, ads and films for hotels, ashrams, clinics, shops and contractors in Haridwar. Office in Haripur Kalan. Websites from ₹15,000, ads managed for ₹18,000 a month.",
  title: "Digital marketing for businesses in Haridwar",
  text: "We help hotels, ashrams, clinics, shops and contractors get found on Google, get more calls and look good on Instagram. Our office is in Haripur Kalan, just outside the city, so you can come and sit with us.",
  services: {
    title: "What Haridwar businesses ask us for",
    text: "In Haridwar people search on the phone and call the first place they trust. So we begin with Google.",
    rows: [
      { name: "Google Maps and search", what: "Your listing, photos, reviews and website set up so nearby people find you.", price: "Quote after a free check", href: "/services/seo" },
      { name: "Business website", what: "Up to 6 pages with WhatsApp, a map and your timings.", price: "From ₹15,000", href: "/services/web-development" },
      { name: "Ads on Google or Meta", what: "For days when you need more calls than the listing brings.", price: "₹18,000 a month, plus ad budget", href: "/services/ppc" },
      { name: "Hotel and ashram films", what: "The rooms, the food and the walk to the ghat, filmed honestly.", price: "From ₹18,000", href: "/hotel-video-production-rishikesh" },
    ],
  },
  advice: {
    title: "Before the Ardh Kumbh",
    text: "The Haridwar Ardh Kumbh runs from 14 January to 20 April 2027. You can do these four things yourself, today, without paying anyone.",
    items: [
      { title: "Check your phone number and timings on Google", text: "Call your own number from the listing. Many businesses lose calls because the number is old or the timing says closed." },
      { title: "Add ten new photos", text: "The entrance from the road, parking, reception, one real room, the bathroom, the food and the way to the nearest ghat." },
      { title: "Write your rates and rules once", text: "Room rate for normal days and snan days, check-in time, advance and refund. Save it as a quick reply on WhatsApp." },
      { title: "Ask every happy guest for a review", text: "Ask when they pay, and send the link on WhatsApp the same minute. Never buy reviews. Google removes them." },
    ],
  },
  questions: [
    { q: "Where is your office?", a: "1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Uttarakhand 249205, on the Rishikesh side of Haridwar. Please call before you come, because we are often out on a shoot." },
    { q: "Can you bring me to first place on Google?", a: "Nobody can promise that, and you should be careful of anyone who does. We can fix the listing, the reviews, the photos and the website, and show you every month where you stand." },
    { q: "How long does it take?", a: "A wrong number or missing photos can be fixed in a day. Moving up on the map for a popular search usually takes months of steady reviews and work." },
    { q: "Do you work in Hindi?", a: "Yes. We talk to you in Hindi or English, and we make films, posts and websites in both." },
  ],
};

export const metadata: Metadata = {
  title: "Digital Marketing Company in Haridwar | Sidpin Digital",
  description: PLACE.description,
  alternates: { canonical: PLACE.path },
};

function Work() {
  return (
    <section className="bg-surface-2">
      <div className={`${WRAP} py-16 md:py-24`}>
        <h2 className={H2} style={HEAD}>Work in and around Haridwar</h2>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[clamp(56px,8vw,104px)] font-semibold leading-none tracking-[-0.04em] text-brand" style={HEAD}>213 calls</p>
            <p className="mt-5 max-w-[46ch] text-[18px] leading-relaxed text-fg-2">
              In 5 months for Nautiyal Drilling Co., a borewell contractor in Rishikesh and Haridwar. They came from the Google Business Profile, not from ads.
            </p>
          </div>
          <Link href="/case-studies/akhil-bhartiya-shri-shyam-akhada-parishad" className="group block">
            <span className="block overflow-hidden rounded-[24px] border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/sites/shri-shyam.webp" alt="Home page of the Shri Shyam Akhada Parishad website" width={1120} height={630} loading="lazy" className="aspect-video w-full object-cover object-top" />
            </span>
            <span className="mt-4 block text-[20px] font-semibold leading-snug transition-colors duration-200 group-hover:text-brand" style={HEAD}>Akhil Bhartiya Shri Shyam Akhada Parishad</span>
            <span className="mt-0.5 block text-[16px] text-fg-2">Website for a spiritual and social service organisation in Haridwar</span>
          </Link>
        </div>
        <div className="mt-8"><TextLink href="/case-studies">See all our work</TextLink></div>
      </div>
    </section>
  );
}

export default function HaridwarPage() {
  return <PlacePage place={PLACE} work={<Work />} />;
}
