/**
 * Website forms open WhatsApp with the visitor's message already written.
 *
 * This works without any email settings on the server, so no enquiry is lost.
 * Open the chat inside the click or submit handler, before any `await`:
 * phones block windows that open later.
 */

import { t } from "#i18n";
import { track } from "@/lib/track";

const WHATSAPP_NUMBER = "917453869244";
export const CALL_URL = "tel:+917453869244";
export const CALL_LABEL = "+91 74538 69244";
const EMAIL = "sidpindigital@gmail.com";

export type Enquiry = {
  /** Opens WhatsApp with the message written. */
  chat: string;
  /** Opens the visitor's email app with the same message. */
  mail: string;
};

/** Puts the opening line and every filled field into one message. Empty fields are left out. */
export function buildEnquiry(opening: string, fields: Record<string, string>): Enquiry {
  const lines = Object.entries(fields)
    .map(([label, value]) => [label, value.trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${t(label)}: ${value}`);
  const text = [opening, ...lines].join("\n");
  return {
    chat: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    mail: `mailto:${EMAIL}?subject=${encodeURIComponent(t("Enquiry from the website"))}&body=${encodeURIComponent(text)}`,
  };
}

export function openChat(enquiry: Enquiry) {
  window.open(enquiry.chat, "_blank", "noopener,noreferrer");
  track("enquiry_started", { on_page: location.pathname });
}
