/**
 * HowWeWork — what happens after a visitor says yes, and who does the work.
 * Replaces the pipeline animation, the technology wall and "Best Digital Marketing Partner".
 * The steps follow /terms, so keep them in step with that page.
 */

import { t } from "#i18n";
import Image from "next/image";
import { FOUNDERS } from "@/lib/team";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const STEPS = [
  { title: "You tell us what you need", text: "On WhatsApp, on a call or at our office. It's free." },
  { title: "You get a written plan", text: "The work, the price and the dates, before you pay anything." },
  { title: "You see it before it goes out", text: "We make it, you tell us what to change, and then it goes live." },
  { title: "We stay with you", text: "Support after launch, or every month if you want us to run it." },
];

export default function HowWeWork() {
  return (
    <section aria-labelledby="how-title" className="w-full bg-[#0A0F24] py-[56px] text-white md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <h2 id="how-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight md:text-[50px]" style={HEAD}>
          {t("What happens when you say yes")}
        </h2>

        <ol className="mt-8 grid gap-7 md:mt-12 md:grid-cols-2 md:gap-x-12 md:gap-y-10 lg:grid-cols-4 lg:gap-8">
          {t(STEPS).map((step, i) => (
            <li key={step.title} className="border-t border-white/25 pt-4">
              <span className="text-[17px] font-semibold text-[#9FB2FF]" style={HEAD}>
                {t("Step {x}", { x: i + 1 })}
              </span>
              <h3 className="mt-1 text-[22px] font-semibold leading-tight" style={HEAD}>
                {step.title}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-white/85" style={BODY}>
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl bg-white/[0.07] p-6 md:mt-16 md:p-10 lg:grid lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-14">
          <div>
            <h3 className="text-[27px] font-semibold leading-tight tracking-tight md:text-[34px]" style={HEAD}>
              {t("You talk to the founders")}
            </h3>
            <p className="mt-3 text-[17px] leading-relaxed text-white/85" style={BODY}>
              {t("Behind them is a team of 12 for camera and editing, websites and apps, design, ads and SEO.")}
            </p>
          </div>
          <ul className="mt-7 grid gap-5 sm:grid-cols-3 lg:mt-0">
            {t(FOUNDERS).map((person) => (
              <li key={person.name} className="flex items-center gap-4 sm:block">
                <span className="relative block aspect-[4/5] w-[112px] shrink-0 overflow-hidden rounded-2xl bg-white/10 sm:w-full">
                  <Image src={person.photo} alt={person.alt} fill sizes="(max-width: 640px) 112px, 240px" className="object-cover" />
                </span>
                <span className="block sm:mt-4">
                  <span className="block text-[20px] font-semibold leading-tight" style={HEAD}>
                    {person.name}
                  </span>
                  <span className="mt-1 block text-[16px] leading-snug text-white/80" style={BODY}>
                    {person.role}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
