"use client";

import type { CSSProperties } from "react";
import { PHONE, PHONE_URL } from "@/lib/site";
import { useDemo } from "./DemoContext";
import s from "./live.module.css";

/** Closing screen, in the colour and the name the visitor chose. */
export default function FinalCall() {
  const { site, own, name, chat } = useDemo();
  return (
    <section className={s.room} style={{ "--room": site.room } as CSSProperties}>
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-36">
        <h2 className="max-w-[16ch] text-balance font-semibold leading-[1] tracking-[-0.035em] [overflow-wrap:anywhere]" style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "clamp(40px, 7vw, 104px)" }}>
          {own ? `Shall we build it for ${name}?` : "Shall we build yours?"}
        </h2>
        <p className="mt-6 max-w-[50ch] text-[19px] leading-relaxed text-white/85">
          Send us your business name and city. You get a fixed price and a date in writing before any work begins.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={chat} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#0b1226] transition-colors duration-200 hover:bg-[#e4e8f4]">
            Message us on WhatsApp
          </a>
          <a href={PHONE_URL} className="inline-flex min-h-[44px] items-center text-[17px] font-semibold underline-offset-4 hover:underline">Call {PHONE}</a>
        </div>
      </div>
    </section>
  );
}
