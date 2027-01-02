/** HowReady — the four steps of a ready-made website, and who does what. */

import { t } from "#i18n";
import { BODY, H2, HEAD, PAD, WRAP } from "@/components/shared/styles";

const STEPS = [
  { who: "You", title: "Type your name on the design", text: "Open every page and try it, on your phone too." },
  { who: "You", title: "Change what you like", text: "Tap a text, a photo or a price and put in yours. Or send us everything on WhatsApp and we do it." },
  { who: "You", title: "Look it over", text: "A list shows what is still a sample: the phone, the prices, the story." },
  { who: "You or we", title: "Put it online", text: "Download it for WordPress or any hosting, or let us host it on your address." },
];

export default function HowReady() {
  return (
    <section className={`bg-[#0C1424] text-white ${PAD}`}>
      <div className={WRAP}>
        <h2 className={H2} style={HEAD}>
          {t("From your name to a live website")}
        </h2>
        <ol className="mt-7 grid md:mt-10 md:grid-cols-4 md:gap-8">
          {t(STEPS).map((step, index) => (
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
