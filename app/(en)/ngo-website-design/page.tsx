import { t, to } from "#i18n";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import TryDesign from "@/components/ready/TryDesign";
import CrmFlow from "@/components/work/CrmFlow";
import StudyCard from "@/components/work/StudyCard";
import { getCaseStudy, SHELTER_STEPS } from "@/lib/caseStudies";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";
import { bothLanguages, sharePicture, sharing } from "@/lib/share";

/** /ngo-website-design — websites and Sidpin CRM for NGOs, trusts and animal shelters. */

const URL = "https://www.sidpin.digital/ngo-website-design";
const TITLE = "NGO Website Design, with Donations Run from Your Phone";
const DESCRIPTION =
  "Websites for NGOs, trusts and animal shelters in India. Show people where their money goes, and keep it up to date from an app on your phone. See a real one.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: bothLanguages(URL),
  openGraph: sharing({ title: TITLE, description: DESCRIPTION }, "/ngo-website-design", sharePicture("/work/rescue/home.webp")),
};

const MESSAGE = "Namaste Sidpin Digital, I am with an NGO.\nName: \nCity: \nWhat we do: \nInstagram or website: ";
const chat = () => buildEnquiry(t(MESSAGE), {}).chat;
const STORY = "/case-studies/rescue-by-anuj-animal-rescue-website";
const APP = "https://sidpin.com/solutions/ngos-animal-rescue";

const DOUBTS = [
  { ask: "Are these people real?", answer: "Your team, your place, your registration and photos of your own work. No stock photos." },
  { ask: "Where will my money go?", answer: "What ₹500 or ₹5,000 pays for, and an open page with your bills and donations." },
  { ask: "What happened after I gave?", answer: "A page for each animal or project, with a diary that keeps going." },
  { ask: "How do I pay?", answer: "By UPI or bank, straight to your own account. The money never passes through us." },
];

const KINDS = [
  {
    title: "Animal shelters and rescuers",
    text: "Everything here is ready today.",
    gets: ["A page, a number and a diary for each animal", "Donations for one animal or for all", "A form to report an injured animal, with photo and place", "Adoption and volunteer requests in one list", "First aid advice for people who find an animal"],
  },
  {
    title: "Schools, health, food and other NGOs",
    text: "Donations, receipts, volunteers and bills work the same way. We plan your project pages with you.",
    gets: ["A page for each project, with photos and news", "Donations with a receipt and a thank-you message", "Volunteers and enquiries in one list", "Bills and expenses, ready to show to donors", "Your team, your registration and your yearly reports"],
  },
];

/** Replaced by a WhatsApp link in the language of the page. */
const ASK = "ask";

const PRICES = [
  {
    name: "The app alone",
    price: "Free",
    text: "For one person who wants to stop keeping everything in chats and notebooks.",
    gets: ["One login, with no time limit", "Animals, diary, donations, bills and volunteers", "Works without a website"],
    label: "See the app",
    href: APP,
  },
  {
    name: "A simple website",
    price: `From ${rupees(READY.own)}`,
    text: "For an NGO that needs a proper page to show people. You pay once.",
    gets: [`${rupees(READY.own)} if you make it yourself in our website builder`, `From ${planPrice("website", 0)} if we design it for you, with up to 6 pages`, "Your own UPI code for donations"],
    label: "Start in the builder",
    href: "/website-builder?design=ngo",
  },
  {
    name: "A website run from the app",
    price: "Priced after we talk",
    text: "Like the one we made for Rescue by Anuj. The price depends on the pages, the forms and the photos you have.",
    gets: ["A page for each animal or project", "You add it on the phone, the website shows it", "Plus the app: ₹999 a month, or ₹1,999 with the WhatsApp inbox"],
    label: "Ask for a price",
    href: ASK,
  },
];

const QUESTIONS: FaqItem[] = [
  { q: "Do we have to be a registered NGO?", a: "Not for the website or the app. You do need it for 80G tax receipts, for money from abroad and for Google's free ads." },
  { q: "Can we give 80G receipts?", a: "If your NGO has 80G approval, the receipt from the app shows your approval number. If not, the receipt says clearly that it is not for tax. Your accountant can tell you about the yearly certificate for donors." },
  { q: "Can people abroad give?", a: "Money from foreign citizens, and that includes OCI card holders, needs FCRA registration or prior permission from the Ministry of Home Affairs. Indian citizens living abroad can give from their own savings. We build the page so each person sees what applies to them. Please confirm your own case with your accountant." },
  { q: "Will donors' phone numbers be public?", a: "No. Phone numbers, emails and PAN stay in the app. A donor's name shows on the website only if you switch it on for that donation." },
  { q: "Can we show the children or patients we help?", a: "Show the work instead: the class, the meal, the building. A child's or patient's face or name should go online only with written permission." },
  { q: "Do you work outside Uttarakhand?", a: "Yes. We plan on WhatsApp and by video call, in Hindi or English." },
];

export default function NgoPage() {
  const proof = [getCaseStudy("case-studies", "rescue-by-anuj-animal-rescue-website"), getCaseStudy("case-studies", "akhil-bhartiya-shri-shyam-akhada-parishad")];
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[56px] pt-[124px] md:pb-[88px] md:pt-[168px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[900px] text-fg`} style={HEAD}>
              {t("NGO websites that show people where their money goes")}
            </h1>
            <p className="mt-4 max-w-[660px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("We design your website and connect it to an app on your phone. You add a photo and two lines, and people see what their help did.")}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={chat()} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BLUE}`} style={HEAD}>
                {t("Tell us about your NGO")}
              </a>
              <Link href={STORY} className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
                {t("See a real one")}
              </Link>
            </div>

            <div className="mt-9 grid gap-4 md:mt-12 md:grid-cols-[2.05fr_1fr] md:gap-6">
              <figure className="flex flex-col overflow-hidden rounded-3xl" style={{ background: "linear-gradient(160deg,#FFD471 0%,#FFB73A 100%)" }}>
                <figcaption className="px-6 pt-6 text-[17px] font-semibold text-[#0A1B33] md:px-9 md:pt-8 md:text-[19px]" style={HEAD}>
                  {t("The website people see")}
                </figcaption>
                <div className="mt-auto ps-6 pt-5 md:ps-9 md:pt-7">
                  <Image src="/work/rescue/home.webp" alt={t("The Rescue by Anuj website on a computer: Anuj holding a dog in front of green hills")} width={1600} height={956} priority sizes="(max-width: 768px) 100vw, 760px" className="block h-auto w-full rounded-ss-xl md:rounded-ss-2xl" />
                </div>
              </figure>
              <figure className="flex flex-col overflow-hidden rounded-3xl bg-[#DDE9E1]">
                <figcaption className="px-6 pt-6 text-[17px] font-semibold text-[#0A1B33] md:px-7 md:pt-8 md:text-[19px]" style={HEAD}>
                  {t("The app you keep it with")}
                </figcaption>
                <div className="mx-auto mt-5 h-[360px] w-[62%] max-w-[250px] overflow-hidden rounded-t-[28px] border-[5px] border-b-0 border-[#14161c] md:mt-7 md:h-auto md:min-h-0 md:w-[74%] md:flex-1 md:basis-0">
                  <Image src="/ngo/ngo-m.webp" alt={t("Sidpin CRM on a phone, shown with a sample animal shelter")} width={560} height={1148} priority sizes="250px" className="block h-auto w-full" />
                </div>
              </figure>
            </div>
            <p className="mt-4 text-[16px] leading-relaxed text-fg-2" style={BODY}>
              {t("Rescue by Anuj, Rishikesh, and Sidpin CRM, our own app. The app is shown with a sample shelter.")}
            </p>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What people want to know before they give")}
            </h2>
            <dl className="mt-6 border-t border-line lg:mt-2">
              {t(DOUBTS).map((row) => (
                <div key={row.ask} className="border-b border-line py-5">
                  <dt className="text-[22px] font-semibold leading-tight text-fg md:text-[25px]" style={HEAD}>
                    &ldquo;{row.ask}&rdquo;
                  </dt>
                  <dd className="mt-2 text-[17px] leading-relaxed text-fg-2 md:text-[18px]" style={BODY}>
                    {row.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`bg-[#F6F1EA] dark:bg-[#14110B] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} max-w-[820px] text-fg`} style={HEAD}>
              {t("You look after the work. The website keeps up.")}
            </h2>
            <p className="mt-3 max-w-[660px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("A website only helps if someone keeps it going. This one runs from Sidpin CRM, an app one person can use between two jobs.")}
            </p>
            <CrmFlow steps={t(SHELTER_STEPS)} note={t("The real app and a real website, shown with a sample shelter.")} />
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What we make for you")}
            </h2>
            <ul className="mt-7 grid gap-10 md:mt-10 md:grid-cols-2 md:gap-14">
              {t(KINDS).map((kind) => (
                <li key={kind.title}>
                  <h3 className="text-[25px] font-semibold leading-tight tracking-tight text-fg md:text-[30px]" style={HEAD}>
                    {kind.title}
                  </h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                    {kind.text}
                  </p>
                  <ul className="mt-5 border-t border-line text-[18px] leading-snug text-fg" style={BODY}>
                    {kind.gets.map((get) => (
                      <li key={get} className="border-b border-line py-3.5">
                        {get}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("Two we have made")}
            </h2>
            <ul className="mt-6 grid gap-8 md:mt-9 md:grid-cols-2">
              {proof.map((study) => study && (
                <li key={study.slug}>
                  <StudyCard study={study} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-[#F6F1EA] dark:bg-[#14110B] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} max-w-[820px] text-fg`} style={HEAD}>
              {t("See one with your NGO's name on it")}
            </h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              {t("A finished website with a page for each animal and donations by UPI. For a school, a kitchen or a health project, change the words and the photos.")}
            </p>
            <div className="mt-8 md:mt-12">
              <TryDesign design="ngo" yours={t("Your NGO")} />
            </div>
          </div>
        </section>

        <section id="prices" className={`scroll-mt-16 bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What it costs")}
            </h2>
            <p className="mt-3 max-w-[620px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
              {t("Start with the smallest one that helps. You can move up later and keep your records.")}
            </p>
            <ul className="mt-7 grid gap-5 md:mt-10 md:grid-cols-3">
              {t(PRICES.map((plan) => (plan.href === ASK ? { ...plan, href: chat() } : plan))).map((plan) => (
                <li key={plan.name} className="flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-7">
                  <h3 className="text-[19px] font-semibold leading-tight text-fg" style={HEAD}>
                    {plan.name}
                  </h3>
                  <p className="mt-3 text-[32px] font-semibold leading-none tracking-tight text-fg" style={HEAD}>
                    {plan.price}
                  </p>
                  <p className="mt-4 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                    {plan.text}
                  </p>
                  <ul className="mb-6 mt-5 space-y-2.5 border-t border-line pt-5 text-[17px] leading-snug text-fg" style={BODY}>
                    {plan.gets.map((get) => (
                      <li key={get}>{get}</li>
                    ))}
                  </ul>
                  <a
                    href={to(plan.href)}
                    {...(plan.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`}
                    style={HEAD}
                  >
                    {plan.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#0C1424] py-[56px] text-white md:py-[88px]">
          <div className={`${WRAP} lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16`}>
            <div>
              <h2 className={H2} style={HEAD}>
                {t("Google gives NGOs free ads. A good website is one of the conditions.")}
              </h2>
              <p className="mt-4 max-w-[600px] text-[18px] leading-relaxed text-white/85 md:text-[20px]" style={BODY}>
                {t("Registered nonprofits that qualify can get up to US$10,000 a month in Google Search ads. Google decides who gets it, so we can't promise it. We can get your website ready, help you apply and run the ads.")}
              </p>
            </div>
            <ul className="mt-6 text-[18px] font-semibold lg:mt-0" style={BODY}>
              <li>
                <a href="https://www.google.com/grants/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                  {t("Read about Google Ad Grants")}
                </a>
              </li>
              <li>
                <Link href="/services/ppc" className="inline-flex min-h-[48px] items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                  {t("How we run Google Ads")}
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <h2 className={`${H2} text-fg`} style={HEAD}>
                {t("Questions NGOs ask")}
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={t(QUESTIONS)} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title={t("Send us your Instagram or website")} text={t("We look at it the way a donor would and tell you what is missing. That check is free. Write in Hindi or English.")} message={t(MESSAGE)} />
              <Link href="/services/crm-solutions" className={`mt-5 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                {t("CRM for other kinds of work")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
