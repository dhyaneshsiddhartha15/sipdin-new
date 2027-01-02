/** Puts sections together into whole pages: the top, the bottom, the windows and the details for Google. */

import { askForm, DAYS, esc as _esc, file, go, hoursList, icon, mark, number, pic, tx, wa, type Ctx, type Mode } from "./core";
import { CSS, siteCss, themeCss } from "./css";
import { itemPage, KINDS, postPage, qr, upi } from "./sections";
import type { Img, Item, Page, Section, Site } from "./types";
import { ARABIC_SCRIPT, isArabic, say } from "./words";
import { esc, itemSlug, phoneDigits, plain, postSlug, rich } from "./util";

/** After an Arabic word the sign of a price would jump to its other side. An invisible mark keeps it in place. */
const prices = (c: Ctx, html: string) => (isArabic(c.site) && c.mode !== "edit" ? html.replace(/₹(?=\d)/g, "\u200e₹") : html);

export type Sheet = { slug: string; title: string; about: string; body: string; bodyClass: string; kind: "page" | "item" | "post" };

const EDGES: Record<string, string> = {
  ridge: "M0 100V62L90 40l70 24 96-46 74 38 84-52 104 66 70-30 92 44 86-58 98 50 76-34 90 42 80-54 100 48 90-24V100Z",
  wave: "M0 100V46c120-52 240-52 360 0s240 52 360 0 240-52 360 0 80 34 120 34v20Z",
  slant: "M0 100V100L1200 0V100Z",
  scallop: "",
};

/** The shape between two sections with different colours. */
function edge(site: Site, now: Section, next: Section | undefined) {
  const { edge: kind } = site.theme;
  if (!next || kind === "none" || kind === "arch") return "";
  const a = now.bg ?? "plain";
  const b = next.bg ?? "plain";
  const photo = now.type === "hero" && (now.v === "photo" || now.v === "type");
  if (a === b && !photo) return "";
  if (!photo && !["dark", "accent"].includes(a) && !["dark", "accent"].includes(b)) return "";
  const colour = { plain: site.theme.ground, tint: site.theme.tint, dark: site.theme.dark, accent: site.theme.accent }[b];
  if (kind === "scallop") return `<div class="edge" aria-hidden="true" style="height:22px;background:radial-gradient(22px at 50% 22px,${colour} 98%,#0000) 0 0/44px 100%"></div>`;
  return `<div class="edge" aria-hidden="true" style="--next:${colour}"><svg viewBox="0 0 1200 100" preserveAspectRatio="none" fill="currentColor"><path d="${EDGES[kind]}"/></svg></div>`;
}

export function drawSection(c0: Ctx, s: Section, next?: Section) {
  const kind = KINDS[s.type];
  if (!kind || (s.hide && c0.mode !== "edit")) return "";
  const c = { ...c0, at: s.id };
  return `<section id="${esc(s.id)}" class="s ${s.type} v-${s.v ?? Object.keys(kind.looks ?? { a: 1 })[0]} bg-${s.bg ?? "plain"}${s.gap ? ` gap-${s.gap}` : ""}${s.hide ? " is-hid" : ""}"${c.mode === "edit" ? ` data-s="${esc(s.id)}"` : ""}>${kind.draw(c, s.d, s)}${edge(c.site, s, next)}</section>`;
}

const drawPage = (c: Ctx, page: Page) => {
  const list = page.sections.filter((s) => c.mode === "edit" || !s.hide);
  return list.map((s, i) => drawSection(c, s, list[i + 1])).join("\n");
};

function logo(c: Ctx) {
  const { biz } = c.site;
  const at = { ...c, at: "@biz" };
  return `<a class="logo" ${go(c, "page:home")}${biz.logo?.src ? ` aria-label="${esc(plain(biz.name))}"` : ""}>${biz.logo?.src ? pic(at, "logo", biz.logo, 320, "", true) : `<span${mark(at, "name")}>${rich(biz.name)}</span>`}</a>`;
}

export function top(c: Ctx, current: string) {
  const { site } = c;
  const links = site.pages.filter((p) => p.menu);
  const nav = c.mode === "wp" ? "{{nav}}" : links.map((p) => `<a ${go(c, `page:${p.slug}`)}${p.slug === current ? ' aria-current="page"' : ""}>${esc(plain(p.name))}</a>`).join("");
  const { notice } = site.fx;
  return `${notice.on && (notice.text || c.mode === "edit") ? `<div class="note" data-notice><span>${notice.to ? `<a ${go(c, notice.to)}>` : ""}<span${mark({ ...c, at: "@fx" }, "notice.text")}>${rich(notice.text)}</span>${notice.to ? "</a>" : ""}</span><button type="button" aria-label="${say(c.site, "Close")}" data-close-notice>${icon("x", 20)}</button></div>` : ""}
<header class="top bg-plain"><div class="w">${logo(c)}<nav class="nav" aria-label="${say(c.site, "Main")}">${nav}</nav><div class="tr">${site.fx.basket ? `<button type="button" class="ibt" data-open="basket" aria-label="${say(c.site, "Basket")}">${icon("shopping-bag", 24)}<i data-count-all hidden>0</i></button>` : ""}<a class="b b1" ${go(c, site.words.ask === "order" ? `page:${orderPage(site)}` : "book")}><span${mark({ ...c, at: "@words" }, "book")}>${esc(site.words.book)}</span></a><button type="button" class="ibt burger" aria-label="${say(c.site, "Menu")}" aria-expanded="false" data-menu>${icon("menu", 26)}</button></div></div></header>
<div class="sheet" id="sheet" hidden><button type="button" class="ibt" aria-label="${say(c.site, "Close the menu")}" data-menu>${icon("x", 28)}</button><nav aria-label="${say(c.site, "Menu")}">${nav}</nav></div>`;
}

const orderPage = (site: Site) => site.pages.find((p) => p.sections.some((s) => s.type === "menu" || (s.type === "items" && s.d.filters)))?.slug ?? "home";

export function bottom(c: Ctx) {
  const { site } = c;
  const { biz, fx, words } = site;
  const at = { ...c, at: "@biz" };
  const so = [["instagram", biz.insta, say(site, "Instagram")], ["facebook", biz.fb, say(site, "Facebook")], ["youtube", biz.yt, say(site, "YouTube")]].filter(([, url]) => url);
  const year = c.mode === "wp" ? "{{year}}" : String(new Date().getFullYear());
  return `<footer class="foot bg-dark"><div class="w"><div class="fg"><div>${logo(c)}${tx(at, "p", "line", biz.line, "sm", "One line about your business")}<div class="so">${so.map(([i, url, name]) => `<a class="ibt" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${name}">${icon(i, 24)}</a>`).join("")}</div></div>
<div><p class="stt">${say(c.site, "Pages")}</p><ul>${c.mode === "wp" ? "{{footnav}}" : site.pages.filter((p) => p.menu || p.slug === "home").map((p) => `<li><a ${go(c, `page:${p.slug}`)}>${esc(plain(p.name))}</a></li>`).join("")}</ul></div>
<div><p class="stt">${say(c.site, "Open")}</p><ul class="sm">${hoursList(site).map((r) => `<li>${r.days}<br>${r.text}</li>`).join("")}</ul></div>
<div><p class="stt">${say(c.site, "Find us")}</p><ul><li><a ${go(c, "tel")}>${number(c, biz.phone)}</a></li>${biz.email ? `<li><a ${go(c, "mail")}>${esc(biz.email)}</a></li>` : ""}<li><a ${go(c, "map")}>${esc(biz.address)}</a></li></ul></div></div>
<div class="fb"><p>© ${year} ${esc(plain(biz.name))}${biz.reg ? `. ${esc(biz.reg)}` : ""}</p><p>${say(c.site, "Website by")} <a href="https://www.sidpin.digital" target="_blank" rel="noopener">Sidpin Digital</a></p></div></div></footer>
<dialog id="ask" aria-labelledby="askt"><div class="dw"><div class="dh"><p class="h3" id="askt">${esc(words.book)}</p><button type="button" aria-label="${say(c.site, "Close")}" data-close>${icon("x", 24)}</button></div>${askForm({ ...c, at: "dialog" })}</div></dialog>
${fx.basket ? `<dialog id="basket" aria-labelledby="bkt"><div class="dw"><div class="dh"><p class="h3" id="bkt">${say(c.site, "Your basket")}</p><button type="button" aria-label="${say(c.site, "Close")}" data-close>${icon("x", 24)}</button></div><div data-basket></div></div></dialog>` : ""}
<dialog id="light" aria-label="${say(c.site, "Photo")}"><img alt="" src="data:,"><button type="button" class="l" aria-label="${say(c.site, "Previous")}">${icon("chevron-left", 26)}</button><button type="button" class="r" aria-label="${say(c.site, "Next")}">${icon("chevron-right", 26)}</button><button type="button" class="c" aria-label="${say(c.site, "Close")}" data-close>${icon("x", 26)}</button></dialog>
${fx.popup.on ? `<dialog id="pop" data-after="${fx.popup.after}" aria-labelledby="popt"><div class="dw"><div class="dh"><p class="h3" id="popt">${rich(fx.popup.title)}</p><button type="button" aria-label="${say(c.site, "Close")}" data-close>${icon("x", 24)}</button></div><p>${rich(fx.popup.text)}</p><div class="bs"><a class="b b1" ${go(c, fx.popup.to)}><span>${rich(fx.popup.label)}</span></a></div></div></dialog>` : ""}
<div id="say" role="status" hidden></div>
<a class="wfl" ${go(c, "wa")} aria-label="${say(c.site, "Chat on WhatsApp")}">${icon("whatsapp", 32)}</a>
${fx.bar ? `<div class="dock bg-plain"><a class="b b2" ${go(c, "tel")}>${icon("phone", 19)}<span>${say(c.site, "Call")}</span></a><a class="b b1" ${go(c, "wa")}>${icon("whatsapp", 20)}<span>${say(c.site, "WhatsApp")}</span></a></div>` : ""}`;
}

/** What the script on the page needs to know. */
export function pageData(c: Ctx) {
  const { site } = c;
  return JSON.stringify({ wa: phoneDigits(site.biz.wa || site.biz.phone), name: plain(site.biz.name), upi: site.biz.upi, key: site.id, qr: site.fx.basket && site.biz.upi ? qr(upi(c), say(site, "UPI QR code")) : "", order: orderPage(site), ...(isArabic(site) && { lang: "ar", t: ARABIC_SCRIPT }) }).replace(/</g, "\\u003c");
}

export function sheets(site: Site): { slug: string; kind: Sheet["kind"]; id: string }[] {
  const list: { slug: string; kind: Sheet["kind"]; id: string }[] = site.pages.map((p) => ({ slug: p.slug, kind: "page", id: p.id }));
  if (site.pages.some((p) => p.sections.some((s) => s.type === "items" || s.type === "menu") || site.items.length)) site.items.forEach((x) => list.push({ slug: itemSlug(site, x.id), kind: "item", id: x.id }));
  site.posts.forEach((x) => list.push({ slug: postSlug(site, x.id), kind: "post", id: x.id }));
  return list;
}

/** Draws one page. `slug` can be a page, a trip or an article. */
export function drawSheet(site: Site, slug: string, mode: Mode, img: Ctx["img"]): Sheet | null {
  const c: Ctx = { site, mode, page: slug, img, at: "" };
  const page = site.pages.find((p) => p.slug === slug);
  const item: Item | undefined = page ? undefined : site.items.find((x) => itemSlug(site, x.id) === slug);
  const post = page || item ? undefined : site.posts.find((x) => postSlug(site, x.id) === slug);
  if (!page && !item && !post) return null;
  const name = plain(site.biz.name);
  const body = page ? drawPage(c, page) : item ? itemPage(c, item) : postPage(c, post!.id);
  const current = page?.slug ?? "";
  const first = page?.sections.find((s) => !s.hide);
  const inner = !(page && first?.type === "hero" && (site.theme.bar !== "over" || first.v === "photo" || first.v === "type"));
  const title = page ? page.title || (page.slug === "home" ? `${name}${isArabic(site) ? "،" : ","} ${plain(site.biz.city)}` : `${plain(page.name)} | ${name}`) : `${plain(item?.name ?? post?.title)} | ${name}`;
  const about = page ? page.about || plain(site.biz.line) : plain(item?.short ?? post?.short);
  return { slug, kind: page ? "page" : item ? "item" : "post", title, about, body: prices(c, `${top(c, current)}<main id="main">${body}</main>${bottom(c)}`), bodyClass: `k-${site.theme.card} bar-${site.theme.bar} e-${site.theme.edge}${inner ? " pg-in" : ""}${site.fx.bar ? " has-dock" : ""}` };
}

/** Facts for Google, written as structured data. */
export function schema(site: Site, sheet: Sheet, url: (slug: string) => string, img: (i: Img | undefined) => string) {
  const { biz } = site;
  const type: Record<string, string> = { travel: "TravelAgency", stay: "LodgingBusiness", cafe: "CafeOrCoffeeShop", yoga: "SportsActivityLocation", gym: "ExerciseGym", ngo: "NGO", shop: "Store", clinic: "MedicalClinic" };
  const org = {
    "@type": type[site.design] ?? "LocalBusiness",
    "@id": `${url("home")}#business`,
    name: plain(biz.name),
    url: url("home"),
    telephone: `+${phoneDigits(biz.phone)}`,
    ...(biz.email && { email: biz.email }),
    address: { "@type": "PostalAddress", streetAddress: plain(biz.address), addressLocality: plain(biz.city), addressCountry: "IN" },
    ...(site.design !== "ngo" && { openingHoursSpecification: biz.hours.flatMap((h, i) => (h.off ? [] : [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[i], opens: h.o, closes: h.c }])) }),
    sameAs: [biz.insta, biz.fb, biz.yt].filter(Boolean),
  };
  const graph: unknown[] = [org];
  const item = sheet.kind === "item" ? site.items.find((x) => itemSlug(site, x.id) === sheet.slug) : undefined;
  if (item && item.price != null && ["shop", "travel", "cafe"].includes(site.design)) graph.push({ "@type": "Product", name: plain(item.name), description: plain(item.short), image: img(item.img), offers: { "@type": "Offer", price: item.price, priceCurrency: "INR", availability: `https://schema.org/${item.out ? "OutOfStock" : "InStock"}`, url: url(sheet.slug) } });
  const page = site.pages.find((p) => p.slug === sheet.slug);
  const faq = page?.sections.filter((s) => s.type === "faq" && !s.hide).flatMap((s) => (s.d.items ?? []) as { q: string; a: string }[]) ?? [];
  if (faq.length) graph.push({ "@type": "FAQPage", mainEntity: faq.map((x) => ({ "@type": "Question", name: plain(x.q), acceptedAnswer: { "@type": "Answer", text: plain(x.a) } })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export { CSS, file, siteCss, themeCss, wa };
export const escape = _esc;
