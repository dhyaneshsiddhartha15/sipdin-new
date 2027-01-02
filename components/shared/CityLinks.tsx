/** CityLinks — the way from any page to our work in Rishikesh, Haridwar and Dehradun. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { ArrowRight } from "lucide-react";
import { PLACES } from "@/lib/cities";
import { BODY, H2, HEAD, PAD, WRAP } from "./styles";

/** All three cities, with what we do in each. */
export function NearYou({ className = "bg-surface" }: { className?: string }) {
  return (
    <section aria-labelledby="near-you" className={`${className} ${PAD}`}>
      <div className={WRAP}>
        <h2 id="near-you" className={`${H2} text-fg`} style={HEAD}>
          {t("Where we work")}
        </h2>
        <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
          {t("Choose your city to see what we made there and what it costs. Somewhere else? We work with owners across India, and in Dubai and Qatar, on calls and WhatsApp.")}
        </p>
        <ul className="mt-8 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-8 lg:gap-14">
          {t(PLACES).map((place) => (
            <li key={place.name}>
              <h3 className="text-[27px] font-semibold leading-tight tracking-tight text-fg md:text-[32px]" style={HEAD}>
                {place.name}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-fg-2 md:min-h-[88px] md:text-[17px]" style={BODY}>
                {place.text}
              </p>
              <ul className="mt-4 border-t border-line">
                {place.links.map((link) => (
                  <li key={link.href} className="border-b border-line">
                    <Link href={link.href} aria-label={t("{service} in {name}", { service: link.label, name: place.name })} className="group flex min-h-[54px] items-center justify-between gap-4 text-[18px] font-medium text-fg" style={HEAD}>
                      {link.label}
                      <ArrowRight size={19} aria-hidden className="shrink-0 text-[#2A3CE8] transition-transform duration-200 group-hover:translate-x-1 dark:text-[#8CA6FF]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A short row of links under another section. */
export function CityChips({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return (
    <div>
      <h2 className="text-[22px] font-semibold text-fg md:text-[26px]" style={HEAD}>
        {title}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-flex min-h-[46px] items-center rounded-full border border-fg/25 px-5 text-[16px] font-medium text-fg transition-colors duration-200 hover:border-fg" style={HEAD}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
