import type { Metadata } from "next";
import Link from "next/link";
import PlacePage, { type Place } from "@/components/site/PlacePage";
import { H2, HEAD, TextLink, WRAP } from "@/components/site/Parts";

const PLACE: Place = {
  city: "Dehradun",
  path: "/digital-marketing-dehradun",
  description:
    "Websites, online stores, ads and films for shops, institutes and brands in Dehradun. See our work for Camera Market Dehradun and RITM. Websites from ₹15,000.",
  title: "Websites, ads and films for Dehradun businesses",
  text: "For shops, institutes, clinics and brands that want more than an Instagram page. We have built an online store for a Dehradun camera shop and a website for a Dehradun hotel management institute.",
  services: {
    title: "What Dehradun businesses ask us for",
    text: "Dehradun buyers compare a few options online before they visit. So here we begin with the website.",
    rows: [
      { name: "Business website", what: "Up to 6 pages with WhatsApp and Google Maps.", price: "From ₹15,000", href: "/services/web-development" },
      { name: "Online store", what: "Your products, online payment and delivery set up.", price: "From ₹35,000", href: "/services/ecommerce-development" },
      { name: "Ads on Google or Meta", what: "Shown in your part of the city, or across Uttarakhand.", price: "₹18,000 a month, plus ad budget", href: "/services/ppc" },
      { name: "Brand and product films", what: "For launches, admissions, showrooms and factories.", price: "Quote after a call", href: "/services/video-production" },
    ],
  },
  advice: {
    title: "How to be found in a crowded city",
    text: "Dozens of businesses in Dehradun want the same first place on Google. This is how a smaller one can still be found.",
    items: [
      { title: "Choose your area and your speciality", text: "\"Coaching in Dehradun\" is very hard. \"NDA coaching near Ballupur\" is not. Put the area and the speciality in your page title and your Google listing." },
      { title: "Give every service its own page", text: "One page that lists ten services is weak for all ten. One clear page for each service gives Google something to show." },
      { title: "Show the price, or a starting price", text: "People who see a price and still call are ready to buy. You will get fewer calls and better ones." },
      { title: "Answer in five minutes", text: "People message three places at once. The first clear answer often wins, even when it is not the cheapest." },
    ],
  },
  questions: [
    { q: "Do you have an office in Dehradun city?", a: "No. Our office is in Haripur Kalan, near Haridwar. We come to Dehradun for shoots with no travel charge, and most other meetings happen on a call." },
    { q: "Why should I choose you over a Dehradun agency?", a: "Choose us if you want the filming, the website and the ads from one small team, and you want to talk to the founders. If you need someone in your office every day, a Dehradun agency will suit you better." },
    { q: "Can you take over a website somebody else built?", a: "Usually, yes. We look at it first and tell you honestly if it is cheaper to repair it or to build it again." },
    { q: "Do you do admission campaigns for institutes?", a: "Yes. We can make the film, the landing page and the ads. We agree the cost and the dates with you before the season starts." },
  ],
};

export const metadata: Metadata = {
  title: "Website Development and Digital Marketing in Dehradun | Sidpin Digital",
  description: PLACE.description,
  alternates: { canonical: PLACE.path },
};

const WORK = [
  { href: "/case-studies/camera-market-dehradun-photography-e-commerce", image: "camera-market", name: "Camera Market Dehradun", what: "Online store for a camera shop" },
  { href: "/case-studies/ritm-hospitality-institute-website", image: "ritm", name: "Raboche Institute of Technology & Management", what: "Website for a hotel management institute" },
];

function Work() {
  return (
    <section className="bg-surface-2">
      <div className={`${WRAP} py-16 md:py-24`}>
        <h2 className={H2} style={HEAD}>Built for Dehradun</h2>
        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {WORK.map((w) => (
            <li key={w.href}>
              <Link href={w.href} className="group block">
                <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/work/sites/${w.image}.webp`} alt={`Home page of the ${w.name} website`} width={1120} height={630} loading="lazy" className="aspect-video w-full object-cover object-top" />
                </span>
                <span className="mt-4 block text-[20px] font-semibold leading-snug transition-colors duration-200 group-hover:text-brand" style={HEAD}>{w.name}</span>
                <span className="mt-0.5 block text-[16px] text-fg-2">{w.what}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8"><TextLink href="/case-studies">See all our work</TextLink></div>
      </div>
    </section>
  );
}

export default function DehradunPage() {
  return <PlacePage place={PLACE} work={<Work />} />;
}
