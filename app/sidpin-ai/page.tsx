import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import StudyCard from "@/components/work/StudyCard";
import { getAllCaseStudies } from "@/lib/caseStudies";
import { buildEnquiry } from "@/lib/enquiry";
import { getServiceBySlug } from "@/lib/services";

export const metadata: Metadata = {
  title: "Sidpin.ai: AI Chatbots and Automation for Businesses | Sidpin Digital",
  description:
    "AI for jobs that take too long: answering customers, sorting enquiries, finding answers in your files. See prices from ₹1,50,000, and when you don't need AI at all.",
  alternates: { canonical: "/sidpin-ai" },
};

/** The reader's problem first, then the service that fits. Prices come from lib/services.ts. */
const JOBS = [
  { problem: "Customers ask the same things all day", slug: "ai-chatbot" },
  { problem: "Enquiries wait too long for a reply", slug: "marketing-automation" },
  { problem: "My team copies the same things between tools", slug: "ai-integration" },
  { problem: "Nobody can find the answer in our files", slug: "generative-ai" },
  { problem: "I guess how much stock or staff I need", slug: "machine-learning" },
  { problem: "My app needs a smart feature", slug: "ai-development" },
  { problem: "I want to build an AI product and sell it", slug: "ai-saas" },
];

const NOT_NEEDED = [
  { title: "A few messages a day", text: "Quick replies in WhatsApp Business are free. Set up ten good answers and you are done." },
  { title: "Help with writing", text: "Use ChatGPT or Claude directly. It costs far less than building something." },
  { title: "Customers in a notebook", text: "You need a list, not AI. Sidpin CRM is free to start." },
];

const STEPS = [
  { title: "Choose one job", text: "The one that takes the most time. We agree how we will know it is better." },
  { title: "Try a small version", text: "Your own team uses it with real questions. You see where it is right and where it is wrong." },
  { title: "Grow it only if it helps", text: "If it saves no time, you stop there." },
];

const QUESTIONS: FaqItem[] = [
  { q: "Can AI give my customers a wrong answer?", a: "Yes, any AI can. We limit it to your own information, test it with real questions and let it pass the chat to a person when it isn't sure." },
  { q: "Is there a monthly cost?", a: "Yes. AI and WhatsApp charge a small amount for each message. We show you an estimate before you start, and you can set a limit." },
  { q: "Who can see our data?", a: "Only the people you choose. We agree what the AI may read before we start." },
  { q: "Will it speak Hindi?", a: "Yes. English, Hindi and other languages. We test each one with your real questions." },
  { q: "How long does it take?", a: "A first chatbot usually takes 4 to 6 weeks. The dates are written in your proposal." },
];

const SHOWN = ["wafeeq-inclusive-digital-learning", "solbit-crm-ai-business-os", "rescue-by-anuj-animal-rescue-website"];
const CHAT = [
  { from: "them", text: "Hi, any room for this Saturday?" },
  { from: "ai", text: "Yes. A river-view room is free on Saturday, with breakfast. How many people?" },
  { from: "them", text: "2 adults, 1 child" },
  { from: "ai", text: "Good. May I have your name? I'll ask the front desk to confirm in the morning." },
];

const startPrice = (slug: string) => {
  const service = getServiceBySlug(slug);
  if (!service) return "";
  return service.price.kind === "list" ? service.price.rows[0].price : "Ask for a price";
};

export default function SidpinAiPage() {
  const proof = SHOWN.map((slug) => getAllCaseStudies().find((study) => study.slug === slug)!);
  return (
    <>
      <Navbar />
      <main dir="ltr" lang="en">
        <section className="bg-[#0A0F24] pb-[60px] pt-[124px] text-white md:pb-[104px] md:pt-[176px]">
          <div className={`${WRAP} lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16`}>
            <div>
              <p className="text-[17px] font-medium text-white/80" style={BODY}>
                Sidpin.ai
              </p>
              <h1 className={`${H1} mt-2`} style={HEAD}>
                Let AI do the job nobody wants to do
              </h1>
              <p className="mt-4 max-w-[560px] text-[18px] leading-relaxed text-white/85 md:text-[20px]" style={BODY}>
                Answering the same question fifty times. Sorting enquiries at night. We add AI to jobs like these, inside the tools you already use.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={buildEnquiry("Hello Sidpin Digital, one job in my business takes too much time.\nMy business: \nThe job: ", {}).chat} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-white text-[#14183A] hover:bg-white/90`} style={HEAD}>
                  Tell us the job
                </a>
                <a href="#jobs" className={`${BUTTON} border border-white/60 hover:border-white`} style={HEAD}>
                  See prices
                </a>
              </div>
            </div>
            <figure className="mt-10 lg:mt-0">
              <div className="rounded-3xl bg-[#141B38] p-4 md:p-6">
                <p className="text-center text-[15px] text-white/75" style={BODY}>
                  Friday, 11:40 pm. The front desk is asleep.
                </p>
                <ul className="mt-4 space-y-2.5">
                  {CHAT.map((line) => (
                    <li key={line.text} className={`w-fit max-w-[84%] rounded-2xl px-4 py-2.5 text-[16px] leading-snug ${line.from === "ai" ? "ms-auto rounded-ee-md bg-[#2A3CE8]" : "rounded-es-md bg-white text-[#14183A]"}`} style={BODY}>
                      {line.text}
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption className="mt-3 text-center text-[14px] text-white/75" style={BODY}>
                An example of a hotel chatbot
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="jobs" className={`scroll-mt-16 bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <h2 className={`${H2} text-fg`} style={HEAD}>
                What takes too much of your time?
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                Choose the closest one. These are starting prices, and you get the exact amount in writing.
              </p>
            </div>
            <ul className="mt-6 border-t border-line lg:mt-2">
              {JOBS.map((job) => {
                const service = getServiceBySlug(job.slug);
                return (
                  <li key={job.slug} className="border-b border-line">
                    <Link href={`/services/${job.slug}`} className="group flex items-center justify-between gap-5 py-5">
                      <span>
                        <span className="block text-[20px] font-semibold leading-tight text-fg md:text-[22px]" style={HEAD}>
                          {job.problem}
                        </span>
                        <span className="mt-1.5 block text-[16px] text-fg-2" style={BODY}>
                          {service?.name} · {startPrice(job.slug)}
                        </span>
                      </span>
                      <ArrowRight size={21} aria-hidden className={`shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${LINK}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className={`bg-[#F6F1EA] text-[#17130C] dark:bg-[#14110B] dark:text-[#F6F1EA] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={H2} style={HEAD}>
              When you don&apos;t need AI
            </h2>
            <ul className="mt-6 grid md:mt-9 md:grid-cols-3 md:gap-10">
              {NOT_NEEDED.map((item) => (
                <li key={item.title} className="border-t border-current/25 py-5">
                  <h3 className="text-[21px] font-semibold leading-tight" style={HEAD}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[17px] leading-relaxed" style={BODY}>
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <Link href="/our-products" className="inline-flex min-h-[48px] items-center text-[17px] font-semibold underline underline-offset-4" style={BODY}>
              See Sidpin CRM
            </Link>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              Software we have built
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:grid-cols-3 md:gap-x-7">
              {proof.map((study) => (
                <li key={study.slug}>
                  <StudyCard study={study} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              We start small
            </h2>
            <ol className="mt-6 grid md:mt-9 md:grid-cols-3 md:gap-10">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4 border-t border-line py-5 md:block">
                  <span className={`text-[34px] font-semibold leading-none md:text-[44px] ${LINK}`} style={HEAD} aria-hidden>
                    {index + 1}
                  </span>
                  <span className="block md:mt-4">
                    <span className="block text-[21px] font-semibold leading-tight text-fg" style={HEAD}>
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
                Fair questions
              </h2>
              <div className="mt-6 lg:mt-0">
                <Faq items={QUESTIONS} />
              </div>
            </div>
            <div className="mt-12 md:mt-20">
              <FinalStep title="Tell us the job you are tired of" text="We tell you honestly if AI can do it, and what it would cost." message={"Hello Sidpin Digital, one job in my business takes too much time.\nMy business: \nThe job: "} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
