"use client";

import { Play } from "lucide-react";
import FilmPlayer from "@/components/home/FilmPlayer";
import { useLocale } from "@/contexts/LocaleContext";
import { VIDEO_CHECK_URL } from "@/lib/site";

/** First screen: a real frame from the Raga on the Ganges film, with the offer beside it. */
export default function FilmHero() {
  const { t } = useLocale();

  return (
    <section className="relative isolate overflow-hidden bg-[#06191c] text-white lg:flex lg:min-h-[min(880px,100svh)] lg:items-end">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/film/raga-steps.webp"
        alt="Three people meditating on stone steps beside the Ganga, a frame from our film for Raga on the Ganges"
        width={1280}
        height={720}
        fetchPriority="high"
        className="h-[39svh] w-full object-cover object-[74%_center] lg:absolute lg:inset-0 lg:-z-10 lg:h-full lg:object-[60%_center]"
      />
      <div
        aria-hidden
        className="hidden lg:absolute lg:inset-0 lg:-z-10 lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,22,25,0.82) 0%, rgba(4,22,25,0.55) 38%, rgba(4,22,25,0) 66%), linear-gradient(0deg, rgba(4,22,25,0.5) 0%, rgba(4,22,25,0) 42%)",
        }}
      />

      {/* The words stay over the river in Arabic too, so they never cover the people. */}
      <div className="mx-auto w-full max-w-[1280px] px-6 pb-14 pt-10 md:px-10 lg:flex lg:pb-24 lg:pt-40 lg:rtl:justify-end">
       <div className="lg:max-w-[600px]">
        <h1
          className="max-w-[12ch] text-balance font-semibold leading-[1.02] tracking-[-0.03em]"
          style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "clamp(42px, 6.2vw, 88px)" }}
        >
          {t("home.title")}
        </h1>
        <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-white/85 md:text-[20px]">{t("home.subtitle")}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
          <a
            href={VIDEO_CHECK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#0b1226] transition-colors duration-200 hover:bg-[#dfe7ff]"
          >
            {t("home.cta")}
          </a>
          <FilmPlayer
            id="C_1qnbg2_0w"
            title="Raga on the Ganges, 45-second film"
            className="group inline-flex min-h-[54px] items-center gap-3 text-[17px] font-semibold text-white"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-white/50 transition-colors duration-200 group-hover:bg-white group-hover:text-[#0b1226]">
              <Play size={18} fill="currentColor" aria-hidden />
            </span>
            {t("home.watch")}
          </FilmPlayer>
        </div>
       </div>
      </div>
    </section>
  );
}
