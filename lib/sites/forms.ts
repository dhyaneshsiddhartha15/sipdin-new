/** What can be changed in each kind of section, and what a new section starts with. */

import { inThisLanguage } from "./arabic";
import { photo as p, type PhotoName } from "./photos";
import type { Data, Section, Site } from "./types";
import { uid } from "./util";

export type Field =
  | { k: string; label: string; t: "text" | "area" | "photo" | "link" | "icon" | "toggle" | "datetime" | "lines" | "days" | "youtube" | "code"; hint?: string; only?: string[] }
  | { k: string; label: string; t: "num"; hint?: string; only?: string[]; min?: number }
  | { k: string; label: string; t: "select"; options: [string, string][]; hint?: string; only?: string[] }
  | { k: string; label: string; t: "cat"; hint?: string; only?: string[] }
  | { k: string; label: string; t: "prices"; terms: string; hint?: string; only?: string[] }
  | { k: string; label: string; t: "list"; one: string; name: string; fields: Field[]; blank: Data; max?: number; hint?: string; only?: string[] };

const title: Field = { k: "title", label: "Title", t: "text" };
const text: Field = { k: "text", label: "Text", t: "area" };
const note: Field = { k: "note", label: "Small note", t: "text" };
const link = (k: string, label: string): Field => ({ k, label, t: "link" });
const list = (one: string, name: string, fields: Field[], blank: Data, k = "items", label = "", max = 24): Field => ({ k, label: label || `${one}s`, t: "list", one, name, fields, blank, max });
const f = {
  t: (label = "Title"): Field => ({ k: "t", label, t: "text" }),
  x: (label = "Text"): Field => ({ k: "x", label, t: "area" }),
  img: { k: "img", label: "Photo", t: "photo" } as Field,
  icon: { k: "icon", label: "Icon", t: "icon" } as Field,
  to: { k: "to", label: "When tapped", t: "link" } as Field,
};
const facts: Field = list("Fact", "v", [{ k: "v", label: "Big", t: "text" }, { k: "l", label: "Small", t: "text" }], { v: "10", l: "what it counts" }, "facts", "Facts", 4);

export const FORMS: Record<string, Field[]> = {
  hero: [
    { k: "img", label: "Photo", t: "photo" },
    { k: "big", label: "Giant word", t: "text", only: ["type"], hint: "Up to 9 letters looks best" },
    title, text, link("b1", "Main button"), link("b2", "Second button"),
    { k: "find", label: "Show the search bar", t: "toggle", only: ["photo", "split", "arch"] },
    { k: "badge", label: "Round badge", t: "text", only: ["poster"] },
    { k: "run", label: "Moving line below", t: "text", only: ["poster"] },
    { k: "cardTitle", label: "Card on the photo: title", t: "text", only: ["split"] },
    { k: "cardText", label: "Card on the photo: text", t: "text", only: ["split"] },
    { k: "cardIcon", label: "Card on the photo: icon", t: "icon", only: ["split"] },
    { ...facts, only: ["photo", "split", "arch", "round", "type", "seam"] } as Field,
    { k: "kicker", label: "Small line above the title", t: "text" },
    note,
  ],
  strip: [list("Fact", "t", [f.icon, f.t(), f.x("Detail")], { icon: "check", t: "Something good", x: "" }, "items", "Facts", 6)],
  countdown: [title, text, { k: "date", label: "Count down to", t: "datetime" }, link("b1", "Button")],
  items: [title, text, link("link", "Link beside the title"), { k: "cat", label: "Show only", t: "cat" }, { k: "limit", label: "How many (0 shows all)", t: "num", min: 0 }, { k: "tagged", label: "Only the ones with a label", t: "toggle" }, { k: "filters", label: "Search, filters and sorting", t: "toggle" }],
  menu: [title, text, note],
  plans: [
    title, text,
    { k: "terms", label: "How long people can choose", t: "lines", hint: "One on each line, such as 1 month" },
    list("Plan", "t", [f.t("Name"), f.x("Who it is for"), { k: "prices", label: "Prices", t: "prices", terms: "terms" }, { k: "gets", label: "What they get", t: "lines", hint: "One on each line" }, { k: "hot", label: "Make this one stand out", t: "toggle" }], { t: "New plan", x: "", prices: [1000], gets: ["What they get"] }, "items", "Plans", 4),
    note,
  ],
  calc: [
    title, text, { k: "unit", label: "What is counted", t: "text", hint: "Travellers, guests, people" }, { k: "start", label: "Starts at", t: "num", min: 1 }, { k: "base", label: "Fixed price for each one", t: "num", min: 0 },
    list("Question", "t", [f.t("Question"), { k: "kind", label: "People can choose", t: "select", options: [["one", "One answer"], ["many", "Several answers"]] }, list("Answer", "t", [f.t("Answer"), { k: "p", label: "Price", t: "num", min: 0 }, { k: "each", label: "Multiply by the number of people", t: "toggle" }], { t: "New answer", p: 500, each: true }, "items", "Answers", 8)], { t: "New question", kind: "one", items: [{ t: "Answer", p: 0, each: true }] }, "opts", "Questions", 6),
    note,
  ],
  timetable: [title, text, list("Class", "n", [{ k: "n", label: "Name", t: "text" }, { k: "t", label: "Time", t: "text", hint: "6:30 am" }, { k: "w", label: "Teacher or detail", t: "text" }, { k: "l", label: "How long", t: "text" }, { k: "d", label: "Days", t: "days" }], { d: "0,1,2,3,4", t: "6:00 am", n: "New class", w: "", l: "60 min" }, "items", "Classes", 40)],
  donate: [{ k: "img", label: "Photo", t: "photo" }, title, text, list("Amount", "v", [{ k: "v", label: "Amount in rupees", t: "num", min: 1 }, f.t("What it pays for")], { v: 500, t: "What it pays for" }, "items", "Amounts", 6), note],
  form: [title, text],
  story: [{ k: "img", label: "Photo", t: "photo" }, { k: "img2", label: "Small photo on top", t: "photo", only: ["left", "right"] }, title, text, link("b1", "Button"), facts, { k: "sign", label: "Name below", t: "text" }],
  cards: [title, text, list("Card", "t", [{ ...f.icon, only: ["icons", "rows"] } as Field, { ...f.img, only: ["photos"] } as Field, f.t(), f.x(), f.to], { icon: "check", img: p("lantern"), t: "New card", x: "Explain it in one sentence." }, "items", "Cards", 12)],
  tiles: [title, text, link("link", "Link beside the title"), list("Tile", "t", [f.img, f.t(), f.x("Detail"), f.to], { img: p("gangaBend"), t: "New tile", x: "", to: "book" }, "items", "Tiles", 12)],
  steps: [title, text, list("Step", "t", [{ ...f.img, only: ["photos"] } as Field, { k: "k", label: "Day or time", t: "text", only: ["line"] }, f.t(), f.x("What happens")], { k: "Day 1", img: p("roadCars"), t: "New step", x: "What happens." }, "items", "Steps", 16)],
  numbers: [title, text, list("Number", "l", [{ k: "v", label: "Number", t: "text" }, { k: "l", label: "What it counts", t: "text" }], { v: "10", l: "what it counts" }, "items", "Numbers", 6)],
  text: [title, { k: "text", label: "Text", t: "area" }],
  people: [title, text, list("Person", "t", [f.img, f.t("Name"), { k: "k", label: "Role", t: "text" }, f.x("One line about them")], { img: { src: "" }, t: "Name", k: "Role", x: "" }, "items", "People", 12)],
  quotes: [title, text, list("Review", "n", [{ k: "t", label: "Their words", t: "area", hint: "Copy a real review, for example from Google" }, { k: "n", label: "Name and city", t: "text" }], { t: "", n: "" }, "items", "Reviews", 9)],
  logos: [title, list("Name", "t", [{ ...f.img, label: "Logo" } as Field, f.t("Or a name")], { img: { src: "" }, t: "Partner name" }, "items", "Partners", 12)],
  faq: [title, text, link("b1", "Button"), list("Question", "q", [{ k: "q", label: "Question", t: "text" }, { k: "a", label: "Answer", t: "area" }], { q: "New question", a: "The answer." }, "items", "Questions", 20)],
  gallery: [title, text, list("Photo", "k", [f.img, { k: "k", label: "Group (makes filter buttons)", t: "text" }], { img: { src: "" }, k: "" }, "items", "Photos", 60)],
  video: [title, text, { k: "url", label: "YouTube link", t: "youtube" }, { k: "img", label: "Picture before it plays", t: "photo" }],
  news: [title, text, link("link", "Link beside the title"), { k: "limit", label: "How many (0 shows all)", t: "num", min: 0 }],
  contact: [title, text],
  cta: [{ k: "img", label: "Photo", t: "photo", only: ["photo"] }, title, text, link("b1", "Main button"), link("b2", "Second button")],
  basket: [title, text],
  code: [title, text, { k: "html", label: "Your code", t: "code", hint: "For example a booking tool, a form or a chat" }],
};

/** Photos that fit the business, for new sections. */
const SHOTS: Record<string, PhotoName[]> = {
  travel: ["kedarWide", "aartiGold", "roadCars", "campMeadow"],
  stay: ["cottage", "roomWood", "whiteHouse", "lantern"],
  cafe: ["cafeWood", "cafeMural", "pancakes", "burger"],
  yoga: ["yogaRiver", "yogaHall", "yogaPrayer", "gangaBend"],
  gym: ["gymFloor", "gymRack", "gymCurl", "gymWoman"],
  ngo: ["dogGirl", "dogPup", "dogFeed", "dogHand"],
  shop: ["potWheel", "potCups", "potHands", "potVases"],
  clinic: ["clinicRoom", "docTablet", "docTalk", "dentalRoom"],
};

/** A new section, filled so that it already looks finished. */
export function newSection(site: Site, type: string, look?: string): Section {
  const s = (SHOTS[site.design] ?? SHOTS.travel).map((n) => p(n));
  const book = { label: site.words.book, to: "book" };
  const start: Record<string, Data> = {
    hero: { title: "Your headline", text: "One or two sentences about what you do.", b1: book, b2: { label: "Call us", to: "tel" }, img: s[0], imgs: [s[1], s[2]], big: site.biz.name.split(" ")[0].slice(0, 9), badge: "New", run: "one ✦ two ✦ three ✦ four ✦ ", cardIcon: "clock", cardTitle: "Good to know", cardText: "One short fact" },
    strip: { items: [{ icon: "clock", t: "Open every day", x: "Write your hours" }, { icon: "shield-check", t: "Registered", x: "Your number" }, { icon: "map-pin", t: "Easy to find", x: "Near a landmark" }, { icon: "phone", t: "We pick up", x: "A person, not a machine" }] },
    countdown: { title: "What are we waiting for?", text: "Write one line about it.", date: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 11) + "09:00", b1: book },
    items: { title: site.words.many, filters: true, limit: 0 },
    menu: { title: "Menu", text: "", note: "" },
    plans: { title: "Prices", text: "", terms: ["1 month", "3 months"], items: [{ t: "Basic", x: "Who it is for", prices: [1000, 2700], gets: ["First thing", "Second thing"] }, { t: "Full", x: "Who it is for", prices: [2000, 5400], hot: true, gets: ["Everything in Basic", "Third thing"] }] },
    calc: { title: "What will it cost?", text: "Choose, and see an estimate.", unit: "People", start: 2, base: 0, opts: [{ t: "Which one", kind: "one", items: [{ t: "Simple", p: 1000, each: true }, { t: "Better", p: 1800, each: true }] }, { t: "Add", kind: "many", items: [{ t: "Pickup", p: 500, each: false }] }], note: "An estimate. We confirm the price in writing." },
    timetable: { title: "Timetable", items: [{ d: "0,1,2,3,4,5", t: "7:00 am", n: "Morning", w: "Name", l: "60 min" }, { d: "0,2,4", t: "6:00 pm", n: "Evening", w: "Name", l: "60 min" }] },
    donate: { title: "Give today", text: "Say what the money does.", img: s[2], items: [{ v: 300, t: "What it pays for" }, { v: 1000, t: "What it pays for" }, { v: 2500, t: "What it pays for" }] },
    form: { title: "Write to us", text: "We answer on WhatsApp during opening hours." },
    story: { title: "Our story", text: "Write a few honest sentences. Who started this, when, and why.", img: s[1], b1: { label: "Talk to us", to: "wa" } },
    cards: { title: "Why people come to us", items: [{ icon: "heart", img: s[0], t: "First reason", x: "Explain it in one sentence." }, { icon: "clock", img: s[1], t: "Second reason", x: "Explain it in one sentence." }, { icon: "users", img: s[2], t: "Third reason", x: "Explain it in one sentence." }] },
    tiles: { title: "Have a look", items: s.map((img, i) => ({ img, t: ["First", "Second", "Third", "Fourth"][i], x: "One detail", to: "book" })) },
    steps: { title: "How it works", items: [{ k: "Day 1", img: s[0], t: "First", x: "What happens." }, { k: "Day 2", img: s[1], t: "Then", x: "What happens." }, { k: "Day 3", img: s[2], t: "At the end", x: "What happens." }] },
    numbers: { title: "", items: [{ v: "10", l: "years" }, { v: "3", l: "people" }, { v: "7", l: "days a week" }] },
    text: { title: "A title", text: "Write here." },
    people: { title: "Who you will meet", items: [{ img: { src: "" }, t: "Name", k: "Role", x: "" }, { img: { src: "" }, t: "Name", k: "Role", x: "" }, { img: { src: "" }, t: "Name", k: "Role", x: "" }] },
    quotes: { title: "What people say", items: [{ t: "Your customer's own words go here.", n: "Customer name, city" }, { t: "Your customer's own words go here.", n: "Customer name, city" }] },
    logos: { title: "We work with", items: [{ t: "Partner name" }, { t: "Partner name" }, { t: "Partner name" }] },
    faq: { title: "Questions", items: [{ q: "What do people ask first?", a: "Answer it here." }, { q: "And then?", a: "Answer it here." }] },
    gallery: { title: "Photos", items: s.map((img) => ({ img })) },
    video: { title: "Watch", url: "", img: s[0] },
    news: { title: "News", limit: 3 },
    contact: { title: "Find us", text: "" },
    cta: { title: "Shall we talk?", text: "One message is enough.", img: s[3], b1: book, b2: { label: "Call us", to: "tel" } },
    basket: { title: "Your basket" },
    code: { title: "", html: "" },
  };
  return { id: uid(), type, ...(look && { v: look }), bg: type === "cta" ? "dark" : "plain", d: inThisLanguage(JSON.parse(JSON.stringify(start[type] ?? { title: "Title" }))) as Data };
}

/** Ready pages people can add. */
export const PAGE_KINDS: [string, string, string[]][] = [
  ["About us", "about", ["story", "numbers", "people", "cta"]],
  ["Services", "services", ["text", "items", "faq"]],
  ["Prices", "prices", ["plans", "faq", "cta"]],
  ["Gallery", "gallery", ["gallery", "video"]],
  ["Contact", "contact", ["contact", "form"]],
  ["News", "news", ["news"]],
  ["Questions", "questions", ["faq"]],
  ["Empty page", "page", ["text"]],
];

/** Colour sets. Order: letters, background, soft background, dark parts, main colour, second colour. */
export const PALETTES: [string, [string, string, string, string, string, string]][] = [
  ["Marigold", ["#1B2430", "#FFFFFF", "#EDF1F5", "#12273A", "#F28C1E", "#FFC24B"]],
  ["Brick", ["#20302F", "#F7F8F6", "#E2EAE6", "#1E3134", "#B9402C", "#E7B84A"]],
  ["Chilli", ["#3A0F1C", "#FFF0F1", "#FFD9DE", "#45101F", "#E4243D", "#FFC533"]],
  ["Forest", ["#17302F", "#FFFFFF", "#E5EFEC", "#143B39", "#1F7A5C", "#E3A008"]],
  ["Ganga", ["#0F2433", "#FFFFFF", "#E9F3F6", "#0E3044", "#00758A", "#FF8A65"]],
  ["Indigo", ["#1A1C3A", "#FFFFFF", "#EEEFFB", "#1C1F4A", "#3A3FD4", "#FFB454"]],
  ["Sunflower", ["#16202E", "#FFFFFF", "#FFF4CC", "#16202E", "#FFC61A", "#FF6B4A"]],
  ["Night fire", ["#F4F4F2", "#0C0D0F", "#17191D", "#000000", "#FF4A1C", "#F4F4F2"]],
  ["Night lime", ["#F2F5EE", "#101410", "#1B211B", "#060806", "#B8F04A", "#F2F5EE"]],
  ["Rose clay", ["#2B2029", "#FFFFFF", "#F6E7E6", "#2F2A4A", "#2D4BA0", "#E9A6A6"]],
  ["Plum", ["#2A1530", "#FFFFFF", "#F5EAF6", "#34163D", "#8E2C8A", "#F2A541"]],
  ["Ink", ["#14161A", "#FFFFFF", "#F1F2F4", "#14161A", "#14161A", "#E4572E"]],
];

/** Fields for one trip, room, dish, class or product. */
export const ITEM_FORM: Field[] = [
  { k: "img", label: "Photo", t: "photo" },
  { k: "name", label: "Name", t: "text" },
  { k: "price", label: "Price in rupees", t: "num", min: 0, hint: "Leave it empty to show Ask us" },
  { k: "was", label: "Old price, crossed out", t: "num", min: 0 },
  { k: "tag", label: "Label on the photo", t: "text", hint: "New, Best view, Most asked" },
  { k: "short", label: "Short text on the card", t: "area" },
  { k: "long", label: "Long text on its own page", t: "area" },
  { k: "out", label: "Sold out", t: "toggle" },
  list("Fact", "k", [{ k: "k", label: "Name", t: "text" }, { k: "v", label: "Value", t: "text" }], { k: "Size", v: "Medium" }, "facts", "Facts (the first two show on the card)", 8),
  list("Line", "x", [{ k: "t", label: "Day or step", t: "text" }, { k: "x", label: "What happens", t: "area" }], { t: "Day 1", x: "What happens" }, "list", "Day by day, or step by step", 20),
  { k: "yes", label: "Included", t: "lines", hint: "One on each line" },
  { k: "no", label: "Not included", t: "lines", hint: "One on each line" },
  { k: "more", label: "More photos", t: "list", one: "Photo", name: "alt", fields: [{ k: "", label: "Photo", t: "photo" }], blank: { src: "" }, max: 6 },
];

export const POST_FORM: Field[] = [
  { k: "img", label: "Photo", t: "photo" },
  { k: "title", label: "Title", t: "text" },
  { k: "date", label: "Date", t: "text", hint: "2026-12-31" },
  { k: "short", label: "Short text on the card", t: "area" },
  { k: "body", label: "The article", t: "area", hint: "Leave an empty line between paragraphs" },
];
