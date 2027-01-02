import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/website-cost-in-india/page";

export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
