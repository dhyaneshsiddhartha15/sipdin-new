"use client";

/**
 * The two moving parts of BeyondBorders.
 *
 * BordersRoute: a line from Rishikesh to Doha, drawn once, with the time in both cities.
 * BordersClients: on a wide screen, pointing at a client (or reaching its links with the
 * keyboard) shows that client's website in the panel, which stays in view while the list
 * scrolls. On smaller screens every client has
 * its own panel, so nothing is hidden.
 */

import { lang, t } from "#i18n";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "@/i18n/Link";
import { BODY, HEAD, LINK } from "@/components/shared/styles";
import type { BorderClient } from "@/lib/beyondBorders";

const MINUTE = 60_000;

function everyMinute(tell: () => void) {
  const timer = window.setInterval(tell, 1000);
  return () => window.clearInterval(timer);
}
const thisMinute = () => Math.floor(Date.now() / MINUTE);
const onServer = () => null;

function City({ name, zone, end = false }: { name: string; zone: string; end?: boolean }) {
  // The server does not know the visitor's moment, so the time appears once the page runs.
  const minute = useSyncExternalStore<number | null>(everyMinute, thisMinute, onServer);
  const time = minute === null ? "\u00A0" : new Date(minute * MINUTE).toLocaleTimeString(lang() === "ar" ? "ar-u-nu-latn" : "en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" });
  return (
    <p className={`min-w-[72px] md:min-w-[92px] ${end ? "text-end" : ""}`}>
      <span className="block text-[17px] font-semibold leading-tight md:text-[20px]" style={HEAD}>
        {t(name)}
      </span>
      <span className="mt-1 block text-[14px] tabular-nums opacity-80 md:text-[15px]" style={BODY}>
        {time}
      </span>
    </p>
  );
}

export function BordersRoute() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const line = ref.current;
    if (!line) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        watch.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    watch.observe(line);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="mt-9 flex items-center gap-4 md:mt-12 md:gap-6">
      <City name="Doha" zone="Asia/Qatar" />
      <div ref={ref} aria-hidden data-seen={seen} className="borders-route relative h-[34px] flex-1 md:h-[44px]">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="borders-line absolute inset-0 h-full w-full overflow-visible">
          <path d="M0 40 Q50 -40 100 40" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" className={LINK} />
        </svg>
        <span className="borders-x absolute inset-y-0 left-0">
          <span className="borders-y absolute left-0 top-full -ml-[6px] -mt-[6px] h-3 w-3 rounded-full bg-[#FF7A59]" />
        </span>
      </div>
      <City name="Rishikesh" zone="Asia/Kolkata" end />
    </div>
  );
}

function Panel({ client }: { client: BorderClient }) {
  const { logo, screen, phone } = client;
  return (
    <div className="relative aspect-[1.3] w-full overflow-hidden rounded-[20px] md:rounded-3xl lg:sticky lg:top-28 lg:aspect-auto lg:h-full lg:max-h-[min(calc(100vh-8rem),780px)]" style={{ backgroundColor: client.colour }}>
      <span className={`absolute start-[5%] top-[5%] flex h-10 items-center overflow-hidden rounded-xl lg:h-[60px] lg:rounded-2xl ${logo.fills ? "" : "px-3 lg:px-4"}`} style={{ backgroundColor: logo.tile }}>
        <Image src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} unoptimized className={`w-auto ${logo.fills ? "h-full" : "h-[26px] lg:h-[36px]"}`} />
      </span>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.w}
        height={screen.h}
        sizes="(max-width: 767px) 86vw, (max-width: 1023px) 42vw, 600px"
        className="absolute start-[5%] top-[29%] h-auto w-[86%] rounded-lg shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] lg:top-[24%] lg:rounded-xl"
      />
      <Image
        src={phone.src}
        alt={phone.alt}
        width={phone.w}
        height={phone.h}
        sizes="(max-width: 1023px) 27vw, 210px"
        className="borders-phone absolute end-[4%] top-[44%] h-auto w-[25%] rounded-[14px] lg:w-[30%] border-[3px] border-[#17130C] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.6)] lg:top-[46%] lg:rounded-[22px] lg:border-[5px]"
      />
    </div>
  );
}

export function BordersClients({ clients }: { clients: BorderClient[] }) {
  const [chosen, setChosen] = useState(0);

  return (
    <ul className="relative mt-8 grid gap-12 md:mt-10 md:grid-cols-2 md:gap-8 lg:block lg:min-h-[540px] lg:border-t lg:border-current/20 lg:pe-[calc(62%+48px)]">
      {clients.map((client, i) => {
        const active = i === chosen;
        const choose = () => setChosen(i);
        return (
          <li key={client.name} data-active={active} onMouseEnter={choose} onFocus={choose} onClick={choose} className="borders-client lg:border-b lg:border-current/20 lg:py-5 md:max-lg:last:odd:col-span-2 md:max-lg:last:odd:grid md:max-lg:last:odd:grid-cols-2 md:max-lg:last:odd:items-center md:max-lg:last:odd:gap-8">
            <div className="borders-panel lg:absolute lg:bottom-0 lg:end-0 lg:top-5 lg:w-[62%]">
              <Panel client={client} />
            </div>
            <div>
              <h3 className="borders-name mt-5 text-[36px] font-semibold leading-[1.08] tracking-tight lg:mt-0 lg:text-[44px]" style={HEAD}>
                {client.name}
              </h3>
              <p className="mt-1.5 text-[15px] md:text-[16px]" style={BODY}>
                {client.place}
              </p>
              <p className="mt-3 text-[17px] leading-relaxed" style={BODY}>
                {client.what}
              </p>
              <ul aria-label={t("What we did for {name}", { name: client.name })} className="mt-3 flex flex-wrap gap-2">
                {client.services.map((service) => (
                  <li key={service} className="rounded-full border border-current/25 px-3 py-1 text-[14px]" style={BODY}>
                    {service}
                  </li>
                ))}
              </ul>
              {client.award && (
                <a href={client.award.href} target="_blank" rel="noopener noreferrer" className="mt-3 block py-1 text-[15px] leading-snug underline decoration-current/40 underline-offset-4 hover:decoration-current" style={BODY}>
                  {client.award.text}
                </a>
              )}
              <p className="mt-1 flex flex-wrap gap-x-6 text-[16px] font-semibold" style={BODY}>
                <Link href={client.story} aria-label={t("Read the {name} story", { name: client.name })} className={`inline-flex min-h-[44px] items-center underline underline-offset-4 ${LINK}`}>
                  {t("Read the story")}
                </Link>
                <a href={client.site.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
                  {client.site.label}
                </a>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
