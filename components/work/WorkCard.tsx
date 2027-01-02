/** WorkCard — one client project: picture, name and what we did. Links to its case study when there is one. */

import { t } from "#i18n";
import Image from "next/image";
import Link from "@/i18n/Link";
import { ArrowRight } from "lucide-react";
import type { WorkItem } from "@/lib/clientWork";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

export default function WorkCard({ item: original, dark = false }: { item: WorkItem; dark?: boolean }) {
  const item = t(original);
  const inside = (
    <>
      <span className={`relative block aspect-video overflow-hidden rounded-xl ${dark ? "bg-white/10" : "bg-surface-2"}`}>
        <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 360px" className="object-cover object-top" />
      </span>
      <span className="mt-3 block text-[16px] font-semibold leading-tight md:text-[18px]" style={HEAD}>
        {item.name}
      </span>
      <span className={`mt-1 block text-[14px] leading-snug md:text-[15px] ${dark ? "text-white/80" : "text-fg-2"}`} style={BODY}>
        {item.what}
      </span>
      {item.href && (
        <span className="mt-1 inline-flex items-center gap-1 text-[14px] font-semibold md:text-[15px]" style={BODY}>
          {t("Read more")}{" "}<ArrowRight size={14} aria-hidden />
        </span>
      )}
    </>
  );
  return item.href ? (
    <Link href={item.href} className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
      {inside}
    </Link>
  ) : (
    <div>{inside}</div>
  );
}
