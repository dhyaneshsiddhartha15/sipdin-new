/** WhyUs — four ways to get the work done, said fairly, so people can see when we are the right choice. */

import { t } from "#i18n";
import { BODY, H2, HEAD, PAD, WRAP } from "./styles";

const WAYS = [
  { who: "You do it yourself", good: "You have time, you enjoy it, and good enough is enough for now.", ask: "Who keeps it going in a busy month?" },
  { who: "A freelancer", good: "You need one clear job done, such as a logo or a page.", ask: "Who helps you when they are away or on another project?" },
  { who: "A large agency", good: "You have several markets and a big budget.", ask: "Will you talk to the people who make it?" },
];

const US = [
  "Film, website, ads and CRM come from one team, so you explain your business once.",
  "You talk to a founder: Gautam, Preeti or Anand.",
  "The price and the dates are in writing before we start.",
  "The domain, the files and the accounts are yours at the end.",
];

export default function WhyUs() {
  return (
    <section className={`bg-surface ${PAD}`}>
      <div className={`${WRAP} lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
        <div>
          <h2 className={`${H2} text-fg`} style={HEAD}>
            {t("Who else could do this?")}
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
            {t("You have four choices. Each one is right for somebody.")}
          </p>
          <dl className="mt-7 border-t border-line">
            {t(WAYS).map((way) => (
              <div key={way.who} className="border-b border-line py-5 md:grid md:grid-cols-[180px_1fr] md:gap-6">
                <dt className="text-[21px] font-semibold leading-tight text-fg" style={HEAD}>
                  {way.who}
                </dt>
                <dd className="mt-2 text-[17px] leading-relaxed text-fg md:mt-0" style={BODY}>
                  {way.good}
                  <span className="block text-fg-2">{t("Ask yourself: {ask}", { ask: way.ask })}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-8 self-start rounded-3xl bg-[#0C1424] p-6 text-white md:p-9 lg:mt-0">
          <h3 className="text-[27px] font-semibold leading-tight tracking-tight md:text-[32px]" style={HEAD}>
            Sidpin Digital
          </h3>
          <p className="mt-2 text-[17px] leading-relaxed text-white/85" style={BODY}>
            {t("Right for a business that wants a small team it can reach.")}
          </p>
          <ul className="mt-5 border-t border-white/20 text-[18px] leading-snug" style={BODY}>
            {t(US).map((line) => (
              <li key={line} className="border-b border-white/20 py-4">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
