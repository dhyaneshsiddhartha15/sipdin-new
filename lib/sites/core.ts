/** Small building blocks that every section uses. They return HTML text, so the preview, the download and WordPress are the same. */

import { icon } from "./icons";
import type { Img, Link, Site } from "./types";
import { isArabic, say } from "./words";
import { esc, itemSlug, phoneDigits, plain, postSlug, rich, rupees } from "./util";

/** edit: inside the builder. view: the live sample. html: files for any hosting. wp: a WordPress theme. */
export type Mode = "edit" | "view" | "html" | "wp";

export type Ctx = {
  site: Site;
  mode: Mode;
  page: string;
  /** The address of a photo at about this width. */
  img: (img: Img | undefined, width: number) => string;
  /** What is being drawn, such as a section's id. Marks the text and photos that can be edited. */
  at: string;
};

export const file = (slug: string) => (slug === "home" ? "index.html" : `${slug}.html`);

/** In the builder a mark says exactly what this is. In WordPress it only says that it can be edited. */
export const mark = (c: Ctx, path: string, kind = "e") => (c.mode === "edit" ? ` data-${kind}="${esc(`${c.at}|${path}`)}"` : c.mode === "wp" && !/^@(biz|fx|words)/.test(c.at) && "epbi".includes(kind) ? ` data-${kind}` : "");

export function tx(c: Ctx, tag: string, path: string, value: unknown, cls = "", hint = "Text") {
  if (c.mode !== "edit" && !plain(value)) return "";
  return `<${tag}${cls ? ` class="${cls}"` : ""}${mark(c, path)}${c.mode === "edit" ? ` data-hint="${esc(say(c.site, hint))}"` : ""}>${rich(value)}</${tag}>`;
}

export function pic(c: Ctx, path: string, img: Img | undefined, width: number, cls = "", first = false) {
  const has = img?.src;
  if (!has && c.mode !== "edit") return "";
  const up = has && img.src.startsWith("up:") && (c.mode === "edit" || c.mode === "view") ? ` data-up="${esc(img.src.slice(3))}"` : "";
  return `<img class="p ${cls}" src="${esc(c.img(img, width))}"${up} alt="${esc(img?.alt ?? "")}"${img?.pos ? ` style="object-position:${esc(img.pos)}"` : ""} ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${mark(c, path, "p")}>`;
}

export function go(c: Ctx, to: string): string {
  const { biz } = c.site;
  const inside = (slug: string) => (c.mode === "wp" ? `href="{{to:${esc(slug)}}}"` : `href="${file(slug)}"${c.mode === "html" ? "" : ` data-go="${esc(slug)}"`}`);
  const [kind, ...rest] = to.split(":");
  const value = rest.join(":");
  if (kind === "page") return inside(value || "home");
  if (kind === "item") return inside(itemSlug(c.site, value) || "home");
  if (kind === "post") return inside(postSlug(c.site, value) || "home");
  if (kind === "wa") return `href="${esc(wa(c.site, value || say(c.site, "Namaste {name}, I have a question.", { name: plain(biz.name) })))}" target="_blank" rel="noopener"`;
  if (to === "tel") return `href="tel:+${phoneDigits(biz.phone)}"`;
  if (to === "mail") return `href="mailto:${esc(biz.email)}"`;
  if (to === "map") return `href="${esc(mapUrl(c.site))}" target="_blank" rel="noopener"`;
  if (to === "book") return `href="#ask" data-book=""`;
  if (kind === "book") return `href="#ask" data-book="${esc(value)}"`;
  if (to.startsWith("#")) return `href="${esc(to)}"`;
  if (/^https?:\/\//i.test(to)) return `href="${esc(to)}" target="_blank" rel="noopener"`;
  return inside("home");
}

export const wa = (site: Site, text: string) => `https://wa.me/${phoneDigits(site.biz.wa || site.biz.phone)}?text=${encodeURIComponent(text)}`;
export const mapUrl = (site: Site) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(plain(`${site.biz.name}, ${site.biz.address}`))}`;

/** cls: b1 is the main button, b2 the quiet one, t a text link. */
export function btn(c: Ctx, path: string, link: Link | undefined, cls = "b1", left = "") {
  if (!link || (c.mode !== "edit" && !plain(link.label))) return "";
  const lead = left || (link.to.startsWith("wa") ? icon("whatsapp", 20) : link.to === "tel" ? icon("phone", 18) : "");
  return `<a class="b ${cls}" ${go(c, link.to)}${mark(c, path, "b")}>${lead}<span${mark(c, `${path}.label`)}>${rich(link.label)}</span>${cls === "t" ? icon("arrow-right", 18) : ""}</a>`;
}

/** Title and intro at the top of a section. */
export function head(c: Ctx, d: { title?: string; text?: string; link?: Link }, cls = "") {
  const title = tx(c, "h2", "title", d.title, "h2", "Title");
  const text = tx(c, "p", "text", d.text, "lead", "A short intro. Leave it empty if you don't need one.");
  if (!title && !text) return "";
  return `<div class="hd ${cls}"><div>${title}${text}</div>${d.link ? btn(c, "link", d.link, "t") : ""}</div>`;
}

export const price = (c: Ctx, n: number | undefined, was?: number) => {
  const id = c.mode === "wp" && c.at.startsWith("@item:") ? ` data-pr="${esc(c.at.slice(6))}"` : "";
  return n == null ? `<span class="pr"${id}>${say(c.site, "Ask us")}</span>` : `<span class="pr"${id}>${n === 0 ? say(c.site, "Free") : rupees(n)}</span>${was && was > n ? `<s>${rupees(was)}</s>` : ""}`;
};

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const clock = (time: string, site: { lang: string } = { lang: "en" }) => {
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h)) return time;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${say(site, h < 12 || h === 24 ? "am" : "pm")}`;
};

/** Opening hours, with equal days on one line. */
export function hoursList(site: Site) {
  const rows: { from: number; to: number; text: string }[] = [];
  site.biz.hours.forEach((h, i) => {
    const text = h.off ? say(site, "Closed") : say(site, "{a} to {b}", { a: clock(h.o, site), b: clock(h.c, site) });
    const last = rows.at(-1);
    if (last && last.text === text) last.to = i;
    else rows.push({ from: i, to: i, text });
  });
  return rows.map((r) => ({ days: r.from === r.to ? say(site, DAYS[r.from]) : r.from === 0 && r.to === 6 ? say(site, "Every day") : say(site, "{a} to {b}", { a: say(site, DAYS[r.from]), b: say(site, DAYS[r.to]) }), text: r.text }));
}

type AskItem = { id: string; name: string } | undefined;

/** The booking form. It opens WhatsApp with everything already written. */
export function askForm(c: Ctx, item?: AskItem, small = false, intro = "") {
  const { site } = c;
  const { words } = site;
  const L = (text: string) => say(site, text);
  const pick = (...list: string[]) => `<select>${list.map((x) => `<option>${L(x)}</option>`).join("")}</select>`;
  const n = `${c.at}-${small ? "s" : "l"}${item ? "i" : ""}`.replace(/[^a-z0-9-]/gi, "");
  const f = (label: string, name: string, input: string, wide = false) => `<label class="f${wide ? " wide" : ""}" for="${n}${name}"><span>${label}</span>${input.replace("<*", `<input id="${n}${name}" name="${label}"`).replace("<select", `<select id="${n}${name}" name="${label}"`).replace("<textarea", `<textarea id="${n}${name}" name="${label}"`)}</label>`;
  const count = (label: string, name: string, start: number, min: number) => `<div class="f"><span id="${n}${name}l">${label}</span><div class="ct" role="group" aria-labelledby="${n}${name}l"><button type="button" data-step="-1" aria-label="${say(c.site, "Less")}">${icon("minus", 18)}</button><input name="${label}" value="${start}" inputmode="numeric" data-min="${min}" readonly aria-labelledby="${n}${name}l"><button type="button" data-step="1" aria-label="${say(c.site, "More")}">${icon("plus", 18)}</button></div></div>`;
  const choose = item
    ? `<input type="hidden" name="${esc(words.one)}" value="${esc(plain(item.name))}">`
    : site.items.length
      ? f(esc(words.one), "item", `<select data-pick><option value="">${say(c.site, "Not sure yet")}</option>${site.items.filter((x) => !x.out).map((x) => `<option>${esc(plain(x.name))}</option>`).join("")}</select>`, true)
      : "";
  const day = (label: string, name: string) => f(label, name, `<* type="date" data-day>`);
  const kind: Record<string, string> = {
    trip: choose + day(L("Travel date"), "d1") + count(L("Travellers"), "p", 2, 1) + (small ? "" : f(L("Pickup from"), "from", pick("Haridwar", "Rishikesh", "Dehradun", "Delhi", "Another city"), true)),
    stay: choose + day(L("Check-in"), "d1") + day(L("Check-out"), "d2") + count(L("Adults"), "p", 2, 1) + count(L("Children"), "k", 0, 0),
    visit: choose + day(L("Day"), "d1") + f(L("Time"), "tm", pick("Morning", "Afternoon", "Evening")),
    order: choose + f(L("How many"), "q", `<* type="number" min="1" value="1" inputmode="numeric">`),
    sponsor: choose + f(L("How would you like to help?"), "how", pick("Pay for food", "Pay for treatment", "Adopt", "Come and help"), true),
  };
  return `<form class="ask" data-ask="${esc(intro || say(site, "Namaste {name}, I would like to ask about this.", { name: plain(site.biz.name) }))}" novalidate>
${kind[words.ask] ?? kind.visit}
${f(L("Your name"), "nm", `<* autocomplete="name" required>`, small)}
${small ? "" : f(L("Phone"), "ph", `<* type="tel" autocomplete="tel" inputmode="tel" required>`)}
${small ? "" : f(L("Anything else?"), "nt", `<textarea rows="3"></textarea>`, true)}
<p class="er" role="alert" hidden></p>
<button class="b b1 wide" type="submit">${icon("whatsapp", 20)}<span>${esc(words.book)}</span></button>
<p class="hint wide">${say(c.site, "Opens WhatsApp with your message ready. You only press send.")}</p>
</form>`;
}

/** In Arabic text a phone number would change its order. This keeps it as it is dialled. */
export const number = (c: Ctx, text: string) => (isArabic(c.site) ? `<bdi dir="ltr">${esc(text)}</bdi>` : esc(text));

export { esc, icon };
