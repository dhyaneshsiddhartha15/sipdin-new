import type { ReactNode } from "react";
import { speakArabic } from "#i18n";
import BuilderArabicProvider from "./BuilderArabicProvider";

/** Like arabicPage, for the pages that show the website builder or one of its sample websites. */
export function arabicBuilderPage<Props>(Page: (props: Props) => ReactNode | Promise<ReactNode>) {
  return async function ArabicBuilderPage(props: Props) {
    speakArabic();
    return <BuilderArabicProvider>{await Page(props)}</BuilderArabicProvider>;
  };
}
