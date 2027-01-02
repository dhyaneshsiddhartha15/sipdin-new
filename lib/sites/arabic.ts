/** The sample texts of the designs, in the language of the page that shows them. */

import { lang, t } from "#i18n";
import type { Field } from "./forms";

/** These hold settings, not words. `v` is the look of a section, but the value of a fact. */
const SETTINGS = new Set(["id", "slug", "icon", "cardIcon", "type", "design", "theme", "src", "pos", "bg", "gap", "ask", "kind", "date", "d", "v", "phone", "wa", "email", "insta", "fb", "yt", "upi"]);

function walk(x: unknown, key: string, holder?: object): unknown {
  if (typeof x === "string") {
    if (key === "to") return x.replace(/^(wa|book):([\s\S]+)$/, (_, kind: string, text: string) => `${kind}:${t(text)}`);
    return SETTINGS.has(key) && !(key === "v" && holder && !("type" in holder)) ? x : t(x);
  }
  if (Array.isArray(x)) return x.map((y) => walk(y, key));
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, k === "theme" ? y : walk(y, k, x)]));
  return x;
}

export const inThisLanguage = <T,>(thing: T): T => (lang() === "ar" ? (walk(thing, "") as T) : thing);

/** The labels of form fields. The names of the data behind them ("title", "one", "photo") are code and stay. */
export const fieldWords = (fields: Field[] = []): Field[] =>
  lang() === "en" ? fields : fields.map((f) => ({
    ...f,
    label: t(f.label),
    ...("hint" in f && f.hint && { hint: t(f.hint) }),
    ...(f.t === "select" && { options: f.options.map(([value, name]) => [value, t(name)]) }),
    ...(f.t === "list" && { one: t(f.one), fields: fieldWords(f.fields), blank: inThisLanguage(f.blank) }),
  }) as Field);

type Kind = { name: string; group: string; looks?: Record<string, string> };
/** The names of a kind of section and of its looks. */
export const kindWords = <T extends Kind>(kind: T): T =>
  lang() === "en" || !kind ? kind : { ...kind, name: t(kind.name), group: t(kind.group), ...(kind.looks && { looks: Object.fromEntries(Object.entries(kind.looks).map(([v, name]) => [v, t(name)])) }) };
