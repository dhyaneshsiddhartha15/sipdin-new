"use client";

import type { CSSProperties } from "react";
import { HEAD } from "@/components/site/Parts";
import { DemoProvider, track, useDemo } from "./DemoContext";
import SampleSite from "./SampleSite";
import s from "./live.module.css";

function Hero() {
  const { site, typed, name, own, setTyped, chat } = useDemo();
  const address = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourhotel"}.com`;
  return (
    <section className={`${s.room} overflow-hidden`} style={{ "--room": site.room } as CSSProperties}>
      <div className="mx-auto grid max-w-[1560px] grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-14 px-6 pb-24 pt-32 md:px-10 lg:min-h-[min(980px,100svh)] lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:items-center lg:pb-16">
        <div>
          <h1 className="max-w-[12ch] text-balance font-semibold leading-[0.98] tracking-[-0.035em]" style={{ ...HEAD, fontSize: "clamp(40px, 5.4vw, 88px)" }}>
            Hotel website design
          </h1>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-white/90 lg:text-[20px]">
            A website that shows the real room, the full price and one clear way to book with you. Type your hotel&rsquo;s name to see a sample.
          </p>
          <div className="mt-8 max-w-[520px]">
            <label htmlFor="hotel" className="text-[16px] font-semibold">Your hotel&rsquo;s name</label>
            <input
              id="hotel"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={site.example}
              autoComplete="organization"
              maxLength={32}
              className="mt-2 h-[60px] w-full rounded-2xl bg-white px-5 text-[21px] font-semibold text-[#0b1226] outline-none placeholder:font-normal placeholder:text-[#6b7490] focus-visible:ring-4 focus-visible:ring-white/45"
              style={HEAD}
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={chat} onClick={() => track("sample_site_sent", "hotel")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center rounded-full bg-[#0b1226] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-black">
              I want this website
            </a>
            <a href="#prices" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold underline-offset-4 hover:underline">See the price</a>
          </div>
        </div>
        <div className={`${s.stage} relative lg:-me-[3vw]`}>
          <div className={s.tilt}>
            <div className={s.browser}>
              <div className={s.chrome} dir="ltr" aria-hidden><i /><i /><i /><span>{address}</span></div>
              <SampleSite />
            </div>
            <div className={`${s.phone} absolute -bottom-[11%] end-[9%] w-[22%] max-lg:-bottom-[12%] max-lg:-end-[2%] max-lg:w-[27%]`} style={{ transform: "translateZ(90px)" }}>
              <SampleSite phone />
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{own ? `Sample hotel website for ${name}` : ""}</p>
        </div>
      </div>
    </section>
  );
}

/** First screen of /hotel-website-design: the visitor sees their own hotel's name on a website. */
export default function HotelSample() {
  return <DemoProvider only="hotel"><Hero /></DemoProvider>;
}
