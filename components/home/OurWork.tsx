/** OurWork — proof, near the top of the home page. The projects come from lib/clientWork.ts. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import Films from "@/components/work/Films";
import WorkCard from "@/components/work/WorkCard";
import { WORK, type WorkKey } from "@/lib/clientWork";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const SHOWN: WorkKey[] = ["rudradharma", "pottery", "ritm", "agFitness", "panchbhootYatra", "cameraMarket"];

export default function OurWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="w-full bg-[#0A0F24] py-[56px] text-white md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <h2 id="work-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight md:text-[50px]" style={HEAD}>
          {t("See the work first")}
        </h2>
        <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-white/85 md:text-[19px]" style={BODY}>
          {t("Films, websites and brands we made for real businesses. Press play or open one.")}
        </p>

        <div className="mt-8 md:mt-10">
          <Films dark />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 md:mt-10 md:grid-cols-3 md:gap-x-8 md:gap-y-10">
          {SHOWN.map((key) => (
            <WorkCard key={key} item={t(WORK)[key]} dark />
          ))}
        </div>

        <Link href="/case-studies" className="mt-9 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#0A0F24] transition-colors duration-200 hover:bg-white/90 sm:w-auto" style={HEAD}>
          {t("See all case studies")}
        </Link>
      </div>
    </section>
  );
}
