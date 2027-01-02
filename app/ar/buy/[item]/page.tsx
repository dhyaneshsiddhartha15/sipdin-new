import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/buy/[item]/page";

export { generateStaticParams } from "@/app/(en)/buy/[item]/page";
export const dynamicParams = false;
export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
