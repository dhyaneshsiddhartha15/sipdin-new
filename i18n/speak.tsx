import { Fragment, type ReactNode } from "react";
import { deep, fill, find, holdPhones, pathIn, type Dictionary, type Lang } from "./core";

type Values = Record<string, string | number | undefined | null | false>;

export type Translate = {
  (text: string, values?: Values): string;
  <T>(thing: T): T;
};

/** A phone number put into an Arabic sentence has to stay in one piece. */
const held = (values?: Values): Values | undefined => values && Object.fromEntries(Object.entries(values).map(([name, x]) => [name, typeof x === "string" ? holdPhones(x) : x]));

/** The same four helpers for the server and for the browser. They only differ in how they know the language. */
export function makeSpeaker(now: () => { lang: Lang; words: Dictionary | null }) {
  /** t("Read the {name} story", { name }) for a text, t(STEPS) for a list of texts. */
  const t = ((thing: unknown, values?: Values) => {
    const { words } = now();
    return typeof thing === "string" ? fill(find(words, thing) ?? thing, words ? held(values) : values) : deep(words, thing);
  }) as Translate;

  /** A sentence with links or bold words in it: rich("Read our {0} first.", [<Link …>terms</Link>]). */
  const rich = (text: string, parts: ReactNode[], values?: Values): ReactNode =>
    fill(find(now().words, text) ?? text, now().words ? held(values) : values)
      .split(/\{(\d+)\}/)
      .map((piece, i) => (i % 2 ? <Fragment key={i}>{parts[Number(piece)]}</Fragment> : piece));

  /** The language of this page. */
  const lang = () => now().lang;
  /** The address of a page in the language of this page. */
  const to = (path: string) => pathIn(now().lang, path);

  return { t, rich, lang, to };
}
