import { cache } from "react";
import { makeDictionary, type Dictionary, type Lang } from "./core";
import { makeSpeaker } from "./speak";
import { TEXTS } from "./ar";

/** Used in server components. Client components get ./client through the same name, "#i18n" (see "imports" in package.json). */

const ARABIC = makeDictionary(...TEXTS);

/** One for every request. Without a request (robots, pictures, the API) it is always English. */
const page = cache((): { lang: Lang; words: Dictionary | null } => ({ lang: "en", words: null }));

/** Called at the top of every Arabic page, before anything is drawn. */
export function speakArabic() {
  Object.assign(page(), { lang: "ar", words: ARABIC });
}

export const { t, rich, lang, to } = makeSpeaker(page);
