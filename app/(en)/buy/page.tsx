import { rich, t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { BUY_ITEMS, buyPath, rupees } from "@/lib/buy";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Buy Online: Websites, Films and Ads with Fixed Prices",
  description:
    "Buy your own website from ₹2,499, a website for ₹15,000, cafe reels for ₹6,999 or a hotel film from ₹18,000. Pay by UPI, card or net banking.",
  alternates: bothLanguages("/buy"),
};

const GROUPS = [...new Set(BUY_ITEMS.map((item) => item.group))];

export default function BuyListPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[48px] pt-[124px] md:pb-[72px] md:pt-[176px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[760px] text-fg`} style={HEAD}>
              {t("Know what you want? Buy it here")}
            </h1>
            <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("Fixed prices, paid online by UPI, card or net banking. You see what is included and what is not before you pay.")}
            </p>
          </div>
        </section>
        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} space-y-14 md:space-y-20`}>
            {GROUPS.map((group) => (
              <div key={group} className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
                <h2 className={`${H2} text-fg`} style={HEAD}>
                  {t(group)}
                </h2>
                <ul className="mt-5 border-t border-line lg:mt-2">
                  {t(BUY_ITEMS.filter((item) => item.group === group)).map((item) => (
                    <li key={item.slug} className="border-b border-line">
                      <Link href={buyPath(item)} className="group block py-5 md:grid md:grid-cols-[1fr_auto] md:gap-8">
                        <span>
                          <span className="block text-[21px] font-semibold leading-tight text-fg" style={HEAD}>
                            {item.name}
                          </span>
                          <span className="mt-1 block text-[16px] leading-relaxed text-fg-2" style={BODY}>
                            {item.line}
                          </span>
                        </span>
                        <span className="mt-2 flex items-center gap-2 whitespace-nowrap text-[23px] font-semibold text-fg md:mt-0 md:self-start" style={HEAD}>
                          {rupees(item.price)}
                          <ArrowRight size={20} aria-hidden className={`${LINK} transition-transform duration-200 group-hover:translate-x-1`} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-[17px] text-fg-2" style={BODY}>
              {rich("Have an invoice from us already? {0}", [<Link key="0" href="/pay" className={`inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4 ${LINK}`}>
                {t("Pay it here")}
              </Link>])}
            </p>
          </div>
        </section>
        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <FinalStep title={t("Need something else?")} text={t("Bigger websites, apps, SEO and social media are different for every business. Ask, and you get a price in writing.")} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
