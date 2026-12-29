"use client";

/** Gym — ready-made design for gyms and fitness studios: fees first, then batches, trainers and the way there. */

import { useState } from "react";
import { gymFont } from "../fonts";
import Photo from "../Photo";
import type { DesignProps, Look } from "./types";

export const GYM_LOOKS: Look[] = [
  { label: "Iron", ink: "#0C0D0F", ground: "#17191D", accent: "#FF5A2B" },
  { label: "Volt", ink: "#0B1020", ground: "#151C33", accent: "#D9F04A" },
  { label: "Red", ink: "#140809", ground: "#241012", accent: "#FF6B6B" },
];

const FEES = [
  { name: "One month", price: "₹1,500", text: "Come any time we are open" },
  { name: "Three months", price: "₹3,900", text: "₹1,300 a month" },
  { name: "One year", price: "₹12,000", text: "₹1,000 a month" },
];
const BATCHES: Record<string, [string, string][]> = {
  Morning: [["6 to 7", "Weight training"], ["7 to 8", "Women's batch"], ["8 to 9", "Yoga and stretching"]],
  Evening: [["5 to 6", "Women's batch"], ["6 to 7", "HIIT, 40 minutes"], ["7 to 9", "Weight training"]],
};

export default function Gym({ name, place, look }: DesignProps) {
  const c = GYM_LOOKS[look] ?? GYM_LOOKS[0];
  const [batch, setBatch] = useState("Morning");
  const head = gymFont.style;
  return (
    <div className="font-['Inter'] text-white" style={{ backgroundColor: c.ink }}>
      <header className="relative min-h-[640px] overflow-hidden @3xl:min-h-[720px]">
        <Photo id="1541534741688-6078c6bfb5c5" alt="A woman lifting a barbell above her head, seen from behind" sizes="100vw" className="object-[50%_20%]" eager />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${c.ink}B3 0%, transparent 30%, ${c.ink}66 55%, ${c.ink} 100%)` }} />
        <div className="relative flex min-h-[640px] flex-col px-5 pb-10 pt-6 @3xl:min-h-[720px] @3xl:px-12 @3xl:pb-14">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[24px] uppercase leading-none @3xl:text-[30px]" style={head}>{name}</p>
            <button type="button" data-act="phone" className="min-h-[44px] rounded-md border border-white/70 px-4 text-[15px] font-semibold">Call</button>
          </div>
          <h2 className="mt-auto text-[78px] uppercase leading-[0.95] @3xl:text-[168px]" style={head}>Lift. Rest.<br />Repeat.</h2>
          <div className="mt-6 @3xl:flex @3xl:items-end @3xl:justify-between">
            <p className="max-w-[420px] text-[18px] leading-relaxed text-white/90 @3xl:text-[20px]">Strength training in {place}, with someone who checks your form.</p>
            <button type="button" data-act="WhatsApp" className="mt-5 min-h-[58px] w-full rounded-md px-8 text-[18px] font-semibold text-black @3xl:mt-0 @3xl:w-auto" style={{ backgroundColor: c.accent }}>Book a trial day</button>
          </div>
        </div>
      </header>

      <section className="px-5 py-14 @3xl:px-12 @3xl:py-24">
        <h3 className="text-[48px] uppercase leading-none @3xl:text-[84px]" style={head}>What it costs</h3>
        <ul className="mt-7 grid gap-3 @3xl:grid-cols-3 @3xl:gap-5">
          {FEES.map((fee, i) => (
            <li key={fee.name} className="rounded-lg p-6" style={i === 1 ? { backgroundColor: c.accent, color: "#000" } : { backgroundColor: c.ground }}>
              <p className="text-[18px] font-semibold">{fee.name}</p>
              <p className="mt-2 text-[42px] font-semibold leading-none tracking-tight">{fee.price}</p>
              <p className="mt-2 text-[16px] opacity-85">{fee.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ backgroundColor: c.ground }} className="@3xl:grid @3xl:grid-cols-2">
        <div className="px-5 py-14 @3xl:px-12 @3xl:py-24">
          <h3 className="text-[48px] uppercase leading-none @3xl:text-[84px]" style={head}>Batches</h3>
          <div role="group" aria-label="Time of day" className="mt-6 flex gap-2">
            {Object.keys(BATCHES).map((key) => (
              <button key={key} type="button" aria-pressed={batch === key} onClick={() => setBatch(key)} className="min-h-[46px] rounded-md px-5 text-[16px] font-semibold" style={batch === key ? { backgroundColor: "#fff", color: "#000" } : { boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.45)" }}>{key}</button>
            ))}
          </div>
          <ul className="mt-4">
            {BATCHES[batch].map(([time, text]) => (
              <li key={time} className="flex min-h-[60px] items-center gap-5 border-b border-white/20 text-[18px]"><b className="w-[84px] font-semibold tabular-nums">{time}</b>{text}</li>
            ))}
          </ul>
        </div>
        <div className="relative h-[300px] @3xl:h-auto"><Photo id="1518611012118-696072aa579a" alt="A group doing floor exercises on mats" /></div>
      </section>

      <section className="grid gap-3 px-5 py-14 @3xl:grid-cols-[1.4fr_1fr_1fr] @3xl:gap-5 @3xl:px-12 @3xl:py-24">
        <div className="relative h-[280px] overflow-hidden rounded-lg @3xl:h-[440px]"><Photo id="1778828494354-9b717d36dc99" alt="Rows of machines under white light" /></div>
        <div className="relative h-[280px] overflow-hidden rounded-lg @3xl:h-[440px]"><Photo id="1758875569256-f37c438cac65" alt="A trainer watching a squat" sizes="(max-width: 768px) 100vw, 400px" /></div>
        <div className="relative h-[280px] overflow-hidden rounded-lg @3xl:h-[440px]"><Photo id="1597076545399-91a3ff0e71b3" alt="Kettlebells on the floor" sizes="(max-width: 768px) 100vw, 400px" /></div>
      </section>

      <footer className="border-t border-white/20 px-5 py-14 @3xl:flex @3xl:items-end @3xl:justify-between @3xl:px-12">
        <div>
          <p className="text-[48px] uppercase leading-none @3xl:text-[84px]" style={{ ...head, color: c.accent }}>{name}</p>
          <p className="mt-4 text-[18px]">Your street, {place}</p>
          <p className="mt-1 text-[18px]">Monday to Saturday, 5:30 am to 9:30 pm</p>
        </div>
        <button type="button" data-act="Google Maps" className="mt-6 min-h-[56px] rounded-md bg-white px-7 text-[17px] font-semibold text-black">Get directions</button>
      </footer>
    </div>
  );
}
