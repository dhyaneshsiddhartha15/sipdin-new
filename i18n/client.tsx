
import { createContext, use } from "react";
import { type Dictionary, type Lang } from "./core";
import { makeSpeaker } from "./speak";

/** Used in client components. Server components get ./server through the same name, "#i18n" (see "imports" in package.json). */

type Voice = { lang: Lang; words: Dictionary | null };

const ENGLISH: Voice = { lang: "en", words: null };
export const VoiceContext = createContext<Voice>(ENGLISH);

/** In the browser a page has one language until it is loaded again, so buttons and timers can ask for it too. */
let browser: Voice = ENGLISH;
export const speakInBrowser = (voice: Voice) => {
  // The builder brings more words than the rest of the website. Whichever file loads first, the longer list stays.
  if ((voice.words?.exact.size ?? 0) >= (browser.words?.exact.size ?? 0)) browser = voice;
};

function now(): Voice {
  if (typeof window !== "undefined") return browser;
  // React allows use() anywhere during rendering. Outside of it there is no page yet, so English is right.
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return use(VoiceContext);
  } catch {
    return ENGLISH;
  }
}

/** For server components that are also used by the client. The browser never calls it. */
export function speakArabic() {}

export const { t, rich, lang, to } = makeSpeaker(now);
