/** StudyCard — one project in the list of our work: picture on the client's own colour, name and what we did. */

import { t } from "#i18n";
import Image from "next/image";
import Link from "@/i18n/Link";
import { Play } from "lucide-react";
import { BODY, HEAD } from "@/components/shared/styles";
import { workPath, type CaseStudy } from "@/lib/caseStudies";

const SIZES = "(max-width: 1024px) 50vw, 380px";

export default function StudyCard({ study: original, priority = false }: { study: CaseStudy; priority?: boolean }) {
  const study = t(original);
  const { picture, film } = study;
  const isScreen = picture && picture.w / picture.h > 1.4;
  return (
    <Link href={workPath(study)} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A3CE8]">
      <span className="relative block aspect-[3/2] overflow-hidden rounded-xl md:rounded-2xl" style={{ backgroundColor: study.tile ?? `color-mix(in srgb, ${study.colour} 26%, #ffffff)` }}>
        {film ? (
          <>
            <Image src={film.image} alt={film.alt} fill priority={priority} sizes={SIZES} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <span className="absolute bottom-3 start-3 grid h-10 w-10 md:bottom-4 md:start-4 md:h-12 md:w-12 place-items-center rounded-full bg-white text-[#0A0F24]">
              <Play size={20} fill="currentColor" className="ms-0.5" aria-hidden />
            </span>
          </>
        ) : picture ? (
          isScreen ? (
            <span className="absolute inset-0 grid place-items-center">
              <Image src={picture.src} alt={picture.alt} width={picture.w} height={picture.h} priority={priority} sizes={SIZES} className="h-auto w-[86%] rounded-md shadow-[0_14px_40px_-14px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-1.5 md:rounded-lg" />
            </span>
          ) : (
            <Image src={picture.src} alt={picture.alt} fill priority={priority} sizes={SIZES} className={`${study.tile ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`} />
          )
        ) : (
          <span aria-hidden className="absolute inset-0 flex items-end p-3.5 text-[17px] font-semibold leading-[1.12] tracking-tight text-[#14183A] md:p-6 md:text-[27px]" style={HEAD}>
            {study.title}
          </span>
        )}
      </span>
      <span className="mt-3 block text-[17px] md:mt-4 md:text-[21px] font-semibold leading-tight text-fg" style={HEAD}>
        {study.name}
      </span>
      <span className="mt-1 block text-[15px] leading-snug md:text-[16px] text-fg-2" style={BODY}>
        {study.what}
      </span>
    </Link>
  );
}
