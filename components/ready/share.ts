import type { DesignKey } from "@/lib/readySites";

export const MAX = 34;
export const tidy = (text: string) => text.replace(/\s+/g, " ").slice(0, MAX);

const query = (name: string, place: string) => new URLSearchParams({ ...(name.trim() && { name: name.trim() }), ...(place.trim() && { place: place.trim() }) }).toString();

/** The full sample, with the customer's own name on it. This link can be sent on WhatsApp. */
export const samplePath = (design: DesignKey, name = "", place = "") => `/ready-websites/${design}${query(name, place) && `?${query(name, place)}`}`;

/** The same design, open in the builder. */
export const builderPath = (design: DesignKey, name = "", place = "") => `/website-builder?design=${design}${query(name, place) && `&${query(name, place)}`}`;
