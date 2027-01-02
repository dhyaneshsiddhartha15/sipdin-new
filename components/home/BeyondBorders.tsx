/**
 * BeyondBorders — work for clients outside India, for a visitor who is far away.
 * It sits before the Rishikesh section, where the page starts to talk to local owners.
 * The clients come from lib/beyondBorders.ts.
 */

import { t } from "#i18n";
import { BordersClients, BordersRoute } from "@/components/home/BordersStage";
import { BLUE, BODY, BUTTON, HEAD } from "@/components/shared/styles";
import { BORDER_CLIENTS } from "@/lib/beyondBorders";
import { buildEnquiry } from "@/lib/enquiry";

const chat = () => buildEnquiry(t("Hello Sidpin Digital, I would like to talk about a project.\nMy country: \nWhat I need: "), {}).chat;

export default function BeyondBorders() {
  return (
    <section aria-labelledby="borders-title" className="w-full overflow-x-clip bg-[#F6F1EA] py-[56px] text-[#17130C] md:py-[104px] dark:bg-[#14110B] dark:text-[#F6F1EA]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <div className="lg:grid lg:grid-cols-[1.9fr_1fr] lg:items-end lg:gap-10">
          <h2 id="borders-title" className="text-balance text-[38px] font-semibold leading-[1.06] tracking-tight md:text-[62px]" style={HEAD}>
            {t("Trusted beyond borders")}
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed md:text-[19px] lg:mt-0" style={BODY}>
            {t("Our office is near Rishikesh. These three platforms were built for clients in Qatar. Open them and see for yourself.")}
          </p>
        </div>

        <BordersRoute />
        <BordersClients clients={t(BORDER_CLIENTS)} />

        <div className="mt-10 md:mt-12 md:flex md:items-center md:justify-between md:gap-8">
          <p className="max-w-[560px] text-balance text-[24px] font-semibold leading-[1.2] tracking-tight md:text-[27px]" style={HEAD}>
            {t("Calls and WhatsApp. A price in writing. A private link to watch it being built.")}
          </p>
          <a href={chat()} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BLUE} mt-6 w-full shrink-0 md:mt-0 md:w-auto`} style={HEAD}>
            {t("Tell us about your project")}
          </a>
        </div>
      </div>
    </section>
  );
}
