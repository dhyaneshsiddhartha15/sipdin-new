import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HowReady from "@/components/ready/HowReady";
import DesignTile from "@/components/ready/DesignTile";
import Faq from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { rupees } from "@/lib/money";
import { NICHES, READY, READY_FAQ } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";
import { sharing } from "@/lib/share";

/** /ready-websites — all ready-made designs, and an honest comparison with a website made only for you. */

const URL = "https://www.sidpin.digital/ready-websites";
const TITLE = `Ready-Made Websites for Small Businesses from ${rupees(READY.onePage)}`;
const DESCRIPTION = `Type your business name and see it on a finished website. Designs for hotels, cafes, yoga schools, gyms and travel companies. From ${rupees(READY.onePage)}.`;

export const metadata: Metadata = { title: TITLE, description: DESCRIPTION, alternates: { canonical: URL }, openGraph: sharing({ title: TITLE, description: DESCRIPTION }, "/ready-websites", "/share-card?design=stay") };

const ROWS: [string, string, string][] = [
  ["Price", `${rupees(READY.onePage)} or ${rupees(READY.full)}`, `From ${planPrice("website", 0)}`],
  ["Each year after", `${rupees(READY.onePageYear)} or ${rupees(READY.fullYear)}`, "Domain and hosting, in your own name"],
  ["Time", "3 to 7 working days", "2 to 4 weeks"],
  ["Design", "Others can use the same layout", "Only yours"],
  ["Words and photos", "You send them", "We help you with both"],
  ["Good for", "People who already have your name", "Finding people who don't know you yet"],
];

export default function ReadyWebsitesPage() {
  return (
    <>
      <Navbar />
      <main dir="ltr" lang="en">
        <section className="bg-bg pb-[56px] pt-[124px] md:pb-[96px] md:pt-[176px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[860px] text-fg`} style={HEAD}>
              See your website before you pay for it
            </h1>
            <p className="mt-4 max-w-[660px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              Pick your kind of business, type your name and look at the finished website. Ready-made from {rupees(READY.onePage)}.
            </p>
            <ul className="mt-9 grid gap-x-6 gap-y-9 sm:grid-cols-2 md:mt-14 lg:grid-cols-6">
              {NICHES.map((niche, index) => (
                <li key={niche.key} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <Link href={niche.path} className="group block rounded-2xl">
                    <DesignTile design={niche.key} yours={niche.yours} />
                    <span className="mt-4 flex items-center justify-between gap-3 text-[23px] font-semibold leading-tight text-fg" style={HEAD}>
                      {niche.name}
                      <ArrowRight size={22} aria-hidden className={`${LINK} shrink-0 transition-transform duration-200 group-hover:translate-x-1`} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-9 text-[18px] text-fg" style={BODY}>
              Run an NGO or a shelter?{" "}
              <Link href="/ngo-website-design" className={`inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4 ${LINK}`}>
                See the website made for that
              </Link>
            </p>
          </div>
        </section>

        <HowReady />

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} max-w-[760px] text-fg`} style={HEAD}>
              Ready-made, or made only for you?
            </h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              Both are good websites. They do different jobs, so choose by what you need now.
            </p>
            <table className="mt-7 w-full border-collapse text-left text-[16px] text-fg md:mt-10 md:text-[18px]" style={BODY}>
              <thead>
                <tr className="border-b border-line">
                  <td className="hidden md:table-cell" />
                  <th scope="col" className="w-1/2 py-3 pe-3 text-[20px] font-semibold md:w-[36%] md:text-[23px]" style={HEAD}>Ready-made</th>
                  <th scope="col" className="w-1/2 py-3 text-[20px] font-semibold md:w-[36%] md:text-[23px]" style={HEAD}>Made for you</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, ready, own]) => (
                  <tr key={label} className="border-b border-line align-top">
                    <th scope="row" className="hidden py-4 pe-4 font-medium text-fg-2 md:table-cell">{label}</th>
                    <td className="py-4 pe-3 leading-snug"><span className="mb-1 block text-[15px] text-fg-2 md:hidden">{label}</span>{ready}</td>
                    <td className="py-4 leading-snug"><span aria-hidden className="mb-1 block text-[15px] md:hidden">&nbsp;</span>{own}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href="/services/web-development" className={`mt-6 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
              See websites made for you
            </Link>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className={`${H2} text-fg`} style={HEAD}>
                Before you decide
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={READY_FAQ} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title="Your business is not in the list?" text="Tell us what you run. If many people ask for it, we make that design next." message={"Namaste Sidpin Digital, I am looking for a ready-made website.\nMy business: \nCity: "} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
