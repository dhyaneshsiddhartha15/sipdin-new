import { arabicMetadata } from "@/i18n/arabic";
import { arabicBuilderPage } from "@/i18n/arabicBuilder";
import * as page from "@/app/(en)/clinic-website-design/page";

export const generateMetadata = arabicMetadata(page);
export default arabicBuilderPage(page.default);
