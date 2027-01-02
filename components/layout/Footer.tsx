import { t } from "#i18n";
import Image from "next/image";
import Link from "@/i18n/Link";
import { LOCAL_PAGES } from "@/lib/cities";
import { CALL_LABEL, CALL_URL } from "@/lib/enquiry";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const COLUMNS = [
  {
    title: "Services",
    links: [
      { name: "Films and reels", href: "/services/video-production" },
      { name: "Social media", href: "/services/social-media-management" },
      { name: "Websites", href: "/services/web-development" },
      { name: "Online stores", href: "/services/ecommerce-development" },
      { name: "Google search (SEO)", href: "/services/seo" },
      { name: "Google Ads", href: "/services/ppc" },
      { name: "CRM", href: "/services/crm-solutions" },
      { name: "All services", href: "/services" },
    ],
  },
  {
    title: "Popular",
    links: [
      { name: "Website builder", href: "/website-builder" },
      { name: "Website prices in India", href: "/website-cost-in-india" },
      { name: "Hotel videos", href: "/hotel-video-production-rishikesh" },
      { name: "Cafe reels", href: "/cafe-reels-rishikesh" },
      { name: "Solar enquiries", href: "/solar-enquiries" },
      { name: "NGO websites", href: "/ngo-website-design" },
      { name: "Tour websites, Qatar", href: "/qatar/tourism-website-development" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Our work", href: "/case-studies" },
      { name: "Pricing", href: "/pricing" },
      { name: "About us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Buy online", href: "/buy" },
      { name: "Pay an invoice", href: "/pay" },
    ],
  },
];

const LEGAL = [
  { name: "Privacy", href: "/privacy-policy" },
  { name: "Terms", href: "/terms" },
  { name: "Refunds", href: "/refund-policy" },
  { name: "Fair usage", href: "/fair-usage-policy" },
  { name: "Delivery", href: "/shipping-delivery-policy" },
];

const linkClass = "inline-flex min-h-[44px] items-center text-[16px] text-white/85 transition-colors duration-200 hover:text-white md:min-h-[38px]";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0C1424] text-white">
      {/* The four brand blues, from the logo */}
      <div aria-hidden className="grid h-2 grid-cols-4">
        <span className="bg-[#2E4FB8]" />
        <span className="bg-[#4169E1]" />
        <span className="bg-[#6E8CFF]" />
        <span className="bg-[#DCE6FF]" />
      </div>

      <div className="mx-auto max-w-[1200px] px-[20px] pb-28 pt-12 md:px-[40px] md:pb-14 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div>
            <Image src="/logo-full-white.png" alt="Sidpin Digital" width={132} height={36} className="h-9 w-auto object-contain" />
            <address className="mt-5 max-w-[320px] text-[16px] not-italic leading-relaxed text-white/80" style={BODY}>
              {t("1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Uttarakhand 249205, India")}
            </address>
            <div className="mt-3 flex flex-col items-start" style={BODY}>
              <a href={CALL_URL} className="inline-flex min-h-[44px] items-center text-[17px] font-semibold hover:underline">
                <bdi dir="ltr">{CALL_LABEL}</bdi>
              </a>
              <a href="mailto:sidpindigital@gmail.com" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold hover:underline">
                sidpindigital@gmail.com
              </a>
            </div>
            <p className="mt-3 grid grid-cols-2 gap-x-4 text-[15px] text-white/85 sm:flex sm:flex-wrap sm:gap-x-5 sm:text-[16px]" style={BODY}>
              {LOCAL_PAGES.map((city) => (
                <Link key={city.path} href={city.path} className="inline-flex min-h-[44px] items-center underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {t("{service} in {name}", { service: city.service === "Digital marketing" ? t("Marketing") : city.service === "Website design" ? t("Websites") : t("Films"), name: t(city.name) })}
                </Link>
              ))}
            </p>
          </div>

          <nav aria-label={t("Footer")} className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
            {t(COLUMNS).map((column) => (
              <div key={column.title} className="first:row-span-2 md:first:row-span-1">
                <h2 className="text-[18px] font-semibold" style={HEAD}>
                  {column.title}
                </h2>
                <ul className="mt-2" style={BODY}>
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className={linkClass}>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/15 pt-5 text-[14px] text-white/75 md:flex md:items-center md:justify-between md:gap-8" style={BODY}>
          <p className="leading-relaxed">
            {t("© 2026 Sidpin Digital. MSME registered, Udyam No. UDYAM-UK-05-0104688")}
          </p>
          <nav aria-label={t("Policies")} className="mt-1 flex flex-wrap gap-x-5 md:mt-0">
            {t(LEGAL).map((link) => (
              <Link key={link.name} href={link.href} className="inline-flex min-h-[44px] items-center hover:text-white">
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
