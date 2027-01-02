"use client";

import type { ReactNode } from "react";
import { speakInBrowser, VoiceContext } from "./client";
import { makeDictionary } from "./core";
import { CLIENT } from "./ar/client";

const VOICE = { lang: "ar" as const, words: makeDictionary(...CLIENT) };
speakInBrowser(VOICE);

/** Gives client components their Arabic texts. Around every page in app/ar. */
export default function ArabicProvider({ children }: { children: ReactNode }) {
  return <VoiceContext value={VOICE}>{children}</VoiceContext>;
}
