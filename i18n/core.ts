/**
 * The website in more than one language.
 *
 * English is written in the code, as always. Arabic lives in i18n/ar: the English text, then the Arabic one.
 * A text without a translation stays English, so a new page never breaks. `npm run i18n` lists what is missing.
 */

export type Lang = "en" | "ar";
export type Texts = Record<string, string>;
export type Dictionary = { exact: Map<string, string>; numbered: Map<string, { words: string; numbers: string[] }> };
type Values = Record<string, string | number | undefined | null | false>;

const NUMBER = /\d+(?:[.,]\d+)*/g;
const bare = (text: string) => text.replace(NUMBER, "#");

/** Between Arabic words, the parts of a phone number, a price or a ".in" would change places. These invisible signs hold them together. */
export const holdPhones = (text: string) => text.replace(/\u200E?(\+?\d{2,5}(?: \d{4,5}){1,2})(?!\d)/g, "\u2066$1\u2069").replace(/(?<!\u200e)[₹$](?=\d)/g, "\u200e$&").replace(/(?<![\w\u200e.])\.(?=(?:in|com)\b)/g, "\u200e.");

/** Prices and counts may change in the code. A translation written with an old number still fits the new one. */
export function makeDictionary(...lists: Texts[]): Dictionary {
  const exact = new Map<string, string>();
  const numbered: Dictionary["numbered"] = new Map();
  for (const list of lists) {
    for (const [from, to] of Object.entries(list)) {
      exact.set(from, holdPhones(to));
      const numbers = from.match(NUMBER);
      // "2 hours" can be one word in Arabic. Such a translation only fits its own number.
      const same = (to.match(NUMBER) ?? []).sort().join() === [...(numbers ?? [])].sort().join();
      if (numbers && same && !numbered.has(bare(from))) numbered.set(bare(from), { words: holdPhones(to), numbers });
    }
  }
  return { exact, numbered };
}

export function find(words: Dictionary | null, text: string): string | undefined {
  if (!words) return undefined;
  const hit = words.exact.get(text);
  if (hit !== undefined) return hit;
  const numbers = text.match(NUMBER);
  const near = numbers && words.numbered.get(bare(text));
  if (!near) return undefined;
  const left = near.numbers.map((old, i) => ({ old, now: numbers[i] }));
  return near.words.replace(NUMBER, (number) => {
    const at = left.findIndex((x) => x.old === number);
    return at < 0 ? number : left.splice(at, 1)[0].now;
  });
}

export const fill = (text: string, values?: Values) =>
  values ? text.replace(/\{(\w+)\}/g, (hole, name: string) => (name in values ? String(values[name] || (values[name] === 0 ? 0 : "")) : hole)) : text;

/** Names of fields that are never words for people. */
const CODE = new Set(["id", "key", "slug", "path", "href", "src", "url", "icon", "type", "tone", "className", "design", "photo", "poster", "video"]);
const done = new WeakMap<Dictionary, WeakMap<object, unknown>>();

/** Translates every text inside lists and plain objects. Icons, functions and elements stay as they are. */
export function deep<T>(words: Dictionary | null, thing: T): T {
  if (!words) return thing;
  if (typeof thing === "string") return (find(words, thing) ?? thing) as T;
  if (!thing || typeof thing !== "object" || "$$typeof" in thing) return thing;
  const list = Array.isArray(thing);
  if (!list && Object.getPrototypeOf(thing) !== Object.prototype) return thing;
  let seen = done.get(words);
  if (!seen) done.set(words, (seen = new WeakMap()));
  const ready = seen.get(thing);
  if (ready) return ready as T;
  const copy: unknown = list ? thing.map((x) => deep(words, x)) : Object.fromEntries(Object.entries(thing).map(([name, x]) => [name, CODE.has(name) ? x : deep(words, x)]));
  seen.set(thing, copy);
  seen.set(copy as object, copy);
  return copy as T;
}

/** "/ar/about" and "/about" are the same page. */
export const plainPath = (path: string) => path.replace(/^\/ar(?=\/|$|\?|#)/, "") || "/";
export const pathIn = (lang: Lang, path: string) => {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const plain = plainPath(path);
  return lang === "en" ? plain : plain === "/" ? "/ar" : /^\/[?#]/.test(plain) ? `/ar${plain.slice(1)}` : `/ar${plain}`;
};
