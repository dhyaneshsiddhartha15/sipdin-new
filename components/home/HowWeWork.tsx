/**
 * HowWeWork — what happens after a visitor says yes, and who does the work.
 * Replaces the pipeline animation, the technology wall and "Best Digital Marketing Partner".
 * The steps follow /terms, so keep them in step with that page.
 */

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const STEPS = [
  { title: "You tell us what you need", text: "On WhatsApp, on a call or at our office. It's free." },
  { title: "You get a written plan", text: "The work, the price and the dates, before you pay anything." },
  { title: "You see it before it goes out", text: "We make it, you tell us what to change, and then it goes live." },
  { title: "We stay with you", text: "Support after launch, or every month if you want us to run it." },
];

const FOUNDERS = [
  { name: "Gautam", role: "Marketing and strategy" },
  { name: "Preeti", role: "Social media and operations" },
  { name: "Anand Siddhartha", role: "Films and creative direction" },
];

export default function HowWeWork() {
  return (
    <section dir="ltr" lang="en" aria-labelledby="how-title" className="w-full bg-[#0A0F24] py-[56px] text-white md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <h2 id="how-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight md:text-[50px]" style={HEAD}>
          What happens when you say yes
        </h2>

        <ol className="mt-8 grid gap-7 md:mt-12 md:grid-cols-2 md:gap-x-12 md:gap-y-10 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t border-white/25 pt-4">
              <span className="text-[17px] font-semibold text-[#9FB2FF]" style={HEAD}>
                Step {i + 1}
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

        <div className="mt-12 rounded-3xl bg-white/[0.07] p-6 md:mt-16 md:p-10 lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-14">
          <div>
            <h3 className="text-[27px] font-semibold leading-tight tracking-tight md:text-[34px]" style={HEAD}>
              You talk to the founders
            </h3>
            <p className="mt-3 text-[17px] leading-relaxed text-white/85" style={BODY}>
              Behind them is a team of 12 for camera and editing, websites and apps, design, ads and SEO.
            </p>
          </div>
          <ul className="mt-6 lg:mt-0">
            {FOUNDERS.map((person) => (
              <li key={person.name} className="flex flex-col gap-0.5 border-b sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 border-white/20 py-4 first:border-t lg:first:border-t-0 lg:last:border-b-0">
                <span className="text-[20px] font-semibold" style={HEAD}>
                  {person.name}
                </span>
                <span className="text-[16px] text-white/80" style={BODY}>
                  {person.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
