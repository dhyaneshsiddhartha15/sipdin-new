import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/qatar/tourism-website-development/page";

export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
