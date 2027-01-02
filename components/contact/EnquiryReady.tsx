"use client";

import { t } from "#i18n";
import { useEffect, useRef } from "react";
import { CALL_LABEL, CALL_URL, type Enquiry } from "@/lib/enquiry";

/**
 * Shown after a form opens WhatsApp. It never says "sent", because only the visitor can press send.
 * `light` is for cards that stay white in dark mode.
 */
export default function EnquiryReady({
  enquiry,
  onEdit,
  light = false,
}: {
  enquiry: Enquiry;
  onEdit?: () => void;
  light?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // The form was taller than this message, so bring the message back into view, clear of the menu bar.
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, []);

  const strong = light ? "text-[#1a1a1a]" : "text-fg";
  const soft = light ? "text-[#4a4a4a]" : "text-fg-2";
  const link = `inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4 ${strong}`;

  return (
    <div role="status" className="font-['Inter']">
      <h2 ref={heading} tabIndex={-1} className={`font-['Hanken_Grotesk'] text-[28px] font-semibold leading-tight outline-none ${strong}`}>
        {t("Now press send in WhatsApp")}
      </h2>
      <p className={`mt-3 text-[16px] leading-relaxed ${soft}`}>
        {t("Your message is written and waiting in the chat. It reaches us when you press send. You can add photos or files there too.")}
      </p>
      <a
        href={enquiry.chat}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 flex min-h-[52px] w-full items-center justify-center rounded-full px-6 text-[16px] font-semibold ${
          light ? "bg-[#4169e1] text-white hover:bg-[#3557c4]" : "bg-fg text-surface hover:opacity-90 dark:text-black"
        }`}
      >
        {t("Open WhatsApp again")}
      </a>
      <p className={`mt-5 text-[16px] ${soft}`}>{t("No WhatsApp? Reach us another way:")}</p>
      <div className="flex flex-col items-start text-[16px] sm:flex-row sm:gap-x-6">
        <a href={enquiry.mail} className={link}>
          {t("Send by email")}
        </a>
        <a href={CALL_URL} className={link}>
          {t("Call {call_label}", { call_label: CALL_LABEL })}
        </a>
      </div>
      {onEdit && (
        <button type="button" onClick={onEdit} className={`mt-2 min-h-[44px] cursor-pointer text-[16px] underline underline-offset-4 ${soft}`}>
          {t("Change my message")}
        </button>
      )}
    </div>
  );
}
