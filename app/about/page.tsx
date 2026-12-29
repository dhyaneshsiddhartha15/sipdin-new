import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { REVIEW_COUNT, REVIEW_RATING, REVIEWS_URL } from "@/lib/reviews";
import { FOUNDERS } from "@/lib/team";

export const metadata: Metadata = {
  title: "About Us: Three Founders near Rishikesh | Sidpin Digital",
  description:
    "Sidpin Digital was started by Gautam, Preeti and Anand in October 2023. It began with one camera. Meet the people who will work on your business.",
  alternates: { canonical: "/about" },
};

const WORK: Record<string, string> = {
  Gautam: "He plans how people will find you: the message, the campaigns and the ads.",
  Preeti: "She looks after your social media and keeps every project moving, so you always know what happens next.",
  "Anand Siddhartha": "He films and edits, and he decides how your brand should look and feel.",
};

const STORY = [
  { when: "First", text: "We had a camera and we were curious. We took photos and made small films for people around us." },
  { when: "Then", text: "Those people asked for more. Someone had to post the films, answer the messages and bring in customers. So we learned social media and marketing." },
  { when: "October 2023", text: "We stopped working only on other people's projects and started our own company. Gautam, Preeti and Anand. Sidpin Digital." },
  { when: "Today", text: "Films, social media, ads, websites, apps and our own CRM, from one team at Haripur Kalan, between Haridwar and Rishikesh." },
];

const QUESTIONS = ["Who are you?", "What do you want to happen?", "Who do you want to reach?", "What should they do after they find you?"];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main dir="ltr" lang="en">
        <section className="bg-bg pb-[48px] pt-[124px] md:pb-[72px] md:pt-[176px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[820px] text-fg`} style={HEAD}>
              It started with one camera and three people
            </h1>
            <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              When you work with Sidpin Digital, you talk to the people who own it.
            </p>
            <ul className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
              {FOUNDERS.map((founder) => (
                <li key={founder.name}>
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2">
                    <Image src={founder.photo} alt={founder.alt} fill priority sizes="(max-width: 768px) 100vw, 370px" className="object-cover" />
                  </span>
                  <h2 className="mt-4 text-[25px] font-semibold leading-tight text-fg" style={HEAD}>
                    {founder.name}
                  </h2>
                  <p className="mt-0.5 text-[16px] font-medium text-fg-2" style={BODY}>
                    {founder.role}
                  </p>
                  <p className="mt-2 text-[17px] leading-relaxed text-fg" style={BODY}>
                    {WORK[founder.name]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              How we got here
            </h2>
            <ol className="mt-6 border-t border-line lg:mt-2">
              {STORY.map((step) => (
                <li key={step.when} className="border-b border-line py-6 md:grid md:grid-cols-[180px_1fr] md:gap-8">
                  <h3 className="text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                    {step.when}
                  </h3>
                  <p className="mt-1.5 text-[17px] leading-relaxed text-fg-2 md:mt-0 md:text-[18px]" style={BODY}>
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#0C1424] py-[64px] text-white md:py-[112px]">
          <div className={WRAP}>
            <h2 className="text-[18px] font-medium text-white/80 md:text-[20px]" style={BODY}>
              Why the name Sidpin
            </h2>
            <p className="mt-4 max-w-[980px] text-balance text-[31px] font-semibold leading-[1.18] tracking-tight md:text-[52px]" style={HEAD}>
              Sid is from Siddhartha. Pin is from Pintu, our father&apos;s name.
            </p>
            <p className="mt-5 max-w-[620px] text-[18px] leading-relaxed text-white/85 md:text-[20px]" style={BODY}>
              It reminds us where we come from: hard work, simple living and doing what we said we would do.
            </p>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <h2 className={`${H2} text-fg`} style={HEAD}>
                What we ask first
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                Before any film, website or ad. If the answers show that you don&apos;t need us yet, we will say so.
              </p>
            </div>
            <ol className="mt-6 lg:mt-0">
              {QUESTIONS.map((question) => (
                <li key={question} className="border-b border-line py-4 text-[25px] font-semibold leading-snug tracking-tight text-fg first:border-t md:py-5 md:text-[34px]" style={HEAD}>
                  {question}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`bg-[#F6F1EA] text-[#17130C] dark:bg-[#14110B] dark:text-[#F6F1EA] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={H2} style={HEAD}>
              We are a young company
            </h2>
            <p className="mt-4 max-w-[680px] text-[18px] leading-relaxed md:text-[20px]" style={BODY}>
              We are still learning, and we don&apos;t pretend to know everything. What you can check today:
            </p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3 md:mt-10">
              {[
                [`${REVIEW_RATING}`, `rating from ${REVIEW_COUNT} Google reviews`],
                ["MSME", "registered, Udyam No. UDYAM-UK-05-0104688"],
                ["Open", "office at Haripur Kalan. Come and meet us"],
              ].map(([value, label]) => (
                <div key={value} className="flex flex-col-reverse justify-end border-t border-current/25 pt-4">
                  <dt className="mt-1 max-w-[260px] text-[16px] leading-snug" style={BODY}>
                    {label}
                  </dt>
                  <dd className="text-[38px] font-semibold leading-none tracking-tight md:text-[48px]" style={HEAD}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex flex-wrap gap-x-8 text-[17px] font-semibold" style={BODY}>
              <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center underline underline-offset-4">
                Read the reviews
              </a>
              <Link href="/contact" className="inline-flex min-h-[48px] items-center underline underline-offset-4">
                Find our office
              </Link>
            </p>
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <FinalStep title="Talk to one of us" text="An honest talk about your business. No pressure." />
            <Link href="/case-studies" className={`mt-5 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
              See our work
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
