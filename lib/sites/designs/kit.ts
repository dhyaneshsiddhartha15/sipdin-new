/** Short ways to write a design. */

import type { Bg, Biz, Data, Fx, Hours, Link, Page, Section, Site } from "../types";

let n = 0;
export const s = (type: string, look: string | undefined, bg: Bg, d: Data, gap?: "s" | "l"): Section => ({ id: `${type}${++n}`, type, ...(look && { v: look }), ...(bg !== "plain" && { bg }), ...(gap && { gap }), d });
export const page = (slug: string, name: string, sections: Section[], extra: Partial<Page> = {}): Page => ({ id: `p-${slug}`, slug, name, menu: slug !== "home", sections, ...extra });
export const to = (label: string, target: string): Link => ({ label, to: target });

export const open = (from: string, till: string, closed: number[] = []): Hours[] => Array.from({ length: 7 }, (_, i) => ({ o: from, c: till, ...(closed.includes(i) && { off: true }) }));

/** Sample details. The builder asks for the real ones before a website can be taken away. */
export const SAMPLE_PHONE = "+91 00000 00000";
export const biz = (name: string, line: string, hours: Hours[], more: Partial<Biz> = {}): Biz => ({ name, line, phone: SAMPLE_PHONE, wa: SAMPLE_PHONE, email: "", address: "Your street, your area", city: "Rishikesh", hours, insta: "https://www.instagram.com/", fb: "https://www.facebook.com/", yt: "", upi: "", reg: "", ...more });

export const fx = (more: Partial<Fx> = {}): Fx => ({ notice: { on: false, text: "", to: "" }, popup: { on: false, title: "", text: "", label: "", to: "wa", after: 12 }, basket: false, bar: true, ga: "", pixel: "", ...more });

/** We never invent praise. Owners put in the real words, and the section stays off the live website until they do. */
export const REVIEW = "Your customer's own words go here. One true sentence is worth more than ten polished ones.";
export const reviews = (title: string) => ({ title, items: [{ t: REVIEW, n: "Customer name, city" }, { t: REVIEW, n: "Customer name, city" }, { t: REVIEW, n: "Customer name, city" }] });

export type Design = Omit<Site, "v" | "id">;
