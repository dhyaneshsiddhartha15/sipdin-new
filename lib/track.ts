/**
 * Tells Google Analytics and Microsoft Clarity what a visitor did.
 *
 * Both tools load through Google Tag Manager (see components/layout/Shell.tsx).
 * Never pass names, phone numbers, emails or message text here.
 * Nothing is sent for a visitor who pressed "Decline" on the cookie notice.
 */

export type Action =
  | "whatsapp_click"
  | "call_click"
  | "email_click"
  | "payment_click"
  /** A form was filled and WhatsApp opened. The visitor still has to press send there. */
  | "enquiry_started"
  /** Someone arrived from a link made for one organisation, such as /for/new-vision. */
  | "pitch_visit";

type Send = (...args: unknown[]) => void;
type Tools = { gtag?: Send; clarity?: Send & { q?: unknown[] } };

const CONSENT_KEY = "sidpin-cookie-consent";

function declined() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "declined";
  } catch {
    return false;
  }
}

export function track(action: Action, details: Record<string, string> = {}, tries = 0) {
  if (typeof window === "undefined" || declined()) return;
  const tools = window as unknown as Tools;
  // The tag manager starts a moment after the page. Wait for it, for up to 10 seconds.
  if (!tools.gtag) {
    if (tries < 40) window.setTimeout(() => track(action, details, tries + 1), 250);
    return;
  }
  try {
    tools.gtag("event", action, details);
    // The usual Clarity waiting line: it keeps the calls until Clarity itself has loaded.
    const clarity = (tools.clarity ??= Object.assign((...args: unknown[]) => { (clarity.q ??= []).push(args); }, { q: [] as unknown[] }));
    for (const [name, value] of Object.entries(details)) clarity("set", name, value);
    clarity("event", action);
  } catch {
    // Counting must never get in the way of the visitor.
  }
}
