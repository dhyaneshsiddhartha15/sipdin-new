/** FinalStep — the last thing on a page: one message, WhatsApp or a call. */

import { t } from "#i18n";
import { buildEnquiry, CALL_LABEL, CALL_URL } from "@/lib/enquiry";
import { BODY, BUTTON, HEAD } from "./styles";

export default function FinalStep({
  title = t("Tell us what you run. We'll tell you where to start."),
  text = t("The first talk is free, even if you only have a question."),
  message = t("Hello Sidpin Digital, I would like to talk about my business.\nWhat I run: \nWhat I need: "),
}: {
  title?: string;
  text?: string;
  /** First lines of the WhatsApp message. */
  message?: string;
}) {
  return (
    <div className="rounded-3xl bg-[#2A3CE8] px-6 py-10 text-white md:px-14 md:py-14">
      <h2 className="max-w-[720px] text-balance text-[31px] font-semibold leading-[1.12] tracking-tight md:text-[44px]" style={HEAD}>
        {title}
      </h2>
      <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed" style={BODY}>
        {text}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={buildEnquiry(message, {}).chat} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-white text-[#14183A] hover:bg-white/90`} style={HEAD}>
          {t("Message us on WhatsApp")}
        </a>
        <a href={CALL_URL} className={`${BUTTON} border border-white/70 hover:border-white`} style={HEAD}>
          {t("Call {call_label}", { call_label: CALL_LABEL })}
        </a>
      </div>
      <p className="mt-3 text-[16px]" style={BODY}>
        {t("Or write to")}{" "}
        <a href="mailto:sidpindigital@gmail.com" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">
          sidpindigital@gmail.com
        </a>
      </p>
    </div>
  );
}
