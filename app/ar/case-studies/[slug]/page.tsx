import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/case-studies/[slug]/page";

export { generateStaticParams } from "@/app/(en)/case-studies/[slug]/page";
export const dynamicParams = false;
export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
