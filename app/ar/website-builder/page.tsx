import BuilderArabicProvider from "@/i18n/BuilderArabicProvider";
import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/website-builder/page";

export const generateMetadata = arabicMetadata(page);

const Page = arabicPage(page.default);

export default async function ArabicBuilderPage(props: Parameters<typeof Page>[0]) {
  return <BuilderArabicProvider>{await Page(props)}</BuilderArabicProvider>;
}
