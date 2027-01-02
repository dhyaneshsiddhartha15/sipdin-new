/**
 * Questions — the worries that stop people, answered in plain words, then one last clear step.
 * Answers about money follow /terms and /refund-policy. Keep them the same.
 */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { Plus } from "lucide-react";
import { buildEnquiry, CALL_LABEL, CALL_URL } from "@/lib/enquiry";
import { planPrice } from "@/lib/servicePrices";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const QUESTIONS = [
  { q: "How much will it cost me?", a: `A website starts at ${planPrice("website", 0)}, a mobile app at ${planPrice("app", 0)} and a custom CRM at ${planPrice("crm", 0)}. For your own project, you get the exact price in writing before any work starts.` },
  { q: "How do I pay?", a: "You pay an advance before the work starts and the balance before the final delivery or launch. You can pay by UPI, card or net banking." },
  { q: "What if I change my mind?", a: "If you cancel before we start, we refund your advance, minus the payment charges. You can stop a monthly service with 30 days' written notice." },
  { q: "How soon will I see results?", a: "Ads can bring enquiries soon after they start. Google search takes longer, usually 3 to 6 months. We can't promise a number, but we show you the report." },
  { q: "Can you run everything for me each month?", a: "Yes. Videos, posts, ads, your website and follow-ups, with one team and one monthly payment. We look at your business first and then agree the amount with you." },
  { q: "I am not in Rishikesh. Can we still work together?", a: "Yes. Our office is at Haripur Kalan, between Haridwar and Rishikesh, and we have also worked with a tour company in Qatar. We talk on WhatsApp and calls." },
];

const start = () => buildEnquiry(t("Hello Sidpin Digital, I would like to talk about my business.\nWhat I run: \nWhat I need: "), {}).chat;

export default function Questions() {
  return (
    <section aria-labelledby="questions-title" className="w-full bg-bg py-[56px] md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 id="questions-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[50px]" style={HEAD}>
            {t("Questions people ask us")}
          </h2>
          <div className="mt-6 border-t border-line lg:mt-0">
            {t(QUESTIONS).map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[19px] font-semibold leading-snug text-fg [&::-webkit-details-marker]:hidden" style={HEAD}>
                  {item.q}
                  <Plus size={22} aria-hidden className="shrink-0 text-[#2A3CE8] transition-transform duration-200 group-open:rotate-45 dark:text-[#8CA6FF]" />
                </summary>
                <p className="max-w-[640px] pb-5 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                  {item.a}
                </p>
              </details>
            ))}
            <p className="mt-4 text-[16px] text-fg-2" style={BODY}>
              {t("Read the full")}{" "}
              <Link href="/terms" className="inline-block py-2.5 font-semibold text-fg underline underline-offset-4">
                {t("terms")}
              </Link>{" "}
              {t("and")}{" "}
              <Link href="/refund-policy" className="inline-block py-2.5 font-semibold text-fg underline underline-offset-4">
                {t("refund policy")}
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-[#2A3CE8] px-6 py-10 text-white md:mt-20 md:px-14 md:py-16">
          <h2 className="max-w-[760px] text-balance text-[31px] font-semibold leading-[1.12] tracking-tight md:text-[48px]" style={HEAD}>
            {t("Tell us what you run. We'll tell you where to start.")}
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed md:text-[19px]" style={BODY}>
            {t("The first talk is free, even if you only have a question.")}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={start()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center justify-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#14183A] transition-colors duration-200 hover:bg-white/90" style={HEAD}>
              {t("Message us on WhatsApp")}
            </a>
            <a href={CALL_URL} className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-white/70 px-8 text-[17px] font-semibold transition-colors duration-200 hover:border-white" style={HEAD}>
              {t("Call {call_label}", { call_label: CALL_LABEL })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
