import type { Site } from "./types";

export const esc = (text: unknown) => String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Text a customer typed: only bold, italic, line breaks and links survive. */
export function rich(text: unknown) {
  return String(text ?? "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/?(?!(?:b|strong|i|em|br|a)\b)[^>]*>/gi, "")
    .replace(/<(b|strong|i|em)\s[^>]*>/gi, "<$1>")
    .replace(/<a\b[^>]*?href\s*=\s*"([^"]*)"[^>]*>/gi, (_, href: string) => (/^(https?:|mailto:|tel:)/i.test(href) ? `<a href="${href.replace(/"/g, "&quot;")}" target="_blank" rel="noopener">` : "<a>"))
    .replace(/<a\b(?![^>]*href=)[^>]*>/gi, "<a>")
    .replace(/\n/g, "<br>");
}

/** Only the letters, for titles, messages and search. */
export const plain = (text: unknown) => String(text ?? "").replace(/<br\s*\/?>/gi, " ").replace(/<\/?[a-z][^>]*>/gi, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const slugify = (text: string) => plain(text).toLowerCase().normalize("NFKD").replace(/[^a-z0-9\u0900-\u097f\u0620-\u065f\u0670-\u06d3]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "page";

export const uid = () => Math.random().toString(36).slice(2, 9);

/** 91 98765 43210 → 919876543210. A ten digit number is Indian. */
export function phoneDigits(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

const channel = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const rgb = (hex: string) => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? [...h].map((x) => x + x).join("") : h.padEnd(6, "0");
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) || 0);
};
const toHex = (parts: number[]) => `#${parts.map((p) => Math.max(0, Math.min(255, Math.round(p))).toString(16).padStart(2, "0")).join("")}`;
const light = (hex: string) => {
  const [r, g, b] = rgb(hex).map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [light(a), light(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
export const mix = (a: string, b: string, t: number) => {
  const [x, y] = [rgb(a), rgb(b)];
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
};

/** Black or white, whichever reads better on this colour. */
export const onColour = (bg: string, ink = "#111418") => (contrast(bg, "#ffffff") >= 4.5 || contrast(bg, "#ffffff") >= contrast(bg, ink) ? "#ffffff" : ink);

/** The same colour, made darker or lighter until people can read it on this ground. */
export function readable(colour: string, ground: string) {
  const goal = light(ground) > 0.4 ? "#000000" : "#ffffff";
  for (let t = 0; t <= 1; t += 0.06) {
    const c = mix(colour, goal, t);
    if (contrast(c, ground) >= 4.6) return c;
  }
  return goal;
}

/** Reads and writes a value by its path, such as "items.2.title". */
export function getAt(root: unknown, path: string): unknown {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return path.split(".").reduce<any>((at, key) => (at == null ? undefined : at[key]), root);
}
export function setAt<T>(root: T, path: string, value: unknown): T {
  const [key, ...rest] = path.split(".");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const copy: any = Array.isArray(root) ? [...root] : { ...(root as object) };
  copy[key] = rest.length ? setAt(copy[key] ?? {}, rest.join("."), value) : value;
  return copy;
}

export const itemSlug = (site: Site, id: string) => {
  const item = site.items.find((x) => x.id === id);
  if (!item) return "";
  const base = `${slugify(site.words.one)}-${slugify(item.name)}`;
  const same = site.items.filter((x) => `${slugify(site.words.one)}-${slugify(x.name)}` === base);
  return same.length > 1 ? `${base}-${same.indexOf(item) + 1}` : base;
};
export const postSlug = (site: Site, id: string) => {
  const post = site.posts.find((x) => x.id === id);
  if (!post) return "";
  const same = site.posts.filter((x) => slugify(x.title) === slugify(post.title));
  return `news-${slugify(post.title)}${same.length > 1 ? `-${same.indexOf(post) + 1}` : ""}`;
};
