"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { DEMO_ORDER, DEMO_SITES } from "@/lib/demoSites";
import { useLocale } from "@/contexts/LocaleContext";
import { track, useDemo } from "./DemoContext";
import SampleSite from "./SampleSite";
import s from "./live.module.css";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };

/** First screen: the visitor types a business name and a website builds itself. */
export default function LiveHero() {
  const { t } = useLocale();
  const { kind, site, typed, name, own, setKind, setTyped, chat } = useDemo();
  const tilt = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    tilt.current.style.setProperty("--mx", String((e.clientX / window.innerWidth) * 2 - 1));
    tilt.current.style.setProperty("--my", String((e.clientY / window.innerHeight) * 2 - 1));
  };
  const address = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourname"}.com`;

  return (
    <section onPointerMove={move} className={`${s.room} relative overflow-hidden`} style={{ "--room": site.room } as CSSProperties}>
      <div className="mx-auto grid max-w-[1560px] grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-7 px-6 pb-14 pt-28 md:px-10 lg:min-h-[min(1080px,100svh)] lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:content-center lg:pb-10 lg:pt-28">
        <div className="relative z-10 min-w-0 lg:self-end">
          <h1 className="max-w-[11ch] text-balance font-semibold leading-[0.98] tracking-[-0.035em] max-lg:max-w-[14ch]" style={{ ...HEAD, fontSize: "clamp(36px, min(5.7vw, calc(14svh - 46px)), 92px)" }}>
            {t("live.title").split(". ").map((line, i, all) => (
              <span key={line} className="block text-balance">{i < all.length - 1 ? `${line}. ` : line}</span>
            ))}
          </h1>
          <div className="mt-6 max-w-[570px] lg:mt-7">
            <label htmlFor="business" className="text-[16px] font-semibold">{t("live.name")}</label>
            <input
              id="business"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={site.example}
              autoComplete="organization"
              maxLength={32}
              className="mt-2 h-[60px] w-full rounded-2xl bg-white px-5 text-[21px] font-semibold text-[#0b1226] outline-none placeholder:font-normal placeholder:text-[#6b7490] focus-visible:ring-4 focus-visible:ring-white/45"
              style={HEAD}
            />
            <div role="group" aria-label={t("live.kind")} className="no-scrollbar -mx-6 mt-3 flex gap-1.5 overflow-x-auto px-6 py-1 md:mx-0 md:flex-wrap md:px-0">
              {DEMO_ORDER.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  onClick={() => setKind(k)}
                  className={`min-h-[44px] shrink-0 cursor-pointer rounded-full px-[13px] text-[16px] font-semibold transition-colors duration-200 ${kind === k ? "bg-white text-[#0b1226]" : "bg-white/15 text-white hover:bg-white/25"}`}
                >
                  {DEMO_SITES[k].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 max-lg:order-last max-lg:mt-10 lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="max-w-[46ch] text-[18px] leading-relaxed text-white/85 lg:text-[19px]">{t("live.subtitle")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={chat} onClick={() => track("sample_site_sent", kind)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center rounded-full bg-[#0b1226] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-black">
              {t("live.cta")}
            </a>
            <a href="#work" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold underline-offset-4 hover:underline">{t("live.work")}</a>
          </div>
        </div>

        <div className={`${s.stage} relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-me-[3vw] lg:self-center`}>
          <div ref={tilt} className={s.tilt}>
            <div className={s.browser}>
              <div className={s.chrome} dir="ltr" aria-hidden><i /><i /><i /><span>{address}</span></div>
              <SampleSite />
            </div>
            <div className={`${s.phone} absolute -bottom-[11%] end-[9%] w-[22%] max-lg:-bottom-[12%] max-lg:-end-[2%] max-lg:w-[27%]`} style={{ transform: "translateZ(90px)" }}>
              <SampleSite phone />
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{own ? `Sample ${site.label} website for ${name}` : ""}</p>
        </div>
      </div>
    </section>
  );
}
