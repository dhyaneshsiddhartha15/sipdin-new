import { lang } from "#i18n";
import { inThisLanguage } from "../arabic";
import type { Site } from "../types";
import { plain, uid } from "../util";
import { cafe } from "./cafe";
import { clinic } from "./clinic";
import { gym } from "./gym";
import type { Design } from "./kit";
import { ngo } from "./ngo";
import { shop } from "./shop";
import { stay } from "./stay";
import { travel } from "./travel";
import { yoga } from "./yoga";

export const DESIGNS: Record<string, Design> = { travel, stay, cafe, yoga, gym, ngo, shop, clinic };

/** A design as the builder gives it out: its sample texts are in the language of the page. */
export const sampleOf = (design: string): Design | undefined => DESIGNS[design] && { ...inThisLanguage(DESIGNS[design]), lang: lang() };

/** Puts a new name everywhere the old one was written. */
export function rename(site: Site, from: string, name: string): Site {
  const [a, b] = [plain(from), plain(name)];
  if (!a || !b || a === b) return site;
  const inside = (text: string) => JSON.stringify(text).slice(1, -1);
  return JSON.parse(JSON.stringify(site).split(inside(a)).join(inside(b))) as Site;
}

/** A fresh copy of a design, with the owner's name and city already in it. */
export function newSite(design: string, name = "", place = ""): Site {
  const base = sampleOf(design) ?? sampleOf("travel");
  let site = JSON.parse(JSON.stringify({ v: 1, id: uid(), ...base })) as Site;
  if (name.trim()) {
    site = rename(site, site.biz.name, name.trim());
    site.pages.forEach((p) => p.sections.forEach((s) => s.type === "hero" && s.d.big && (s.d.big = name.trim().split(/\s+/)[0].slice(0, 9))));
  }
  if (place.trim()) {
    if (design !== "travel") site = rename(site, site.biz.city, place.trim());
    site.biz.city = place.trim();
  }
  return site;
}
