import { rich, t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreakEven from "@/components/campaign/BreakEven";
import SolarEnquiryForm from "@/components/campaign/SolarEnquiryForm";
import { bothLanguages } from "@/lib/share";

/** /solar-enquiries — landing page for solar installers in Uttarakhand (ads management offer). */

export const metadata: Metadata = {
  title: "Site-Visit Enquiries for Solar Installers in Uttarakhand",
  description:
    "Google or Meta ads, an enquiry page and weekly reports for solar installers in Dehradun, Rishikesh and Haridwar. ₹18,000 a month plus ad spend.",
  alternates: bothLanguages("/solar-enquiries"),
};

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const INCLUDED = [
  { title: "Ads on one platform", text: "Google if people near you are already searching for solar, Meta if they need to see it first. We tell you which and why." },
  { title: "An enquiry page", text: "Asks for area, monthly bill and roof type, then sends the enquiry to your WhatsApp." },
  { title: "Three ads", text: "Made from your real installations and your real prices. No stock rooftops." },
  { title: "Call and form tracking", text: "You see which ad brought which enquiry." },
  { title: "Weekly check, monthly report", text: "Spend, enquiries and cost per enquiry in plain language." },
];

const STEPS = [
  { title: "Free page check", text: "We open your website and ads the way a customer would and show you what is stopping enquiries." },
  { title: "You approve", text: "Nothing runs until you have approved the ads, the page and the daily budget." },
  { title: "Ads go live", text: "Ad money is paid by you, straight to Google or Meta, from your own account." },
  { title: "We improve it weekly", text: "Weak ads are stopped. After 30 days you decide whether to continue." },
];

const FAQ = [
  { q: "Do you guarantee a number of enquiries?", a: "No, and be careful of anyone who does. Cost per enquiry depends on your area, price and season. You will see the exact spend and enquiries every week." },
  { q: "Who owns the ad account?", a: "You do. If you stop working with us, the account, its history and the enquiries stay with you." },
  { q: "What do you need from us?", a: "Photos of real installations, your prices, your service area, and one person who calls new enquiries back quickly." },
];

export default function SolarEnquiriesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <section className="rounded-b-[40px] bg-[#12245c] pb-16 pt-32 md:rounded-b-[52px] md:pb-20 md:pt-40">
          <div className="mx-auto grid max-w-[1120px] gap-10 px-6 md:px-10 lg:grid-cols-[1fr_400px] lg:gap-16">
            <div>
              <h1 className="text-[40px] font-semibold leading-[1.06] tracking-tight text-white md:text-[60px]" style={HEAD}>
                {t("More site-visit enquiries for your solar business")}
              </h1>
              <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/80">
                {t("We run the ads, build the enquiry page and report every week. You do the site visits. For solar installers in Dehradun, Rishikesh and Haridwar.")}
              </p>
              <p className="mt-8 text-[22px] font-semibold text-white" style={HEAD}>
                {t("₹18,000 a month, plus ad spend")}
              </p>
              <p className="mt-1 max-w-md text-[15px] leading-relaxed text-white/70">{t("We suggest starting with about ₹500 a day in ads, paid directly to Google or Meta.")}</p>
              <Link href="/buy/ads-first-month" className="mt-3 inline-flex min-h-[48px] items-center text-[17px] font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
                {t("Already decided? Pay the first month online")}
              </Link>
            </div>
            <SolarEnquiryForm />
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 md:py-24">
          <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={HEAD}>{t("What you get")}</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {t(INCLUDED).map((i) => (
              <div key={i.title} className="grid gap-1 py-5 md:grid-cols-[280px_1fr] md:gap-8">
                <dt className="text-[18px] font-semibold" style={HEAD}>{i.title}</dt>
                <dd className="text-[16px] leading-relaxed text-fg-2">{i.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-surface-2">
          <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 md:py-24">
            <BreakEven />
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 md:py-24">
          <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={HEAD}>{t("Work we have done in Uttarakhand")}</h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-fg-2">
            {t("We have not run a solar campaign yet, so we will not show you solar results. This is what we have done for other businesses.")}
          </p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-[44px] font-semibold tracking-tight text-brand" style={HEAD}>{t("213 calls")}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-fg-2">
                {t("In 5 months for Nautiyal Drilling Co., a borewell contractor in Rishikesh and Haridwar. This came from their Google Business Profile, not from ads.")}
              </p>
            </div>
            <div>
              <p className="text-[44px] font-semibold tracking-tight text-brand" style={HEAD}>{t("10–12× return")}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-fg-2">
                {rich("On Meta ad spend for Rudradharma, an online Rudraksha store. {0}", [<Link key="0" href="/case-studies/rudradharma-spiritual-ecommerce" className="font-semibold text-brand hover:underline">{t("Read the case study")}</Link>])}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-surface-2">
          <div className="mx-auto grid max-w-[1120px] gap-14 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-2">
            <div>
              <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={HEAD}>{t("How the first 30 days work")}</h2>
              <ol className="mt-8 space-y-6">
                {t(STEPS).map((s, n) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="w-6 shrink-0 text-[18px] font-semibold text-brand" style={HEAD}>{n + 1}</span>
                    <div>
                      <h3 className="text-[18px] font-semibold" style={HEAD}>{s.title}</h3>
                      <p className="mt-1 text-[16px] leading-relaxed text-fg-2">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={HEAD}>{t("Questions installers ask")}</h2>
              <dl className="mt-8 space-y-6">
                {t(FAQ).map((f) => (
                  <div key={f.q}>
                    <dt className="text-[18px] font-semibold" style={HEAD}>{f.q}</dt>
                    <dd className="mt-1 text-[16px] leading-relaxed text-fg-2">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
