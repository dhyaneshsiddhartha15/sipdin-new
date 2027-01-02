import BuilderArabicProvider from "@/i18n/BuilderArabicProvider";
import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/ready-websites/[design]/page";

export { generateStaticParams } from "@/app/(en)/ready-websites/[design]/page";
export const dynamicParams = false;
export const generateMetadata = arabicMetadata(page);

const Page = arabicPage(page.default);

export default async function ArabicBuilderPage(props: Parameters<typeof Page>[0]) {
  return <BuilderArabicProvider>{await Page(props)}</BuilderArabicProvider>;
}
