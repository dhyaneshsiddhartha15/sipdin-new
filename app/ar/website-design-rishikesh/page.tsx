import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/website-design-rishikesh/page";

export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
