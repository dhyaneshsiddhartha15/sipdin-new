import Link from "next/link";
import { TrendingUp, Code2, Palette, Zap, MapPin, Phone } from "lucide-react";

const columns = [
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    bgClass: "bg-[#4169E1]",
    hoverClass: "hover:bg-[#2E4FB8]",
    links: [
      { name: "SEO", href: "/services/seo" },
      { name: "PPC Advertising", href: "/services/ppc" },
      { name: "Meta Ads", href: "/services/social-media-marketing" },
      { name: "Social Media Management", href: "/services/social-media-management" },
      { name: "Solar Installer Enquiries", href: "/solar-enquiries" },
    ],
  },
  {
    icon: Code2,
    title: "Development",
    bgClass: "bg-[#2E4FB8]",
    hoverClass: "hover:bg-[#24409A]",
    links: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "App Development", href: "/services/app-development" },
      { name: "E-commerce Development", href: "/services/ecommerce-development" },
    ],
  },
  {
    icon: Palette,
    title: "Design & Content",
    bgClass: "bg-[#6E8CFF]",
    hoverClass: "hover:bg-[#5677E8]",
    links: [
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "Graphic Designing", href: "/services/graphic-designing" },
      { name: "Video Production", href: "/services/video-production" },
      { name: "Video Editing", href: "/services/video-editing" },
      { name: "Hotel Videos in Rishikesh", href: "/hotel-video-production-rishikesh" },
      { name: "Cafe Reels in Rishikesh", href: "/cafe-reels-rishikesh" },
    ],
  },
];

const otherServices = {
  icon: Zap,
  title: "Automation & Cloud",
  links: [
    { name: "Marketing Automation", href: "/services/marketing-automation" },
    { name: "CRM Solutions", href: "/services/crm-solutions" },
    { name: "Managed Cloud", href: "/services/managed-cloud" },
  ],
};

const locations = [
  { code: "in", country: "India" },
  { code: "us", country: "United States" },
  { code: "ae", country: "UAE" },
  { code: "ca", country: "Canada" },
  { code: "qa", country: "Qatar" },
  { code: "eg", country: "Egypt" },
];

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Global offices strip — placed at the top of the footer for visibility (existing blocks unchanged) */}
      <div className="bg-[#0C1424] px-[40px] md:px-[64px] py-[36px]">
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {locations.map((loc) => (
            <div
              key={loc.country}
              className="flex items-center gap-2.5 rounded-lg bg-white/[0.04] px-3.5 py-5 ring-1 ring-white/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://flagcdn.com/w80/${loc.code}.png`}
                alt={`${loc.country} flag`}
                loading="lazy"
                className="h-5 w-[28px] shrink-0 rounded-sm object-cover ring-1 ring-white/15"
              />
              <p className="font-['Hanken_Grotesk'] text-[13px] font-bold text-white">
                {loc.country}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Top row — three brand-blue link blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        {columns.map((col) => (
          <div
            key={col.title}
            className={`${col.bgClass} px-[40px] md:px-[64px] py-[56px] md:py-[72px] min-h-[310px]`}
          >
            <div className="flex items-center gap-3 mb-8">
              <col.icon size={20} color="#ffffff" strokeWidth={2.4} />
              <h5 className="font-['Hanken_Grotesk'] text-[20px] font-bold text-white">
                {col.title}
              </h5>
            </div>
            <ul className="space-y-1">
              {col.links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`${col.hoverClass} inline-block font-['Inter'] text-[14.5px] text-white px-2.5 py-2 -ml-2.5 rounded-[3px] transition-colors duration-200`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom row — soft periwinkle block + deep navy CTA block */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        <div className="bg-[#DCE6FF] dark:bg-[#141D33] px-[40px] md:px-[64px] py-[56px] md:py-[72px] min-h-[310px]">
          <div className="flex items-center gap-3 mb-8">
            <otherServices.icon
              size={20}
              strokeWidth={2.4}
              className="text-[#16223F] dark:text-[#DBE4FB]"
            />
            <h5 className="font-['Hanken_Grotesk'] text-[20px] font-bold text-[#16223F] dark:text-[#DBE4FB]">
              {otherServices.title}
            </h5>
          </div>
          <ul className="space-y-1">
            {otherServices.links.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="inline-block font-['Inter'] text-[14.5px] text-[#16223F] dark:text-[#DBE4FB] px-2.5 py-2 -ml-2.5 rounded-[3px] hover:bg-[#4169E1]/15 dark:hover:bg-[#6E8CFF]/15 transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 bg-[#0C1424] px-[40px] md:px-[64px] py-[56px] md:py-[72px] min-h-[310px]">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
            <div className="max-w-[420px]">
              <h4 className="font-['Hanken_Grotesk'] text-[24px] md:text-[27px] font-bold text-white leading-snug mb-5">
                Do you want to increase your sales and reach your goals?
              </h4>
              <p className="font-['Inter'] text-[14.5px] text-white/85 leading-relaxed mb-8">
                Schedule a free, no-obligation conversation with one of our
                experts to quickly improve the results of your business.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-[#4169E1] text-white font-['Inter'] text-[15px] px-7 py-3.5 rounded-[3px] hover:bg-[#2E4FB8] transition-colors duration-200"
              >
                Book a conversation
              </Link>
            </div>

            {/* Brand contact + copyright */}
            <div className="flex flex-col gap-5 lg:max-w-[340px]">
              <img
                src="/logo-full-white.png"
                alt="Sidpin Digital"
                className="h-8 w-auto object-contain self-start"
              />
              <div className="flex items-start gap-3 max-w-sm">
                <MapPin size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-[#6E8CFF]" />
                <address className="font-['Inter'] text-[14px] not-italic text-white/70 leading-relaxed">
                  1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan,
                  <br className="hidden sm:block" /> Rishikesh, Dehradun, Uttarakhand 249205, India
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} strokeWidth={2} className="shrink-0 text-[#6E8CFF]" />
                <a
                  href="tel:+917453869244"
                  className="font-['Inter'] text-[14px] text-white/70 hover:text-white transition-colors"
                >
                  074538 69244
                </a>
              </div>
              <p className="font-['Inter'] text-[13px] text-white/60 pt-3 border-t border-white/10">
                © 2026 Sidpin Digital. All rights reserved.
                <br />
                Udyam Reg. No. UDYAM-UK-05-0104688
                <br />
                <a href="mailto:sidpindigital@gmail.com" className="hover:text-white transition-colors">
                  sidpindigital@gmail.com
                </a>
              </p>
              <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-1 font-['Inter'] text-[13px] text-white/60">
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <Link href="/fair-usage-policy" className="hover:text-white transition-colors">
                  Fair Usage Policy
                </Link>
                <Link href="/pay" className="hover:text-white transition-colors">
                  Pay an Invoice
                </Link>
                <Link href="/refund-policy" className="hover:text-white transition-colors">
                  Refund Policy
                </Link>
                <Link href="/shipping-delivery-policy" className="hover:text-white transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
