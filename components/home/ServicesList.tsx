/**
 * ServicesList — every service in four groups, named by what the customer gets.
 * Replaces the grid of twelve cards, which was more than five phone screens long.
 */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { ArrowRight } from "lucide-react";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const GROUPS = [
  {
    title: "Be seen",
    text: "So people remember you.",
    links: [
      { name: "Films and reels", href: "/services/video-production" },
      { name: "Video editing", href: "/services/video-editing" },
      { name: "Social media", href: "/services/social-media-management" },
      { name: "Design and branding", href: "/services/graphic-designing" },
    ],
  },
  {
    title: "Be found",
    text: "So new customers reach you.",
    links: [
      { name: "Google search (SEO)", href: "/services/seo" },
      { name: "Google Ads", href: "/services/ppc" },
      { name: "Facebook and Instagram ads", href: "/services/social-media-marketing" },
    ],
  },
  {
    title: "Sell online",
    text: "So they can buy or book.",
    links: [
      { name: "Websites", href: "/services/web-development" },
      { name: "Online stores", href: "/services/ecommerce-development" },
      { name: "Mobile apps", href: "/services/app-development" },
      { name: "App and website design", href: "/services/ui-ux-design" },
    ],
  },
  {
    title: "Stay organised",
    text: "So no customer is forgotten.",
    links: [
      { name: "CRM for your business", href: "/services/crm-solutions" },
      { name: "Automatic follow-ups", href: "/services/marketing-automation" },
      { name: "AI for your business", href: "/sidpin-ai" },
    ],
  },
];

export default function ServicesList() {
  return (
    <section aria-labelledby="services-title" className="w-full bg-bg py-[56px] md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <h2 id="services-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[50px]" style={HEAD}>
          {t("Need only one thing? That's fine too.")}
        </h2>
        <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
          {t("Start with what you need today, and add the rest when you are ready.")}
        </p>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-x-14 md:gap-y-12">
          {t(GROUPS).map((group) => (
            <div key={group.title}>
              <h3 className="text-[25px] font-semibold tracking-tight text-[#2A3CE8] md:text-[30px] dark:text-[#8CA6FF]" style={HEAD}>
                {group.title}
              </h3>
              <p className="mt-1 text-[16px] text-fg-2" style={BODY}>
                {group.text}
              </p>
              <ul className="mt-3 border-t border-line">
                {group.links.map((link) => (
                  <li key={link.name} className="border-b border-line">
                    <Link href={link.href} className="group flex min-h-[54px] items-center justify-between gap-4 text-[18px] font-medium text-fg transition-colors duration-200 hover:text-[#2A3CE8] dark:hover:text-[#8CA6FF]" style={HEAD}>
                      {link.name}
                      <ArrowRight size={18} aria-hidden className="shrink-0 text-fg-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
