"use client";

import { useEffect, type ReactNode } from "react";
import { speakInBrowser, VoiceContext } from "./client";
import { makeDictionary } from "./core";
import { CLIENT } from "./ar/client";

const VOICE = { lang: "ar" as const, words: makeDictionary(...CLIENT) };
speakInBrowser(VOICE);

/** A browser writes "Please fill out this field" in its own language, which is often English. These are ours. */
function hint({ validity, type }: HTMLInputElement) {
  if (validity.valueMissing) return type === "checkbox" || type === "radio" ? "اختر هذا الخيار للمتابعة." : "املأ هذا الحقل.";
  if (type === "email" && validity.typeMismatch) return "اكتب بريدًا إلكترونيًا صحيحًا، مثل name@example.com.";
  if (type === "url" && validity.typeMismatch) return "اكتب رابطًا صحيحًا، يبدأ بـ https://.";
  if (type === "tel" && !validity.valid) return "اكتب رقم هاتف صحيحًا.";
  return "تحقق من هذا الحقل.";
}

function useArabicHints() {
  useEffect(() => {
    const ours = new WeakSet<EventTarget>();
    const clear = ({ target }: Event) => {
      if (target && ours.delete(target)) (target as HTMLInputElement).setCustomValidity("");
    };
    const say = (event: Event) => {
      const field = event.target as HTMLInputElement;
      clear(event);
      if (!field.validity || field.validity.customError) return;
      field.setCustomValidity(hint(field));
      ours.add(field);
    };
    document.addEventListener("invalid", say, true);
    document.addEventListener("input", clear, true);
    return () => {
      document.removeEventListener("invalid", say, true);
      document.removeEventListener("input", clear, true);
    };
  }, []);
}

/** Gives client components their Arabic texts. Around every page in app/ar. */
export default function ArabicProvider({ children }: { children: ReactNode }) {
  useArabicHints();
  return <VoiceContext value={VOICE}>{children}</VoiceContext>;
}
