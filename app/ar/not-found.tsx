import { arabicMetadata, arabicPage } from "@/i18n/arabic";
import NotFound, * as page from "@/app/(en)/not-found";

export const generateMetadata = arabicMetadata(page);
export default arabicPage(NotFound);
