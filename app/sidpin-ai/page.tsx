import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { BODY, CallToAction, MainButton, PageHead, Points, Questions, Rows, Split, TextLink, type Row } from "@/components/site/Parts";
import { CRM_URL, whatsappUrl } from "@/lib/site";

const PATH = "/sidpin-ai";
const DESCRIPTION =
  "WhatsApp replies, reminders and follow-up set up for hotels, tour companies, clinics and shops, so no enquiry waits. By Sidpin Digital in Uttarakhand.";

export const metadata: Metadata = {
  title: "AI and Automation for Small Businesses | Sidpin Digital",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
};

const JOBS = [
  { title: "The first reply at night", text: "A guest asks for dates at 11 pm. They get your room types, prices and photos at once, and you confirm in the morning." },
  { title: "The follow-up you forget", text: "Two days after a quote with no answer, a polite message goes out. It stops as soon as the person replies." },
  { title: "The same question, forty times", text: "Timings, address, parking, price. The assistant answers these from a list that you write and approve." },
  { title: "The reminder before a visit", text: "Customers get the time, the place and a way to change it, so fewer people forget." },
  { title: "Copying from one place to another", text: "An enquiry from the website goes into your list by itself, with the name and number typed correctly." },
];

const KEEP = [
  { title: "Prices that are not on your list", text: "A person decides those. The assistant says that you will call." },
  { title: "Complaints", text: "An unhappy customer goes straight to you, with the whole conversation." },
  { title: "Payments and refunds", text: "The assistant can send your payment link. It never moves money." },
];

const START: Row[] = [
  { name: "Sidpin CRM", what: "Enquiries, follow-ups, bookings and bills in one app. The best first step for most businesses.", price: "Free plan, then from ₹999 a month", href: CRM_URL },
  { name: "Chat assistant", what: "Answers on WhatsApp or your website from your own list of facts, and hands over to you.", price: "Quote after a call", href: "/services/ai-chatbot" },
  { name: "Automatic follow-up", what: "Reminders, messages after a quote, and review requests after a visit.", price: "Quote after a call", href: "/services/marketing-automation" },
  { name: "Software made for you", what: "When your work does not fit any ready app.", price: "Quote after a call", href: "/services/software-development" },
];

const FAQ = [
  { q: "Will customers know they are talking to software?", a: "Yes. The first message says so. People are fine with a quick automatic answer when they know a person is close behind it." },
  { q: "What if it gives a wrong answer?", a: "It answers only from the facts you approve. When it is not sure, it says so and calls you. You can read every conversation." },
  { q: "Do I need this if I get ten enquiries a week?", a: "Probably not. Start with the free plan of Sidpin CRM and answer them yourself. We will tell you when it is worth paying for more." },
  { q: "Are WhatsApp messages free?", a: "WhatsApp charges businesses for some messages sent through its business service. We show you those charges before you begin, and you pay WhatsApp directly." },
];

const CHAT = whatsappUrl("Namaste Sidpin Digital, I want to save time on daily work.\nBusiness name:\nCity:\nThe work I repeat most:");

export default function SidpinAiPage() {
  return (
    <>
      <Navbar />
      <ServiceJsonLd name="AI and automation for small businesses" description={DESCRIPTION} path={PATH} areas={["Uttarakhand", "India", "United Arab Emirates", "Qatar"]} />
      <BreadcrumbJsonLd trail={[["AI and automation", PATH]]} />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead title="Less typing, more hosting" text="We set up the small jobs that eat your evening: first replies, reminders and follow-up. You keep the conversations that need a person.">
          <MainButton href={CHAT}>Tell us what you repeat</MainButton>
          <TextLink href={CRM_URL}>Try Sidpin CRM free</TextLink>
        </PageHead>
        <Split tint title="Five jobs to hand over first" text="Pick the one that costs you the most time. One is enough to begin.">
          <Points items={JOBS} numbered />
        </Split>
        <Split title="What stays with you" text="Software is good at being on time. It is not good at judgement.">
          <Points items={KEEP} />
        </Split>
        <Split tint title="Where to start" text="Begin with the smallest thing that solves the problem.">
          <Rows rows={START} />
        </Split>
        <Split title="Questions people ask">
          <Questions items={FAQ} />
        </Split>
        <CallToAction title="What do you type every day?" text="Send us the message you write most often. We will tell you if it can be done for you, and if it is worth the money." href={CHAT} label="Send it on WhatsApp" />
      </main>
      <Footer />
    </>
  );
}
