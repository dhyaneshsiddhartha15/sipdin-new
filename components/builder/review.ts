/** What is still a sample in a website, before it goes out. */

import { DESIGNS } from "@/lib/sites/designs";
import { SAMPLE_PHONE } from "@/lib/sites/designs/kit";
import { SAMPLE_WORDS } from "@/lib/sites/export/shared";
import type { Site } from "@/lib/sites/types";
import { phoneDigits, plain } from "@/lib/sites/util";
import type { Chosen, View } from "./panels";

export type Note = { level: "must" | "good" | "info"; text: string; tab?: string; view?: View; chosen?: Chosen };

const HOLES = /write (your|about|here|who|the|one|a )|dr\. your name|trainer name|teacher name|\bname here\b|add yours|yourname@|your (street|number)|^(name|role)$|new (card|step|plan|tile|class|one)\b/i;

const strings = (x: unknown, out: string[] = []): string[] => {
  if (typeof x === "string") out.push(x);
  else if (Array.isArray(x)) x.forEach((y) => strings(y, out));
  else if (x && typeof x === "object") Object.values(x).forEach((y) => strings(y, out));
  return out;
};

export function review(site: Site): Note[] {
  const notes: Note[] = [];
  const { biz } = site;
  const design = DESIGNS[site.design];
  if (phoneDigits(biz.phone).length < 11 || biz.phone === SAMPLE_PHONE || /^(\d\d)?0+$/.test(phoneDigits(biz.phone))) notes.push({ level: "must", text: "Put in your phone number. Without it nobody can call you.", tab: "business" });
  else if (/^(\d\d)?0+$/.test(phoneDigits(biz.wa))) notes.push({ level: "must", text: "Put in your WhatsApp number. All forms go there.", tab: "business" });
  if (/^your street/i.test(biz.address) || !biz.address.trim()) notes.push({ level: "must", text: "Put in your address. The map uses it.", tab: "business" });
  if (design && plain(biz.name) === plain(design.biz.name)) notes.push({ level: "must", text: `The name is still "${plain(biz.name)}".`, tab: "business" });
  if (/yourname@/.test(biz.upi)) notes.push({ level: "must", text: "The UPI ID is a sample. Payments would not reach you.", tab: "business" });
  if (/instagram\.com\/?$/.test(biz.insta) || /facebook\.com\/?$/.test(biz.fb)) notes.push({ level: "good", text: "Instagram and Facebook go to the front page. Add your own links or empty the fields.", tab: "business" });
  if (/add yours/i.test(biz.reg)) notes.push({ level: "good", text: "The registration line at the bottom is a sample.", tab: "business" });
  const things = design ? site.items.filter((x) => design.items.some((y) => y.id === x.id && plain(y.name) === plain(x.name) && y.price === x.price)).length : 0;
  if (things) notes.push({ level: "must", text: `${things} ${plain(things === 1 ? site.words.one : site.words.many).toLowerCase()} and prices are still samples. Change them or delete them.`, tab: "list" });
  const old = new Map(design?.pages.flatMap((p) => p.sections).map((s) => [s.id, JSON.stringify([s.d.items, s.d.facts, s.d.opts])]));
  let empty = 0;
  for (const page of site.pages) {
    for (const s of page.sections) {
      if (s.hide) continue;
      if (s.type === "quotes") {
        empty += ((s.d.items ?? []) as { t: string }[]).filter((x) => !plain(x.t) || SAMPLE_WORDS.test(plain(x.t))).length;
        continue;
      }
      if (["numbers", "plans", "timetable", "calc"].includes(s.type) && old.get(s.id) === JSON.stringify([s.d.items, s.d.facts, s.d.opts])) {
        notes.push({ level: "good", text: `${plain(page.name)}: the numbers in "${plain(s.d.title) || "Numbers"}" are still samples.`, view: { kind: "page", id: page.id }, chosen: { kind: "section", at: s.id, path: "", id: s.id } });
        continue;
      }
      const hole = strings(s.d).map(plain).find((t) => HOLES.test(t));
      if (hole) notes.push({ level: "good", text: `${plain(page.name)}: "${hole.slice(0, 64)}${hole.length > 64 ? "…" : ""}"`, view: { kind: "page", id: page.id }, chosen: { kind: "section", at: s.id, path: "", id: s.id } });
    }
  }
  notes.push({ level: "info", text: "Read every page once. The sample text describes a business that does not exist, so check each promise in it." });
  if (empty) notes.push({ level: "info", text: `${empty} ${empty === 1 ? "place is" : "places are"} waiting for real reviews. They stay off your website until you write them.` });
  const free = new Set([...JSON.stringify(site).matchAll(/"u:([\w-]+)"/g)].map((m) => m[1])).size;
  if (free) notes.push({ level: "info", text: `${free} free sample ${free === 1 ? "photo is" : "photos are"} still in use. You may keep them, but your own photos sell better.` });
  const rank = { must: 0, good: 1, info: 2 };
  return notes.sort((a, b) => rank[a.level] - rank[b.level]);
}
