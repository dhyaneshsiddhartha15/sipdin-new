import Link from "next/link";
import { EMAIL, GOOGLE_REVIEWS_URL, UDYAM_NUMBER, UDYAM_PORTAL } from "@/lib/site";

const COLUMNS = [
  {
    title: "Who we work with",
    links: [
      { name: "Yoga and wellness", href: "/wellness-yoga-marketing-agency" },
      { name: "Hotels and travel", href: "/hotel-travel-marketing-agency" },
      { name: "Local businesses", href: "/sample-website" },
    ],
  },
  {
    title: "Websites and CRM",
    links: [
      { name: "Business website", href: "/services/web-development" },
      { name: "Hotel website", href: "/hotel-website-design" },
      { name: "Online store", href: "/services/ecommerce-development" },
      { name: "Website cost", href: "/website-development-cost-in-india" },
      { name: "AI and automation", href: "/sidpin-ai" },
      { name: "Sidpin CRM", href: "https://sidpin.com" },
    ],
  },
  {
    title: "Marketing",
    links: [
      { name: "Social media", href: "/services/social-media-management" },
      { name: "Meta ads", href: "/services/social-media-marketing" },
      { name: "Google ads", href: "/services/ppc" },
      { name: "SEO", href: "/services/seo" },
    ],
  },
  {
    title: "Films",
    links: [
      { name: "Hotel films", href: "/hotel-video-production-rishikesh" },
      { name: "Cafe Reel Pack", href: "/cafe-reels-rishikesh" },
      { name: "Brand and product films", href: "/services/video-production" },
      { name: "Video editing", href: "/services/video-editing" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About us", href: "/about" },
      { name: "Our work", href: "/case-studies" },
      { name: "Pricing", href: "/pricing" },
      { name: "Contact", href: "/contact" },
      { name: "Google reviews", href: GOOGLE_REVIEWS_URL },
    ],
  },
];

const PLACES = [
  { name: "Haridwar", href: "/digital-marketing-haridwar" },
  { name: "Rishikesh", href: "/digital-marketing-rishikesh" },
  { name: "Dehradun", href: "/digital-marketing-dehradun" },
  { name: "Dubai and Qatar", href: "/dubai-qatar-website-development" },
];

const LEGAL = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Fair Usage Policy", href: "/fair-usage-policy" },
  { name: "Pay an Invoice", href: "/pay" },
  { name: "Refund Policy", href: "/refund-policy" },
  { name: "Shipping & Delivery", href: "/shipping-delivery-policy" },
];

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };

export default function Footer() {
  return (
    <footer className="w-full bg-[#0d1738] text-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-full-white.png" alt="Sidpin Digital" className="h-12 w-auto object-contain" />
            <p className="mt-6 text-[24px] font-semibold tracking-[-0.015em]" style={HEAD}>From Vision to Success.</p>
            <address className="mt-6 max-w-[34ch] text-[15px] not-italic leading-relaxed text-white/75">
              1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Rishikesh, Dehradun, Uttarakhand 249205, India
            </address>
            <p className="mt-4 text-[15px] leading-[1.9] text-white/75">
              <a href="tel:+917453869244" className="inline-flex min-h-[44px] items-center md:min-h-[34px] transition-colors hover:text-white">+91 74538 69244</a>
              <br />
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[44px] items-center md:min-h-[34px] transition-colors hover:text-white">{EMAIL}</a>
            </p>
            <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed text-white/75">
              Registered MSME, Government of India
              <br />
              <a href={UDYAM_PORTAL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">{UDYAM_NUMBER}</a>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h2 className="text-[16px] font-semibold" style={HEAD}>{c.title}</h2>
                <ul className="mt-3">
                  {c.links.map((l) => (
                    <li key={l.name}>
                      <Link href={l.href} className="inline-flex min-h-[44px] items-center md:min-h-[34px] text-[15px] text-white/75 transition-colors hover:text-white">
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <nav aria-label="Where we work" className="mt-14 flex flex-wrap items-baseline gap-x-6 text-[15px]">
          <span className="font-semibold" style={HEAD}>Where we work</span>
          {PLACES.map((l) => (
            <Link key={l.name} href={l.href} className="inline-flex min-h-[44px] items-center md:min-h-[34px] text-white/75 transition-colors hover:text-white">{l.name}</Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-7 text-[14px] text-white/65 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sidpin Digital</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
            {LEGAL.map((l) => (
              <Link key={l.name} href={l.href} className="inline-flex min-h-[44px] items-center md:min-h-[34px] transition-colors hover:text-white">{l.name}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
