/** CrmFlow — three phone screens in a row: what you add in Sidpin CRM, what the website shows, how a donation is checked. */

import Image from "next/image";
import { BODY, HEAD } from "@/components/shared/styles";
import type { CrmStep } from "@/lib/caseStudies";

export default function CrmFlow({ steps, note }: { steps: CrmStep[]; note: string }) {
  return (
    <>
      <ol className="-mx-[20px] mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[20px] pb-3 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
        {steps.map((step, index) => (
          <li key={step.title} className="flex w-[84%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-line bg-surface sm:w-[46%] md:w-auto">
            <div className="px-6 pt-6 md:px-7 md:pt-7">
              <p className="text-[16px] font-semibold text-[#2A3CE8] dark:text-[#8CA6FF]" style={BODY}>
                {index + 1}. {step.where}
              </p>
              <h3 className="mt-1.5 text-[24px] font-semibold leading-tight tracking-tight text-fg md:text-[27px]" style={HEAD}>
                {step.title}
              </h3>
              <p className="mb-7 mt-2 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                {step.text}
              </p>
            </div>
            <div className="mx-auto mt-auto w-[78%] max-w-[270px] overflow-hidden rounded-t-[28px] border-[5px] border-b-0 border-[#14161c]">
              <Image src={step.shot.src} alt={step.shot.alt} width={step.shot.w} height={step.shot.h} sizes="270px" className="block h-auto w-full" />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-[720px] text-[16px] leading-relaxed text-fg-2" style={BODY}>
        {note}
      </p>
    </>
  );
}
