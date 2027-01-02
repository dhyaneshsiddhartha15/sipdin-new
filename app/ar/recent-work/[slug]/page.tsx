import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/recent-work/[slug]/page";

export { generateStaticParams } from "@/app/(en)/recent-work/[slug]/page";
export const dynamicParams = false;
export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
