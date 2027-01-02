/** Every kind of section a page can have. Each one gets its data and returns HTML. */

import qrcode from "qrcode-generator";
import { askForm, btn, clock, DAYS, go, head, hoursList, icon, mapUrl, mark, number, pic, price, tx, type Ctx } from "./core";
import type { Data, Item, Section } from "./types";
import { esc, phoneDigits, plain, rich, rupees } from "./util";
import { isArabic, say } from "./words";

type Draw = (c: Ctx, d: Data, s: Section) => string;

const each = <T,>(list: T[] | undefined, draw: (x: T, i: number) => string) => (list ?? []).map(draw).join("");
const li = (c: Ctx, path: string, i: number) => mark(c, `${path}.${i}`, "i");
const w = (inside: string, cls = "") => `<div class="w ${cls}">${inside}</div>`;

export function qr(text: string, label = "UPI QR code") {
  const code = qrcode(0, "M");
  code.addData(text);
  code.make();
  const n = code.getModuleCount();
  let path = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.isDark(y, x)) path += `M${x + 2} ${y + 2}h1v1h-1z`;
  return `<svg class="qr" viewBox="0 0 ${n + 4} ${n + 4}" role="img" aria-label="${esc(label)}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 4}v${n + 4}H0z"/><path fill="#111" d="${path}"/></svg>`;
}

export const upi = (c: Ctx, amount?: number, note = "") => `upi://pay?pa=${encodeURIComponent(c.site.biz.upi)}&pn=${encodeURIComponent(plain(c.site.biz.name))}&cu=INR${amount ? `&am=${amount}` : ""}${note ? `&tn=${encodeURIComponent(note)}` : ""}`;

/* ---------- One card for a trip, room, dish, class or product ---------- */

export function card(c: Ctx, item: Item, cls = "") {
  const { words, fx } = c.site;
  const at = { ...c, at: `@item:${item.id}` };
  const buy = words.ask === "order" && fx.basket;
  const facts = item.facts.filter((f) => /[a-z\u0620-\u064a]/i.test(f.v) && plain(f.v).length > 3).slice(0, 2);
  return `<article class="card ${cls}${item.out ? " gone" : ""}" data-n="${esc(plain(`${item.name} ${item.short} ${item.cat}`).toLowerCase())}" data-c="${esc(item.cat)}" data-p="${item.price ?? 0}"${c.mode === "edit" || c.mode === "wp" ? ` data-it="${item.id}"` : ""}>
<a class="ph" ${go(c, `item:${item.id}`)} tabindex="-1" aria-hidden="true">${pic(at, "img", item.img, 760)}${item.tag ? `<span class="tag"${mark(at, "tag")}>${rich(item.tag)}</span>` : ""}${item.out ? `<span class="tag off">${say(c.site, "Sold out")}</span>` : ""}</a>
<div class="cb">
${facts.length ? `<p class="meta">${facts.map((f) => `<span>${esc(plain(f.v))}</span>`).join("")}</p>` : ""}
<h3><a ${go(c, `item:${item.id}`)}>${item.veg != null ? veg(c, item.veg) : ""}<span${mark(at, "name")}>${rich(item.name)}</span></a></h3>
${tx(at, "p", "short", item.short, "sm")}
<div class="cf"><p>${price(at, item.price, item.was)}${item.price && words.per ? ` <small>${esc(words.per)}</small>` : ""}</p>${buy && item.price != null && !item.out ? `<button type="button" class="b b1 mini" data-add="${esc(item.id)}" data-name="${esc(plain(item.name))}" data-price="${item.price}">${icon("plus", 18)}<span>${say(c.site, "Add")}</span></button>` : `<a class="b b2 mini" ${go(c, `item:${item.id}`)}><span>${say(c.site, "Details")}</span></a>`}</div>
</div></article>`;
}

const veg = (c: Ctx, yes: boolean) => `<i class="veg${yes ? "" : " non"}" role="img" aria-label="${say(c.site, yes ? "Vegetarian" : "Not vegetarian")}"></i>`;

function searchBar(c: Ctx) {
  const { site } = c;
  const { words } = site;
  const cats = site.cats.filter((k) => site.items.some((x) => x.cat === k));
  if (words.ask === "stay") {
    return `<form class="find" data-ask="${esc(say(site, "Namaste {name}, is a room free on these dates?", { name: plain(site.biz.name) }))}" novalidate>
<label class="f" ><span>${say(c.site, "Check-in")}</span><input type="date" name="${say(c.site, "Check-in")}" data-day required></label>
<label class="f"><span>${say(c.site, "Check-out")}</span><input type="date" name="${say(c.site, "Check-out")}" data-day required></label>
<label class="f"><span>${say(c.site, "Guests")}</span><select name="${say(c.site, "Guests")}">${["1 guest", "2 guests", "3 guests", "4 guests", "5 or more"].map((x, i) => `<option${i === 1 ? " selected" : ""}>${say(site, x)}</option>`).join("")}</select></label>
<button class="b b1" type="submit">${icon("whatsapp", 20)}<span>${say(c.site, "Ask if it is free")}</span></button><p class="er" role="alert" hidden></p></form>`;
  }
  const list = site.pages.find((p) => p.sections.some((x) => x.type === "items" && x.d.filters))?.slug ?? "home";
  return `<form class="find" data-find ${go(c, `page:${list}`).replace("href=", "data-to=")}>
<label class="f"><span>${esc(words.one)}</span><select name="cat"><option value="">${say(site, "All {many}", { many: esc(words.many.toLowerCase()) })}</option>${cats.map((k) => `<option>${esc(k)}</option>`).join("")}</select></label>
<label class="f"><span>${say(c.site, "Look for")}</span><input name="q" type="search" placeholder="${say(c.site, "A name or a place")}"></label>
<label class="f"><span>${say(c.site, "Price up to")}</span><select name="max"><option value="">${say(c.site, "Any price")}</option>${steps(site.items).map((n) => `<option value="${n}">${rupees(n)}</option>`).join("")}</select></label>
<button class="b b1" type="submit">${icon("search", 20)}<span>${say(c.site, "Search")}</span></button></form>`;
}

function steps(items: Item[]) {
  const top = Math.max(0, ...items.map((x) => x.price ?? 0));
  if (!top) return [];
  const unit = 10 ** Math.max(1, Math.floor(Math.log10(top)) - 0);
  const set = [0.25, 0.5, 0.75, 1].map((t) => Math.ceil((top * t) / (unit / 4)) * (unit / 4));
  return [...new Set(set)].filter((n) => n > 0);
}

/* ---------- First screens ---------- */

const hero: Draw = (c, d, s) => {
  const v = s.v ?? "photo";
  const words = `${tx(c, "p", "kicker", d.kicker, "kick", "Small line above")}${tx(c, "h1", "title", d.title, "h1", "Your headline")}${tx(c, "p", "text", d.text, "lead", "One or two sentences")}<div class="bs">${btn(c, "b1", d.b1)}${btn(c, "b2", d.b2, "b2")}</div>${tx(c, "p", "note", d.note, "tiny", "A small note (optional)")}`;
  const find = d.find ? searchBar(c) : "";
  const facts = d.facts?.length ? `<dl class="hf">${each(d.facts as { v: string; l: string }[], (f, i) => `<div${li(c, "facts", i)}>${tx(c, "dt", `facts.${i}.v`, f.v)}${tx(c, "dd", `facts.${i}.l`, f.l)}</div>`)}</dl>` : "";
  const top = pic(c, "img", d.img, v === "photo" || v === "type" ? 2000 : 1300, "", true);
  const more = (d.imgs ?? []) as { src: string }[];
  if (v === "photo") return `<div class="bgp">${top}</div>${w(`<div class="ht">${words}</div>${facts}`)}${find ? w(find, "fw") : ""}`;
  if (v === "arch") return w(`<div class="ht">${words}</div><div class="ar">${top}${each(more, (m, i) => pic(c, `imgs.${i}`, m, 700, `a${i}`))}</div>`) + (find ? w(find, "fw") : "") + (facts ? w(facts) : "");
  if (v === "poster") return `<div class="awn" aria-hidden="true"></div>${w(`<div class="ht">${words}</div><div class="dish">${top}${tx(c, "span", "badge", d.badge, "bdg", "Badge")}</div>`)}${d.run ? `<div class="run" aria-hidden="true"><p${mark(c, "run")}>${rich(d.run)}</p><p>${rich(d.run)}</p><p>${rich(d.run)}</p><p>${rich(d.run)}</p></div>` : ""}`;
  if (v === "round") return w(`<div class="sun">${top}</div><div class="ht">${words}</div>${facts}`);
  if (v === "type") return `<div class="big" style="--n:${Math.max(3, plain(d.big).length)}">${tx(c, "p", "big", d.big, "bw", "BIG WORD")}</div><div class="cut">${top}</div><div class="w" style="--n:${Math.max(3, plain(d.big).length)}"><div class="ht">${words}</div>${facts}</div>`;
  if (v === "seam") return w(`<div class="ht">${words}${facts}</div><div class="sm-ph">${top}</div>`);
  return w(`<div class="ht">${words}${facts}</div><div class="sp"><div class="spp">${top}</div>${d.cardTitle || c.mode === "edit" ? `<div class="fl">${icon(d.cardIcon ?? "calendar", 26)}<div>${tx(c, "p", "cardTitle", d.cardTitle, "flt", "Card title")}${tx(c, "p", "cardText", d.cardText, "sm", "Card text")}</div></div>` : ""}</div>`) + (find ? w(find, "fw") : "");
};

/* ---------- Content ---------- */

type Row = { icon?: string; img?: { src: string }; t: string; x?: string; to?: string; k?: string; n?: string };

const strip: Draw = (c, d) => w(`<ul class="st">${each(d.items as Row[], (x, i) => `<li${li(c, "items", i)}>${icon(x.icon ?? "check", 24)}<div>${tx(c, "p", `items.${i}.t`, x.t, "stt")}${tx(c, "p", `items.${i}.x`, x.x, "sm", "Detail")}</div></li>`)}</ul>`);

const cards: Draw = (c, d, s) =>
  w(`${head(c, d as { title: string })}<ul class="g g${Math.min(4, Math.max(2, d.items?.length ?? 3))} cs">${each(d.items as Row[], (x, i) => {
    const inner = `${s.v === "photos" ? `<div class="ph">${pic(c, `items.${i}.img`, x.img, 760)}</div>` : s.v === "numbers" ? `<span class="no" aria-hidden="true">${i + 1}</span>` : `<span class="ib"${mark(c, `items.${i}.icon`, "c")}>${icon(x.icon ?? "check", 26)}</span>`}<div>${tx(c, "h3", `items.${i}.t`, x.t, "h3")}${tx(c, "p", `items.${i}.x`, x.x, "sm", "Explain it in one sentence")}</div>`;
    return `<li${li(c, "items", i)}>${x.to && c.mode !== "edit" ? `<a class="cl" ${go(c, x.to)}>${inner}</a>` : `<div class="cl">${inner}</div>`}</li>`;
  })}</ul>`);

const items: Draw = (c, d, s) => {
  const { site } = c;
  let list = site.items.filter((x) => !d.cat || x.cat === d.cat);
  if (d.tagged) list = list.filter((x) => x.tag);
  if (d.limit) list = list.slice(0, d.limit);
  const cats = site.cats.filter((k) => list.some((x) => x.cat === k));
  const tools = d.filters
    ? `<div class="tools" data-tools><div class="chips" role="group" aria-label="${say(c.site, "Show")}"><button type="button" class="chip" aria-pressed="true" data-cat="">${say(c.site, "All")}</button>${cats.map((k) => `<button type="button" class="chip" aria-pressed="false" data-cat="${esc(k)}">${esc(k)}</button>`).join("")}</div><div class="tl"><label class="sr"><span class="vh">${say(c.site, "Search")}</span>${icon("search", 18)}<input type="search" placeholder="${say(c.site, "Search")}" data-q></label><label><span class="vh">${say(c.site, "Sort")}</span><select data-sort><option value="">${say(c.site, "Our order")}</option><option value="low">${say(c.site, "Price: low to high")}</option><option value="high">${say(c.site, "Price: high to low")}</option></select></label></div></div>`
    : "";
  const rail = s.v === "rail";
  return w(`${head(c, d as { title: string })}${tools}${rail ? `<div class="rail" data-rail><div class="rt">${list.map((x) => card(c, x)).join("")}</div><button type="button" class="rb l" aria-label="${say(c.site, "Back")}">${icon("arrow-left")}</button><button type="button" class="rb r" aria-label="${say(c.site, "More")}">${icon("arrow-right")}</button></div>` : `<div class="${s.v === "rows" ? "rows" : `g g${s.v === "big" ? 2 : 3}`} il">${list.map((x) => card(c, x)).join("")}</div>`}${d.filters ? `<p class="none" hidden>${say(c.site, "Nothing matches. Try another word, or clear the filters.")}</p>` : ""}`);
};

const tiles: Draw = (c, d, s) =>
  w(`${head(c, d as { title: string })}<ul class="tiles ${s.v ?? "mosaic"} n${d.items?.length ?? 0}">${each(d.items as Row[], (x, i) => `<li${li(c, "items", i)}><a class="tile" ${go(c, x.to ?? "book")}${mark(c, `items.${i}`, "l")}>${pic(c, `items.${i}.img`, x.img, i < 2 ? 1000 : 700)}<span class="tt">${tx(c, "b", `items.${i}.t`, x.t)}${tx(c, "span", `items.${i}.x`, x.x, "", "Detail")}</span></a></li>`)}</ul>`);

const menu: Draw = (c, d, s) => {
  const { site } = c;
  const cats = site.cats.filter((k) => site.items.some((x) => x.cat === k));
  const row = (x: Item) => {
    const at = { ...c, at: `@item:${x.id}` };
    return `<li class="dish-r${x.out ? " gone" : ""}" data-veg="${x.veg === false ? 0 : 1}"${c.mode === "edit" ? ` data-it="${x.id}"` : ""}>${s.v === "photos" && x.img?.src ? `<div class="dph">${pic(at, "img", x.img, 240)}</div>` : ""}<div class="dt"><h4>${x.veg != null ? veg(c, x.veg) : ""}<span${mark(at, "name")}>${rich(x.name)}</span>${x.tag ? `<em>${rich(x.tag)}</em>` : ""}</h4>${tx(at, "p", "short", x.short, "sm")}</div><div class="dp">${price(at, x.price)}${x.out ? `<small>${say(c.site, "Sold out")}</small>` : site.fx.basket && x.price != null ? `<button type="button" class="b b2 mini" data-add="${esc(x.id)}" data-name="${esc(plain(x.name))}" data-price="${x.price}">${icon("plus", 18)}<span>${say(c.site, "Add")}</span></button>` : ""}</div></li>`;
  };
  return w(`${head(c, d as { title: string })}<div class="mn" data-tabs><div class="mt"><div class="chips" role="tablist">${cats.map((k, i) => `<button type="button" role="tab" class="chip" aria-selected="${i === 0}" id="${c.at}t${i}" aria-controls="${c.at}p${i}">${esc(k)}</button>`).join("")}</div>${site.items.some((x) => x.veg === false) ? `<label class="sw"><input type="checkbox" data-vegonly><span>${say(c.site, "Only veg")}</span></label>` : ""}</div>${cats.map((k, i) => `<div role="tabpanel" id="${c.at}p${i}" aria-labelledby="${c.at}t${i}"${i ? " hidden" : ""}><ul class="dl">${site.items.filter((x) => x.cat === k).map(row).join("")}</ul></div>`).join("")}</div>${tx(c, "p", "note", d.note, "tiny", "A small note, such as taxes")}`);
};

const timetable: Draw = (c, d) => {
  const rows = (d.items ?? []) as { d: string; t: string; n: string; w: string; l: string }[];
  const on = (r: { d: string }, day: number) => !r.d || r.d.split(",").includes(String(day));
  return w(`${head(c, d as { title: string })}<div class="tb" data-days><div class="chips" role="tablist" aria-label="${say(c.site, "Day")}">${DAYS.map((x, i) => `<button type="button" role="tab" class="chip" aria-selected="${i === 0}" data-day="${i}">${isArabic(c.site) ? say(c.site, x) : x.slice(0, 3)}</button>`).join("")}</div>
<ul class="tl-l">${each(rows, (r, i) => `<li data-on="${DAYS.map((_, k) => (on(r, k) ? 1 : 0)).join("")}"${on(r, 0) ? "" : " hidden"}${li(c, "items", i)}>${tx(c, "b", `items.${i}.t`, r.t, "tm", "6:30 am")}<div>${tx(c, "h3", `items.${i}.n`, r.n, "h3", "Class")}${tx(c, "p", `items.${i}.w`, r.w, "sm", "Teacher")}</div>${tx(c, "span", `items.${i}.l`, r.l, "ln", "60 min")}<a class="b b2 mini" ${go(c, `book:${plain(r.n)}, ${plain(r.t)}`)}><span>${say(c.site, "Join")}</span></a></li>`)}</ul><p class="none" hidden>${say(c.site, "No classes on this day.")}</p></div>`);
};

const plans: Draw = (c, d) => {
  const terms = (d.terms ?? []) as string[];
  const list = (d.items ?? []) as { t: string; x: string; prices: number[]; gets: string[]; hot?: boolean }[];
  return w(`${head(c, d as { title: string })}<div data-plans>${terms.length > 1 ? `<div class="seg" role="radiogroup" aria-label="${say(c.site, "How long")}">${terms.map((t, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-term="${i}">${esc(t)}</button>`).join("")}</div>` : ""}
<ul class="g g${Math.min(4, Math.max(2, list.length))} pl">${each(list, (p, i) => `<li class="${p.hot ? "hot" : ""}"${li(c, "items", i)}>${tx(c, "h3", `items.${i}.t`, p.t, "h3")}${tx(c, "p", `items.${i}.x`, p.x, "sm", "Who is it for?")}<p class="pp">${(p.prices ?? []).map((n, k) => `<span data-price-term="${k}"${k ? " hidden" : ""}><b>${rupees(n)}</b> <small>${esc(terms[k] ?? "")}</small></span>`).join("")}</p><ul class="gt">${each(p.gets, (g, k) => c.mode !== "edit" && !plain(g) ? "" : `<li>${icon("check", 18)}${tx(c, "span", `items.${i}.gets.${k}`, g)}</li>`)}</ul><a class="b ${p.hot ? "b1" : "b2"}" ${go(c, `book:${plain(p.t)}`)}><span>${esc(c.site.words.book)}</span></a></li>`)}</ul></div>${tx(c, "p", "note", d.note, "tiny", "A small note")}`);
};

const stepsList: Draw = (c, d, s) =>
  w(`${head(c, d as { title: string })}<ol class="${s.v === "line" ? "tline" : `g g${Math.min(4, d.items?.length ?? 3)} sp-l`}">${each(d.items as Row[], (x, i) => `<li${li(c, "items", i)}>${s.v === "photos" ? `<div class="ph">${pic(c, `items.${i}.img`, x.img, 600)}</div>` : ""}${s.v === "line" ? tx(c, "b", `items.${i}.k`, x.k, "tm", "Day 1") : `<span class="no" aria-hidden="true">${i + 1}</span>`}<div>${tx(c, "h3", `items.${i}.t`, x.t, "h3")}${tx(c, "p", `items.${i}.x`, x.x, "sm", "What happens")}</div></li>`)}</ol>`);

const story: Draw = (c, d, s) => {
  const words = `<div class="stx">${tx(c, "h2", "title", d.title, "h2", "Title")}${tx(c, "div", "text", d.text, "body", "Tell your story")}${d.facts?.length ? `<dl class="nf">${each(d.facts as { v: string; l: string }[], (f, i) => `<div${li(c, "facts", i)}>${tx(c, "dt", `facts.${i}.v`, f.v)}${tx(c, "dd", `facts.${i}.l`, f.l)}</div>`)}</dl>` : ""}${tx(c, "p", "sign", d.sign, "sign", "Name (optional)")}<div class="bs">${btn(c, "b1", d.b1, "b2")}</div></div>`;
  if (s.v === "wide") return `<div class="bgp">${pic(c, "img", d.img, 2000)}</div>${w(words)}`;
  return w(`<div class="sti">${pic(c, "img", d.img, 1100)}${d.img2 || c.mode === "edit" ? pic(c, "img2", d.img2, 600, "i2") : ""}</div>${words}`);
};

const people: Draw = (c, d) =>
  w(`${head(c, d as { title: string })}<ul class="g g${Math.min(4, Math.max(2, d.items?.length ?? 3))} pe">${each(d.items as Row[], (x, i) => `<li${li(c, "items", i)}><div class="ph">${pic(c, `items.${i}.img`, x.img, 700)}</div>${tx(c, "h3", `items.${i}.t`, x.t, "h3", "Name")}${tx(c, "p", `items.${i}.k`, x.k, "role", "Role")}${tx(c, "p", `items.${i}.x`, x.x, "sm", "One line about them")}</li>`)}</ul>`);

const quotes: Draw = (c, d) =>
  w(`${head(c, d as { title: string })}<ul class="g g${Math.min(3, d.items?.length ?? 3)} qu">${each(d.items as Row[], (x, i) => `<li${li(c, "items", i)}><span class="stars" role="img" aria-label="${say(c.site, "5 stars")}">${icon("star", 18).repeat(5)}</span>${tx(c, "blockquote", `items.${i}.t`, x.t, "", "Their real words")}${tx(c, "p", `items.${i}.n`, x.n, "role", "Name, city")}</li>`)}</ul>`);

const gallery: Draw = (c, d, s) => {
  const list = (d.items ?? []) as { img: { src: string; alt?: string }; k?: string }[];
  const kinds = [...new Set(list.map((x) => x.k).filter(Boolean))] as string[];
  return w(`${head(c, d as { title: string })}${kinds.length > 1 ? `<div class="chips" data-gal role="group" aria-label="${say(c.site, "Show")}"><button type="button" class="chip" aria-pressed="true" data-k="">${say(c.site, "All")}</button>${kinds.map((k) => `<button type="button" class="chip" aria-pressed="false" data-k="${esc(k)}">${esc(k)}</button>`).join("")}</div>` : ""}<ul class="gal ${s.v ?? "grid"}" data-light>${each(list, (x, i) => `<li data-k="${esc(x.k ?? "")}"${li(c, "items", i)}><button type="button" class="gb" aria-label="${say(c.site, "Open photo: {alt}", { alt: esc(x.img?.alt ?? "") })}">${pic(c, `items.${i}.img`, x.img, 1000)}</button></li>`)}</ul>`);
};

const video: Draw = (c, d) => {
  const id = String(d.url ?? "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1] ?? "";
  return w(`${head(c, d as { title: string })}<div class="vid" data-video="${id}">${pic(c, "img", d.img, 1600)}<button type="button" class="play" aria-label="${say(c.site, "Play the film")}">${icon("play", 34)}</button></div>`);
};

const numbers: Draw = (c, d) => w(`${head(c, d as { title: string })}<dl class="num">${each(d.items as { v: string; l: string }[], (x, i) => `<div${li(c, "items", i)}>${tx(c, "dt", `items.${i}.v`, x.v, "", "10")}${tx(c, "dd", `items.${i}.l`, x.l, "", "what it counts")}</div>`)}</dl>`);

const faq: Draw = (c, d) =>
  w(`<div>${tx(c, "h2", "title", d.title, "h2", "Title")}${tx(c, "p", "text", d.text, "lead", "Intro (optional)")}${btn(c, "b1", d.b1, "b2")}</div><div class="fq">${each(d.items as { q: string; a: string }[], (x, i) => `<details${c.mode === "edit" ? " open" : ""}${li(c, "items", i)}><summary>${tx(c, "span", `items.${i}.q`, x.q, "", "Question")}${icon("plus", 22)}</summary>${tx(c, "div", `items.${i}.a`, x.a, "an", "Answer")}</details>`)}</div>`);

const countdown: Draw = (c, d) =>
  w(`<div>${tx(c, "h2", "title", d.title, "h3", "What are we waiting for?")}${tx(c, "p", "text", d.text, "sm", "A short line")}</div><div class="cd" data-until="${esc(d.date ?? "")}"${mark(c, "date", "o")}>${["days", "hours", "min", "sec"].map((x) => `<span><b>0</b><small>${say(c.site, x)}</small></span>`).join("")}</div>${btn(c, "b1", d.b1)}`);

/** Works out a price while the visitor chooses. */
const calc: Draw = (c, d) => {
  const opts = (d.opts ?? []) as { t: string; kind: "one" | "many"; items: { t: string; p: number; each?: boolean }[] }[];
  const n = c.at.replace(/[^a-z0-9]/gi, "");
  return w(`${head(c, d as { title: string })}<form class="pln" data-calc data-base="${d.base ?? 0}" data-ask="${esc(say(c.site, "Namaste {name}, I made this plan on your website.", { name: plain(c.site.biz.name) }))}" novalidate><div class="co">
<div class="f"><span id="${n}c">${esc(d.unit ?? say(c.site, "People"))}</span><div class="ct" role="group" aria-labelledby="${n}c"><button type="button" data-step="-1" aria-label="${say(c.site, "Less")}">${icon("minus", 18)}</button><input name="${esc(d.unit ?? say(c.site, "People"))}" value="${d.start ?? 2}" data-min="1" data-count readonly aria-labelledby="${n}c"><button type="button" data-step="1" aria-label="${say(c.site, "More")}">${icon("plus", 18)}</button></div></div>
${opts.map((o, i) => `<fieldset${li(c, "opts", i)}><legend>${esc(o.t)}</legend><div class="opts">${o.items.map((x, k) => `<label class="op"><input type="${o.kind === "many" ? "checkbox" : "radio"}" name="${esc(o.t)}" value="${esc(x.t)}" data-p="${x.p}"${x.each === false ? ' data-once="1"' : ""}${o.kind !== "many" && k === 0 ? " checked" : ""}><span>${esc(x.t)}${x.p ? `<small>${rupees(x.p)}${x.each === false ? "" : say(c.site, " each")}</small>` : ""}</span></label>`).join("")}</div></fieldset>`).join("")}</div>
<div class="sum"><p class="sm">${say(c.site, "About")}</p><p class="tot" aria-live="polite" data-total>₹0</p>${tx(c, "p", "note", d.note, "sm", "What is not in this price")}<label class="f"><span>${say(c.site, "Your name")}</span><input name="${say(c.site, "Your name")}" autocomplete="name" required></label><p class="er" role="alert" hidden></p><button class="b b1" type="submit">${icon("whatsapp", 20)}<span>${say(c.site, "Send this plan")}</span></button></div></form>`);
};

const donate: Draw = (c, d) => {
  const list = (d.items ?? []) as { v: number; t: string }[];
  const pay = c.site.biz.upi;
  return w(`<div class="dnx">${tx(c, "h2", "title", d.title, "h2", "Title")}${tx(c, "p", "text", d.text, "lead", "What the money does")}${d.img?.src || c.mode === "edit" ? pic(c, "img", d.img, 900) : ""}</div><div class="dn" data-donate><div class="da" role="radiogroup" aria-label="${say(c.site, "Amount")}">${each(list, (x, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-amount="${x.v}"${li(c, "items", i)}><b>${rupees(x.v)}</b>${tx(c, "span", `items.${i}.t`, x.t, "", "What it pays for")}</button>`)}</div>
${pay ? `<div class="dq">${list.map((x, i) => `<div data-qr="${x.v}"${i ? " hidden" : ""}>${qr(upi(c, x.v, say(c.site, "Donation")), say(c.site, "UPI QR code"))}</div>`).join("")}<div><p class="stt">${say(c.site, "Scan with any UPI app")}</p><p class="sm">${say(c.site, "Google Pay, PhonePe, Paytm or BHIM. The amount is filled in.")}</p><p class="id"><code>${esc(pay)}</code><button type="button" class="b t" data-copy="${esc(pay)}">${icon("copy", 18)}<span>${say(c.site, "Copy")}</span></button></p>${list.map((x, i) => `<a class="b b1 paynow" data-pay="${x.v}" href="${esc(upi(c, x.v, say(c.site, "Donation")))}"${i ? " hidden" : ""}><span>${say(c.site, "Pay {x} in a UPI app", { x: rupees(x.v) })}</span></a>`).join("")}</div></div>` : c.mode === "edit" ? `<p class="todo">${say(c.site, "Add your UPI ID in Business details, and the QR code appears here.")}</p>` : ""}${tx(c, "p", "note", d.note, "tiny", "Who receives the money, and any tax receipt")}</div>`);
};

const form: Draw = (c, d) => w(`<div>${tx(c, "h2", "title", d.title, "h2", "Title")}${tx(c, "p", "text", d.text, "lead", "Intro (optional)")}${contactLines(c)}</div>${askForm(c, undefined, false)}`);

export function contactLines(c: Ctx) {
  const { biz } = c.site;
  const row = (name: string, to: string, inside: string) => `<li>${icon(name, 22)}<a ${go(c, to)}>${inside}</a></li>`;
  return `<ul class="cn">${biz.phone ? row("phone", "tel", number(c, biz.phone)) : ""}${row("whatsapp", "wa", say(c.site, "WhatsApp"))}${biz.email ? row("mail", "mail", esc(biz.email)) : ""}${biz.address ? row("map-pin", "map", esc(biz.address)) : ""}</ul>`;
}

const contact: Draw = (c, d) => {
  const { biz } = c.site;
  return w(`<div class="ci">${tx(c, "h2", "title", d.title, "h2", "Title")}${tx(c, "p", "text", d.text, "lead", "Intro (optional)")}${contactLines(c)}<div class="hr"><p class="stt">${say(c.site, "Opening hours")} <span class="open" data-hours="${esc(JSON.stringify(biz.hours.map((h) => (h.off ? 0 : [h.o, h.c]))))}"></span></p><dl>${hoursList(c.site).map((r) => `<div><dt>${r.days}</dt><dd>${r.text}</dd></div>`).join("")}</dl></div></div><div class="map">${c.mode === "edit" || c.mode === "view" ? `<div class="mapx">${icon("map-pin", 34)}<p class="stt">${esc(biz.address)}</p><p class="sm">${say(c.site, "On your live website, Google Maps shows here.")}</p></div>` : `<iframe title="${say(c.site, "Map")}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(plain(`${biz.name}, ${biz.address}`))}&output=embed"></iframe>`}<a class="b b2" href="${esc(mapUrl(c.site))}" target="_blank" rel="noopener">${icon("map-pin", 18)}<span>${say(c.site, "Open in Google Maps")}</span></a></div>`);
};

const cta: Draw = (c, d, s) => `${s.v === "photo" ? `<div class="bgp">${pic(c, "img", d.img, 2000)}</div>` : ""}${w(`${tx(c, "h2", "title", d.title, "h2", "Title")}${tx(c, "p", "text", d.text, "lead", "One sentence")}<div class="bs">${btn(c, "b1", d.b1)}${btn(c, "b2", d.b2, "b2")}</div>`)}`;

const news: Draw = (c, d) => {
  const list = d.limit ? c.site.posts.slice(0, d.limit) : c.site.posts;
  return w(`${head(c, d as { title: string })}<div class="g g3 il">${list.map((x) => {
    const at = { ...c, at: `@post:${x.id}` };
    return `<article class="card post"><a class="ph" ${go(c, `post:${x.id}`)} tabindex="-1" aria-hidden="true">${pic(at, "img", x.img, 760)}</a><div class="cb"><p class="meta"><span>${esc(date(x.date, c.site))}</span></p><h3><a ${go(c, `post:${x.id}`)}><span${mark(at, "title")}>${rich(x.title)}</span></a></h3>${tx(at, "p", "short", x.short, "sm")}</div></article>`;
  }).join("")}</div>`);
};

export const date = (iso: string, site: { lang: string } = { lang: "en" }) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString(isArabic(site) ? "ar-AE-u-nu-latn" : "en-IN", { day: "numeric", month: "long", year: "numeric" });
};

const logos: Draw = (c, d) => w(`${tx(c, "p", "title", d.title, "lt", "Title")}<ul class="lg">${each(d.items as Row[], (x, i) => `<li${li(c, "items", i)}>${x.img?.src ? pic(c, `items.${i}.img`, x.img, 320) : tx(c, "span", `items.${i}.t`, x.t)}</li>`)}</ul>`);

const text: Draw = (c, d) => w(`${tx(c, "h2", "title", d.title, "h2", "Title (optional)")}${tx(c, "div", "text", d.text, "body", "Write here")}`);

/** Code from another service. In the builder it stays closed, so it can't break the editor. */
const code: Draw = (c, d) => w(`${head(c, d as { title: string })}${c.mode === "edit" || c.mode === "view" ? `<p class="todo">${say(c.site, "Your own code runs here on the live website.")}</p>` : String(d.html ?? "")}`);

const basket: Draw = (c, d) => w(`${head(c, d as { title: string })}<div data-basket-page></div>`);

export type Kind = { name: string; group: string; icon: string; draw: Draw; looks?: Record<string, string> };

export const KINDS: Record<string, Kind> = {
  hero: { name: "First screen", group: "Start", icon: "house", draw: hero, looks: { photo: "Full photo", split: "Text and photo", arch: "Arches", poster: "Poster", round: "Round photo", type: "Giant word", seam: "Photo that melts in" } },
  strip: { name: "Quick facts", group: "Start", icon: "check", draw: strip },
  countdown: { name: "Countdown", group: "Start", icon: "timer", draw: countdown },
  items: { name: "Your list, with filters", group: "Sell", icon: "ticket", draw: items, looks: { grid: "Grid", big: "Big photos", rail: "Slide sideways", rows: "Rows" } },
  menu: { name: "Food menu", group: "Sell", icon: "utensils", draw: menu, looks: { list: "Names and prices", photos: "With small photos" } },
  plans: { name: "Fee plans", group: "Sell", icon: "wallet", draw: plans },
  calc: { name: "Price planner", group: "Sell", icon: "indian-rupee", draw: calc },
  timetable: { name: "Timetable", group: "Sell", icon: "calendar", draw: timetable },
  donate: { name: "Donate with UPI", group: "Sell", icon: "hand-heart", draw: donate },
  form: { name: "Booking form", group: "Sell", icon: "mail", draw: form },
  story: { name: "Photo and text", group: "Tell", icon: "book-open", draw: story, looks: { left: "Photo on the left", right: "Photo on the right", wide: "On a full photo" } },
  cards: { name: "Cards", group: "Tell", icon: "sparkles", draw: cards, looks: { icons: "With icons", photos: "With photos", numbers: "With numbers", rows: "Simple rows" } },
  tiles: { name: "Photo tiles", group: "Tell", icon: "map", draw: tiles, looks: { mosaic: "Mosaic", rail: "Slide sideways", round: "Round photos" } },
  steps: { name: "Steps or a day plan", group: "Tell", icon: "footprints", draw: stepsList, looks: { row: "Side by side", line: "Timeline", photos: "With photos" } },
  numbers: { name: "Numbers", group: "Tell", icon: "award", draw: numbers },
  text: { name: "Text", group: "Tell", icon: "file-text", draw: text },
  people: { name: "Team", group: "Trust", icon: "users", draw: people },
  quotes: { name: "What people say", group: "Trust", icon: "star", draw: quotes },
  logos: { name: "Partners and certificates", group: "Trust", icon: "shield-check", draw: logos },
  faq: { name: "Questions", group: "Trust", icon: "message-circle", draw: faq },
  gallery: { name: "Photo gallery", group: "Show", icon: "camera", draw: gallery, looks: { grid: "Grid", mix: "Mixed sizes" } },
  video: { name: "YouTube film", group: "Show", icon: "play", draw: video },
  news: { name: "News and articles", group: "Show", icon: "book-open", draw: news },
  contact: { name: "Address, hours and map", group: "Finish", icon: "map-pin", draw: contact },
  cta: { name: "Closing line", group: "Finish", icon: "arrow-right", draw: cta, looks: { band: "Plain", photo: "On a photo" } },
  basket: { name: "Basket page", group: "Finish", icon: "shopping-bag", draw: basket },
  code: { name: "Your own code", group: "Finish", icon: "globe", draw: code },
};

/* ---------- The page of one trip, room or product ---------- */

export function itemPage(c0: Ctx, item: Item) {
  const c = { ...c0, at: `@item:${item.id}` };
  const { site } = c;
  const { words, fx } = site;
  const shots = [item.img, ...(item.more ?? [])];
  const near = site.items.filter((x) => x.id !== item.id && x.cat === item.cat).concat(site.items.filter((x) => x.id !== item.id && x.cat !== item.cat)).slice(0, 3);
  const buy = words.ask === "order" && fx.basket && item.price != null;
  const back = site.pages.find((p) => p.sections.some((s) => (s.type === "items" && s.d.filters) || s.type === "menu"))?.slug ?? "home";
  return `<section class="s it bg-plain">${w(`<a class="back" ${go(c, `page:${back}`)}>${icon("arrow-left", 18)} ${say(site, "All {many}", { many: esc(words.many.toLowerCase()) })}</a>
<div class="shots n${Math.min(3, shots.length)}" data-light>${shots.map((x, i) => `<button type="button" class="gb" aria-label="${say(c.site, "Open photo")}">${pic(c, i ? `more.${i - 1}` : "img", x, i ? 800 : 1500, "", i === 0)}</button>`).join("")}</div>
<div class="im"><div class="ix">${item.tag ? `<p class="tag in">${rich(item.tag)}</p>` : ""}${tx(c, "h1", "name", item.name, "h1 s2")}${tx(c, "p", "short", item.short, "lead")}
<dl class="fx">${item.facts.map((f, i) => `<div>${tx(c, "dt", `facts.${i}.k`, f.k)}${tx(c, "dd", `facts.${i}.v`, f.v)}</div>`).join("")}</dl>
${tx(c, "div", "long", item.long, "body", "Describe it")}
${item.list?.length ? `<h2 class="h3 gap">${esc(words.list)}</h2><ol class="tline">${item.list.map((x, i) => `<li>${tx(c, "b", `list.${i}.t`, x.t, "tm")}<div>${tx(c, "p", `list.${i}.x`, x.x, "")}</div></li>`).join("")}</ol>` : ""}
${item.yes?.length || item.no?.length ? `<div class="yn">${item.yes?.length ? `<div><h2 class="h3">${say(c.site, "Included")}</h2><ul>${item.yes.map((x, i) => !plain(x) ? "" : `<li>${icon("check", 20)}${tx(c, "span", `yes.${i}`, x)}</li>`).join("")}</ul></div>` : ""}${item.no?.length ? `<div class="n"><h2 class="h3">${say(c.site, "Not included")}</h2><ul>${item.no.map((x, i) => !plain(x) ? "" : `<li>${icon("x", 20)}${tx(c, "span", `no.${i}`, x)}</li>`).join("")}</ul></div>` : ""}</div>` : ""}</div>
<aside class="box"><p class="bp">${price(c, item.price, item.was)}${item.price && words.per ? ` <small>${esc(words.per)}</small>` : ""}</p>${item.out ? `<p class="stt">${say(site, "Sold out at the moment")}</p>` : buy ? `<button type="button" class="b b1" data-add="${esc(item.id)}" data-name="${esc(plain(item.name))}" data-price="${item.price}">${icon("shopping-bag", 20)}<span>${say(c.site, "Add to basket")}</span></button><a class="b b2" ${go(c, `wa:${say(site, "Namaste {name}, I have a question about {item}.", { name: plain(site.biz.name), item: plain(item.name) })}`)}>${icon("whatsapp", 20)}<span>${say(c.site, "Ask a question")}</span></a>` : askForm(c, { id: item.id, name: item.name }, true, say(site, "Namaste {name}, I am interested in this.", { name: plain(site.biz.name) }))}</aside></div>`)}</section>
${near.length ? `<section class="s bg-tint">${w(`<div class="hd"><h2 class="h2">${say(c.site, "You may also like")}</h2></div><div class="g g3 il">${near.map((x) => card(c0, x)).join("")}</div>`)}</section>` : ""}`;
}

export function postPage(c0: Ctx, id: string) {
  const post = c0.site.posts.find((x) => x.id === id);
  if (!post) return "";
  const c = { ...c0, at: `@post:${id}` };
  const back = c.site.pages.find((p) => p.sections.some((s) => s.type === "news" && !s.d.limit))?.slug ?? "home";
  return `<article class="s po bg-plain">${w(`<a class="back" ${go(c, `page:${back}`)}>${icon("arrow-left", 18)} ${say(c.site, "All articles")}</a>${tx(c, "h1", "title", post.title, "h1 s2")}<p class="meta"><span>${esc(date(post.date, c.site))}</span></p>${pic(c, "img", post.img, 1500, "", true)}${tx(c, "div", "body", post.body, "body")}<div class="bs"><a class="b b1" ${go(c, "wa")}>${icon("whatsapp", 20)}<span>${say(c.site, "Ask us on WhatsApp")}</span></a></div>`)}</article>`;
}

export const openLine = (h: [string, string]) => `${clock(h[0])} to ${clock(h[1])}`;
export { phoneDigits };
