/** HowReady — the four steps of a ready-made website, and who does what. */

import { BODY, H2, HEAD, PAD, WRAP } from "@/components/shared/styles";

const STEPS = [
  { who: "You", title: "Type your name on the design", text: "Pick the colours and look at it full size on your phone." },
  { who: "You", title: "Send your things on WhatsApp", text: "Photos, prices, address and hours. We send you a short list, so nothing is forgotten." },
  { who: "We", title: "Put it all in and show you", text: "You get a private link. If something is wrong, tell us and we change it." },
  { who: "We", title: "Put it online", text: "On your web address, with your Google listing linked to it. You get a message when it is live." },
];

export default function HowReady() {
  return (
    <section className={`bg-[#0C1424] text-white ${PAD}`}>
      <div className={WRAP}>
        <h2 className={H2} style={HEAD}>
          From your name to a live website
        </h2>
        <ol className="mt-7 grid md:mt-10 md:grid-cols-4 md:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-white/25 py-5">
              <p className="text-[16px] text-white/80" style={BODY}>
                {index + 1}. {step.who}
              </p>
              <h3 className="mt-1.5 text-[22px] font-semibold leading-tight" style={HEAD}>
                {step.title}
              </h3>
              <p className="mt-2 text-[17px] leading-relaxed text-white/85" style={BODY}>
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
