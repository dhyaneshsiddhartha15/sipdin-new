import { t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CrmProduct from "@/components/home/CrmProduct";
import StartPrice from "@/components/services/StartPrice";
import FinalStep from "@/components/shared/FinalStep";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, PAD, WRAP } from "@/components/shared/styles";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Sidpin CRM: Our Own App for Small Businesses | Sidpin Digital",
  description:
    "Sidpin CRM keeps enquiries, bookings, bills and follow-ups in one place on your phone. Free to start, plans from ₹999 a month. Made by Sidpin Digital.",
  alternates: bothLanguages("/our-products"),
};

export default function OurProductsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[48px] pt-[124px] md:pb-[72px] md:pt-[176px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[820px] text-fg`} style={HEAD}>
              {t("Sidpin CRM, the app we make ourselves")}
            </h1>
            <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("We build software for clients. This one is our own, for small businesses that run on WhatsApp and a notebook.")}
            </p>
          </div>
        </section>
        <CrmProduct />
        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("Ready-made, or made for you?")}
            </h2>
            <div className="mt-7 grid gap-6 md:mt-10 md:grid-cols-2">
              <div className="rounded-3xl border border-line bg-bg p-6 md:p-9">
                <h3 className="text-[25px] font-semibold tracking-tight text-fg md:text-[30px]" style={HEAD}>
                  Sidpin CRM
                </h3>
                <p className="mt-1 text-[19px] font-semibold text-fg" style={HEAD}>
                  {t("Free to start, then from ₹999 a month")}
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                  {t("Choose this first. You can start today, and it already knows yoga schools, hotels, cafes, tours, gyms, shops and animal shelters.")}
                </p>
                <a href="https://sidpin.com/signup?plan=free" target="_blank" rel="noopener" className={`${BUTTON} ${BLUE} mt-6 w-full sm:w-auto`} style={HEAD}>
                  {t("Start free")}
                </a>
              </div>
              <div className="rounded-3xl border border-line bg-bg p-6 md:p-9">
                <h3 className="text-[25px] font-semibold tracking-tight text-fg md:text-[30px]" style={HEAD}>
                  {t("A CRM built for you")}
                </h3>
                <p className="mt-1 text-[19px] font-semibold text-fg" style={HEAD}>
                  <StartPrice service="crm" />
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                  {t("Choose this only when your work is different from everyone else's, or when many teams must use one system.")}
                </p>
                <Link href="/services/crm-solutions" className={`${BUTTON} mt-6 w-full border border-fg/40 text-fg hover:border-fg sm:w-auto`} style={HEAD}>
                  {t("See what you get")}
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <FinalStep title={t("Not sure which one you need?")} text={t("Tell us how you keep track of customers today. We will show you the app with your kind of business.")} message={t("Hello Sidpin Digital, I would like help choosing a CRM.\nMy business: \nHow I keep track of customers today: ")} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
