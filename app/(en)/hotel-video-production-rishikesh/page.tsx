import { rich, t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, PAD, WRAP } from "@/components/shared/styles";
import Film from "@/components/work/Film";
import { BUY_ITEMS, buyPath, rupees } from "@/lib/buy";
import { buildEnquiry } from "@/lib/enquiry";
import { bothLanguages, sharePicture, sharing } from "@/lib/share";

/** /hotel-video-production-rishikesh — video shoots for hotels, homestays and retreats. Prices live in lib/buy.ts. */

const URL = "https://www.sidpin.digital/hotel-video-production-rishikesh";
const DESCRIPTION =
  "Films, reels and photos for hotels, homestays and retreats in Rishikesh, Haridwar and Dehradun. Shoots start at ₹18,000. See our work for Raga on the Ganges.";

export const metadata: Metadata = {
  title: "Hotel Video Production in Rishikesh | Sidpin Digital",
  description: DESCRIPTION,
  alternates: bothLanguages(URL),
  openGraph: sharing({ title: "Hotel Video Production in Rishikesh | Sidpin Digital", description: DESCRIPTION }, "/hotel-video-production-rishikesh", sharePicture("/work/home/raga-on-the-ganges-film.webp")),
};

const MESSAGE = "Hello Sidpin Digital, I want a video shoot for my property.\nProperty name: \nCity: \nNumber of rooms: ";
const chat = () => buildEnquiry(t(MESSAGE), {}).chat;

const PLANS = [
  { slug: "homestay-film", name: "Homestay", time: "Half a day, up to 5 rooms" },
  { slug: "hotel-film", name: "Hotel", time: "One full day" },
  { slug: "resort-film", name: "Resort or retreat", time: "Two days" },
].map((plan) => ({ ...plan, item: BUY_ITEMS.find((item) => item.slug === plan.slug)! }));

const SHOTS = [
  { title: "The arrival", text: "From the road to your door, so guests know what to expect and where to park." },
  { title: "The real room", text: "From the door to the window in one take, with the bathroom." },
  { title: "The actual view", text: "Filmed from the room they will get." },
  { title: "The food", text: "Breakfast being made and served." },
  { title: "The host", text: "A hello from the person who will welcome them." },
];

const STEPS = [
  { title: "Send us your property name", text: "We look at your website, Instagram and booking pages, and tell you which videos are missing." },
  { title: "Agree the plan and the price", text: "You get the shot list, the date and the price in writing." },
  { title: "We shoot around your guests", text: "Rooms first, food at meal times, and the outside in the best light." },
  { title: "You approve the film", text: "The files come ready for your website, Instagram and booking pages." },
];

const questions = (): FaqItem[] => [
  { q: "What changes the price?", a: "The number of rooms and places, the shoot days, models, travel and how many finished videos you need. For anything bigger than the three plans, we talk first and then write a price." },
  { q: "Is GST added?", a: "No. Sidpin Digital is not registered for GST at present, so no tax is added. Travel and stay outside Haridwar, Rishikesh and Dehradun are added to the price." },
  { q: "Can you shoot while guests are staying?", a: "Yes. We plan around check-in and check-out, and we do not film guests without their permission." },
  { q: "Do you fly a drone?", a: "Where it is allowed and the weather is safe. Some places near the river and the hills need permission, so we check before we promise it." },
  { q: "Can you post the videos for us too?", a: rich("Yes. {0} and ads are separate services with their own price.", [<Link href="/services/social-media-management" key="social" className="font-semibold underline underline-offset-4">{t("Social media")}</Link>]) },
];

export default function HotelVideoPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[56px] pt-[124px] md:pb-[88px] md:pt-[168px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[900px] text-fg`} style={HEAD}>
              {t("Hotel videos that show guests what they are booking")}
            </h1>
            <p className="mt-4 max-w-[660px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("We film hotels, homestays and retreats in Rishikesh, Haridwar and Dehradun. One main film, reels for Instagram and clips for your booking pages, from ₹18,000.")}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={chat()} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BLUE}`} style={HEAD}>
                {t("Ask for a date")}
              </a>
              <a href="#prices" className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
                {t("See prices")}
              </a>
            </div>
            <div className="mt-9 md:mt-12">
              <Film id="5jEn7CBPMf0" image="/work/home/raga-on-the-ganges-film.webp" alt={t("The Ganga running through a valley near Rishikesh")} name="Raga on the Ganges" />
              <p className="mt-3 text-[16px] text-fg-2" style={BODY}>
                {t("Our film for Raga on the Ganges, a resort near Rishikesh. 1 minute 9 seconds.")}
              </p>
            </div>
          </div>
        </section>

        <section id="prices" className={`scroll-mt-16 bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What a shoot costs")}
            </h2>
            <p className="mt-3 max-w-[620px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              {t("Agree a date with us, then pay online if you like. If your property needs more, we write a price for it.")}
            </p>
            <ul className="mt-7 grid gap-5 md:mt-10 md:grid-cols-3">
              {t(PLANS).map((plan) => (
                <li key={plan.slug} className="flex flex-col rounded-3xl border border-line bg-bg p-6 md:p-7">
                  <h3 className="text-[23px] font-semibold leading-tight text-fg" style={HEAD}>
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-[16px] text-fg-2" style={BODY}>
                    {plan.time}
                  </p>
                  <p className="mt-5 text-[44px] font-semibold leading-none tracking-tight text-fg" style={HEAD}>
                    {rupees(plan.item.price)}
                  </p>
                  <ul className="mb-6 mt-5 space-y-2.5 border-t border-line pt-5 text-[17px] leading-snug text-fg" style={BODY}>
                    {plan.item.gets.map((get) => (
                      <li key={get}>{get}</li>
                    ))}
                  </ul>
                  <Link href={buyPath(plan.item)} className={`${BUTTON} ${BLUE} mt-auto w-full`} style={HEAD}>
                    {t("Book this shoot")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-2 lg:items-center lg:gap-16`}>
            <div>
              <h2 className={`${H2} text-fg`} style={HEAD}>
                {t("The five things guests look for")}
              </h2>
              <dl className="mt-6 border-t border-line">
                {t(SHOTS).map((shot) => (
                  <div key={shot.title} className="border-b border-line py-4">
                    <dt className="text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                      {shot.title}
                    </dt>
                    <dd className="mt-1 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                      {shot.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mt-9 lg:mt-0">
              <Film id="C_1qnbg2_0w" image="/clients/raga-on-the-ganges.webp" alt={t("Three people meditating on stone steps beside the green Ganga at Raga on the Ganges")} name={t("Raga on the Ganges, rooms and gardens")} />
              <p className="mt-3 text-[16px] text-fg-2" style={BODY}>
                {t("A shorter film for the same resort. 45 seconds.")}
              </p>
            </div>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("How it works")}
            </h2>
            <ol className="mt-6 grid md:mt-9 md:grid-cols-4 md:gap-8">
              {t(STEPS).map((step, index) => (
                <li key={step.title} className="flex gap-4 border-t border-line py-5 md:block">
                  <span className="text-[34px] font-semibold leading-none text-[#2A3CE8] dark:text-[#8CA6FF] md:text-[44px]" style={HEAD} aria-hidden>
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
                {t("Questions owners ask")}
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={t(questions())} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={t("Send us your property name")} text={t("We tell you which videos are missing from your page. That check is free.")} message={t(MESSAGE)} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
