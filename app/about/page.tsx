import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BODY, CallToAction, H2, H3, HEAD, MainButton, MsmeNote, PageHead, Points, Split, TextLink, WRAP } from "@/components/site/Parts";
import { TEAM_SIZE, TEAM_WORK } from "@/lib/team";
import { GOOGLE_REVIEWS_URL, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Sidpin Digital, near Haridwar and Rishikesh",
  description:
    "Sidpin Digital was started in October 2023 by Gautam, Preeti and Anand. We make films, run marketing and build websites for businesses in Uttarakhand, Dubai and Qatar.",
  alternates: { canonical: "/about" },
};

const FOUNDERS = [
  { title: "Gautam", text: "Marketing. He plans the campaigns and makes sure your work reaches people who may actually buy." },
  { title: "Preeti", text: "Social media and operations. She plans the month, keeps the dates and makes sure nothing is forgotten." },
  { title: "Anand", text: "Films. He shoots, directs and edits. If you have watched one of our films, you have seen his work." },
];

const QUESTIONS = [
  { title: "Who are you?", text: "What you do, how you do it, and what your best customers say about you." },
  { title: "What do you want to happen?", text: "More bookings, more calls, better guests, or a new place that nobody knows yet." },
  { title: "Who should see it?", text: "A family from Delhi and a yoga student from Germany need two different pages, ads and films." },
  { title: "What happens after they find you?", text: "If nobody answers the phone or the website is slow, good marketing is wasted. We look at that too." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="It started with a camera"
          text="Photography and films came first. Then the people we filmed asked for help with Instagram, then ads, then websites. In October 2023 we made it a company and called it Sidpin Digital."
        >
          <MainButton href={whatsappUrl("Namaste Gautam, Preeti and Anand,\nMy business:\nWhat I need:")}>Message the founders</MainButton>
          <TextLink href="/case-studies">See our work</TextLink>
        </PageHead>

        <section className={WRAP}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/film/valley.webp"
            alt="The Ganga running through a valley near Rishikesh"
            width={1120}
            height={630}
            className="aspect-[4/3] w-full rounded-[28px] object-cover md:aspect-[21/9]"
          />
          <p className="mt-3 text-[16px] text-fg-2">The Ganga near Rishikesh, a frame from one of our films.</p>
        </section>

        <Split title="Three founders, three jobs" text="Each of us leads the part we are good at, and you know who to call.">
          <Points items={FOUNDERS} />
        </Split>

        <Split tint title={`And a team of ${TEAM_SIZE}`} text="People who shoot, edit, design, code and run ads, working in one place.">
          <Points items={TEAM_WORK} />
        </Split>

        <section>
          <div className={`${WRAP} grid items-end gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <h2 className={H2} style={HEAD}>The name is personal</h2>
              <p dir="ltr" aria-hidden className="mt-10 text-[clamp(72px,11vw,148px)] font-semibold leading-[0.95] tracking-[-0.05em]" style={HEAD}>
                Sid<span className="text-brand">pin</span>
              </p>
            </div>
            <div>
              <dl className="grid grid-cols-2 gap-6 text-[17px] leading-relaxed">
                <div>
                  <dt className={H3} style={HEAD}>Sid</dt>
                  <dd className="text-fg-2">from Siddhartha</dd>
                </div>
                <div>
                  <dt className={`${H3} text-brand`} style={HEAD}>pin</dt>
                  <dd className="text-fg-2">from Pintu, our father&apos;s name</dd>
                </div>
              </dl>
              <p className="mt-8 max-w-[52ch] text-[18px] leading-relaxed text-fg-2">
                It reminds us where we come from: hard work, responsibility, simple living, and the courage to build something of our own.
              </p>
            </div>
          </div>
        </section>

        <Split tint title="Four questions before we start" text="We do not make something only because it is trending. First we want to understand the business behind it.">
          <Points items={QUESTIONS} numbered />
        </Split>

        <section>
          <div className={`${WRAP} grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24`}>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[38px]" style={HEAD}>What we are working towards</h2>
              <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-fg-2">
                To be the company people think of first when a yoga school, a retreat, a resort or a tour company wants to be known outside its own town. We started from Haridwar and Rishikesh in 2023, and our work already reaches Doha.
              </p>
            </div>
            <div>
              <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[38px]" style={HEAD}>Registered and easy to check</h2>
              <MsmeNote className="mt-5 max-w-[54ch]" />
              <div className="mt-3">
                <TextLink href={GOOGLE_REVIEWS_URL}>Read our Google reviews</TextLink>
              </div>
            </div>
          </div>
        </section>

        <CallToAction
          title="Talk to one of us"
          text="Tell us what you are building. If we are not the right people for it, we will say so."
          href={whatsappUrl("Namaste Sidpin Digital, I would like to talk about my business.\nBusiness name:\nCity:")}
          label="Message us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
