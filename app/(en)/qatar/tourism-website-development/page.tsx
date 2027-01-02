import { t } from "#i18n";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { getCaseStudy } from "@/lib/caseStudies";
import { buildEnquiry } from "@/lib/enquiry";
import { planPrice } from "@/lib/servicePrices";
import { bothLanguages } from "@/lib/share";

/**
 * /qatar/tourism-website-development — landing page for Qatar tour, safari and transport companies.
 * Built around the Dohabus project. Only facts from the published case study: no invented results.
 */

export const metadata: Metadata = {
  title: "Tourism Website Development in Qatar | Sidpin Digital",
  description:
    "Booking websites for tour operators, desert safari and transport companies in Doha and across Qatar, by the team behind the Dohabus website.",
  alternates: bothLanguages("/qatar/tourism-website-development"),
  openGraph: {
    title: "Tourism Website Development in Qatar | Sidpin Digital",
    description: "Booking websites for Qatar tour operators, desert safari and transport companies. See our Dohabus project.",
    images: ["/share/dohabus-1.jpg"],
  },
};

const MESSAGE = "Hello Sidpin Digital, I run a tourism or transport business in Qatar and would like a free website check.\nMy website or Instagram: ";
const chat = () => buildEnquiry(t(MESSAGE), {}).chat;

const FEATURES = [
  { title: "Booking on your own website", text: "Guests choose the tour, the date and the number of people, and pay online or send a request." },
  { title: "Every tour, easy to compare", text: "Photos, length, pickup, what is included and the price, sorted by safari, city, sea and transfer." },
  { title: "English and Arabic", text: "Both languages, with Arabic pages that read from right to left." },
  { title: "A WhatsApp button on each tour", text: "So a guest can ask one question and book." },
  { title: "Made for the phone", text: "Most guests book during their trip, from the hotel or the car." },
  { title: "Ready for Google", text: "A page for each tour, for searches like “desert safari Doha”." },
];

const STEPS = [
  { title: "Free website check", text: "Send us your website or Instagram. You get a short, honest list of what to fix first." },
  { title: "Price in writing", text: "After one call, you get the work, the dates and a fixed price." },
  { title: "You see it as we build", text: "On a private link, before anything goes live." },
  { title: "Launch and help", text: "On your own domain. We stay available for changes." },
];

const QUESTIONS: FaqItem[] = [
  { q: "How much does it cost?", a: `A website with booking and online payment starts at ${planPrice("website", 2, "gulf").replace("From ", "")}. A simple website starts at ${planPrice("website", 0, "gulf")}. The exact price depends on the number of tours and languages, and you get it in writing.` },
  { q: "You are in India. How do we work together?", a: "On video calls, WhatsApp and a private link where you see the website grow. India is only two and a half hours ahead of Qatar, so our working days overlap." },
  { q: "Can you connect online payments?", a: "Yes. We connect a payment company that works with your bank, and we confirm it with you before you agree to the price." },
  { q: "Can we stay on GetYourGuide and similar sites?", a: "Yes. Your own website works next to them. The aim is more direct bookings, without their commission." },
];

export default function QatarTourismWebsitesPage() {
  const dohabus = t(getCaseStudy("case-studies", "dohabus-qatar-tourism-platform")!);
  return (
    <>
      <Navbar />
      <main>
        <section className="overflow-hidden bg-[#F4C400] pt-[124px] text-[#17130C] md:pt-[168px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[900px]`} style={HEAD}>
              {t("Let guests in Qatar book their tour with you")}
            </h1>
            <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed md:text-[21px]" style={BODY}>
              {t("We build booking websites for tour, safari and transport companies in Doha and across Qatar. We built the website of Dohabus.")}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={chat()} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-[#17130C] text-white hover:bg-black`} style={HEAD}>
                {t("Get a free website check")}
              </a>
              <Link href="/case-studies/dohabus-qatar-tourism-platform" className={`${BUTTON} border border-[#17130C]/60 hover:border-[#17130C]`} style={HEAD}>
                {t("See the Dohabus project")}
              </Link>
            </div>
            <Image src={dohabus.picture!.src} alt={dohabus.picture!.alt} width={dohabus.picture!.w} height={dohabus.picture!.h} priority sizes="(max-width: 1200px) 100vw, 1120px" className="mt-10 h-auto w-full rounded-t-xl shadow-[0_-10px_60px_-20px_rgba(0,0,0,0.5)] md:mt-14 md:rounded-t-3xl" />
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("Who owns your guest?")}
            </h2>
            <p className="mt-4 text-[20px] leading-relaxed text-fg md:text-[25px] lg:mt-1" style={BODY}>
              {t("Travel portals bring you bookings. They also take a commission on each one, and the guest stays their customer. Your own website gives you a second door, and that one is yours.")}
            </p>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What your website does")}
            </h2>
            <ul className="mt-6 grid md:mt-9 md:grid-cols-2 md:gap-x-12 lg:grid-cols-3">
              {t(FEATURES).map((feature) => (
                <li key={feature.title} className="border-t border-line py-5">
                  <h3 className="text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                    {feature.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-[#0C1424] text-white ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16`}>
            <div>
              <h2 className={H2} style={HEAD}>
                {t("Dohabus, on a phone")}
              </h2>
              <p className="mt-4 text-[18px] leading-relaxed text-white/85 md:text-[20px]" style={BODY}>
                {t("Dohabus has run sightseeing tours in Doha since 2013. Buses, safaris, city tours, cruises and transfers now sit on one website, with booking.")}
              </p>
              <Link href="/case-studies/dohabus-qatar-tourism-platform" className={`${BUTTON} ${BLUE} mt-6`} style={HEAD}>
                {t("Read the whole story")}
              </Link>
            </div>
            <ul className="mt-9 grid grid-cols-3 gap-3 md:gap-6 lg:mt-0">
              {dohabus.phones!.map((shot) => (
                <li key={shot.src}>
                  <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 1024px) 33vw, 210px" className="h-auto w-full rounded-xl border-[3px] border-[#2b3654] md:rounded-[24px] md:border-[5px]" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("How we work together")}
            </h2>
            <ol className="mt-6 grid md:mt-9 md:grid-cols-4 md:gap-8">
              {t(STEPS).map((step, index) => (
                <li key={step.title} className="flex gap-4 border-t border-line py-5 md:block">
                  <span className={`text-[34px] font-semibold leading-none md:text-[44px] ${LINK}`} style={HEAD} aria-hidden>
                    {index + 1}
                  </span>
                  <span className="block md:mt-4">
                    <span className="block text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                      {step.title}
                    </span>
                    <span className="mt-1.5 block text-[17px] leading-relaxed text-fg-2" style={BODY}>
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className={`${H2} text-fg`} style={HEAD}>
                {t("Good questions")}
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={t(QUESTIONS)} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={t("Send us your website. We'll check it for free.")} text={t("You get a short list of what stops guests from booking with you directly.")} message={t(MESSAGE)} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
