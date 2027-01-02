"use client";

import type { ReactNode } from "react";
import { speakInBrowser, VoiceContext } from "./client";
import { makeDictionary } from "./core";
import { BUILDER } from "./ar/builder";
import { CLIENT } from "./ar/client";

const VOICE = { lang: "ar" as const, words: makeDictionary(...CLIENT, ...BUILDER) };
speakInBrowser(VOICE);

/** The website builder and the sample websites have many texts of their own, so only those pages load them. */
export default function BuilderArabicProvider({ children }: { children: ReactNode }) {
  return <VoiceContext value={VOICE}>{children}</VoiceContext>;
}
