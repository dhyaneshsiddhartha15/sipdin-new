import { buildEnquiry } from "@/lib/enquiry";
import type { DesignKey } from "@/lib/readySites";

export type Choice = { name: string; place: string; look: number };

export const MAX = 34;
export const tidy = (text: string) => text.replace(/\s+/g, " ").slice(0, MAX);

/** The address of the full-size sample, with the customer's own name on it. */
export function demoPath(design: DesignKey, choice: Choice) {
  const query = new URLSearchParams();
  if (choice.name.trim()) query.set("name", choice.name.trim());
  if (choice.place.trim()) query.set("place", choice.place.trim());
  if (choice.look) query.set("look", String(choice.look));
  const text = query.toString();
  return `/ready-websites/${design}${text ? `?${text}` : ""}`;
}

export function orderChat(design: DesignKey, kind: string, look: string, choice: Choice) {
  return buildEnquiry("Namaste Sidpin Digital, I want this ready-made website.", {
    Design: `${kind}, ${look}`,
    "Name of my business": choice.name || " ",
    City: choice.place || " ",
    "My sample": `https://www.sidpin.digital${demoPath(design, choice)}`,
  }).chat;
}
