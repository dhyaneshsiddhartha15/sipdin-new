import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import * as page from "@/app/(en)/digital-marketing-haridwar/page";

export const revalidate = 86400;
export const generateMetadata = arabicMetadata(page);
export default arabicPage(page.default);
