import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/services/[slug]/page";

export { generateStaticParams } from "@/app/(en)/services/[slug]/page";
export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
