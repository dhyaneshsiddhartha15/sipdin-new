import { t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { NearYou } from "@/components/shared/CityLinks";
import CustomSolutionForm from "@/components/services/CustomSolutionForm";
import StartPrice from "@/components/services/StartPrice";
import { serviceCategories, type Service } from "@/lib/services";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Video, Marketing, Website & Design Services | Sidpin Digital",
  description:
    "Websites, online stores, apps, films, social media, ads, Google search and CRM for businesses in Haridwar, Rishikesh and Dehradun. Clear prices, one team.",
  alternates: bothLanguages("/services"),
};

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

/** Most owners come with a problem, not with the name of a service. */
const NEEDS = [
  { need: "Nobody finds me on Google", href: "/services/seo", answer: "Google search (SEO)" },
  { need: "I need customers this month", href: "/services/ppc", answer: "Google Ads" },
  { need: "My website looks old, or I don't have one", href: "/services/web-development", answer: "Websites" },
  { need: "I have no time for Instagram", href: "/services/social-media-management", answer: "Social media" },
  { need: "My place looks better than my photos", href: "/services/video-production", answer: "Films and reels" },
  { need: "I forget to call people back", href: "/services/crm-solutions", answer: "CRM for your business" },
];

function Price({ service }: { service: Service }) {
  if (service.price.kind === "plans" && service.price.start) return <>{service.price.start}</>;
  if (service.price.kind === "plans") return <StartPrice service={service.price.service} />;
  if (service.price.kind === "list") return <>{service.price.start ?? service.price.rows[0].price}</>;
  return <>{t("Ask for a price")}</>;
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[48px] pt-[124px] md:pb-[80px] md:pt-[180px]">
          <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
            <h1 className="max-w-[820px] text-balance text-[40px] font-semibold leading-[1.05] tracking-tight text-fg md:text-[64px]" style={HEAD}>
              {t("What do you want to fix first?")}
            </h1>
            <p className="mt-4 max-w-[600px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("Choose the one that sounds like you. Start with that, and add the rest when you are ready.")}
            </p>
            <ul className="mt-8 grid border-t border-line md:mt-12 md:grid-cols-2 md:gap-x-12">
              {t(NEEDS).map((item) => (
                <li key={item.need} className="border-b border-line">
                  <Link href={item.href} className="group flex min-h-[84px] items-center justify-between gap-5 py-4">
                    <span>
                      <span className="block text-[20px] font-semibold leading-tight text-fg md:text-[23px]" style={HEAD}>
                        {item.need}
                      </span>
                      <span className="mt-1 block text-[16px] font-medium text-[#2A3CE8] dark:text-[#8CA6FF]" style={BODY}>
                        {item.answer}
                      </span>
                    </span>
                    <ArrowRight size={22} aria-hidden className="shrink-0 text-fg-2 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line bg-surface py-[56px] md:py-[96px]">
          <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
            <h2 className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[48px]" style={HEAD}>
              {t("Everything we do, with prices")}
            </h2>
            <div className="mt-8 space-y-10 md:mt-12 md:space-y-14">
              {t(serviceCategories)
                .filter((group) => !group.hidden)
                .map((group) => (
                  <div key={group.name} id={group.name.startsWith("AI") ? "ai" : undefined} className="scroll-mt-28 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16">
                    <div>
                      <h3 className="text-[25px] font-semibold tracking-tight text-[#2A3CE8] md:text-[30px] dark:text-[#8CA6FF]" style={HEAD}>
                        {group.name}
                      </h3>
                      <p className="mt-1 text-[16px] text-fg-2" style={BODY}>
                        {group.text}
                      </p>
                    </div>
                    <ul className="mt-3 border-t border-line lg:mt-0">
                      {group.services.map((service) => (
                        <li key={service.slug} className="border-b border-line">
                          <Link href={`/services/${service.slug}`} className="group flex min-h-[64px] items-center justify-between gap-4 py-3 text-fg transition-colors duration-200 hover:text-[#2A3CE8] dark:hover:text-[#8CA6FF]">
                            <span className="text-[18px] font-semibold leading-snug md:text-[20px]" style={HEAD}>
                              {service.name}
                            </span>
                            <span className="shrink-0 text-end text-[15px] text-fg-2 md:text-[16px]" style={BODY}>
                              <Price service={service} />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="overflow-x-clip bg-[#F2F6FF] py-[72px] md:py-[104px] dark:bg-[#0E1428]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-24 px-[20px] md:px-[40px] lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[48px]" style={HEAD}>
                {t("Not sure what you need?")}
              </h2>
              <p className="mt-4 text-[18px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
                {t("Write one or two lines about your business. We tell you what we would do first, what it costs, and if you don't need us yet, we tell you that too.")}
              </p>
            </div>
            <CustomSolutionForm />
          </div>
        </section>
        <NearYou className="bg-bg" />
      </main>
      <Footer />
    </>
  );
}
