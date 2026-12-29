"use client";

/** Travel — ready-made design for tour and travel companies: pick a kind of trip, see days and price, read the plan. */

import { useState } from "react";
import { Check, X } from "lucide-react";
import { travelFont } from "../fonts";
import Photo from "../Photo";
import type { DesignProps, Look } from "./types";

export const TRAVEL_LOOKS: Look[] = [
  { label: "Summit", ink: "#0B2A5B", ground: "#E9F1FB", accent: "#FF8A3D" },
  { label: "Forest", ink: "#0F3B34", ground: "#E6F2EE", accent: "#FFB02E" },
  { label: "Sunset", ink: "#4A1942", ground: "#FBEDF0", accent: "#FF7A59" },
];

const KINDS = ["All", "Yatra", "Trek", "Weekend"];
const TRIPS = [
  { id: "1623952146070-f13fc902f769", kind: "Yatra", name: "Kedarnath yatra", days: "4 days", price: "₹12,500" },
  { id: "1503265192943-9d7eea6fc77a", kind: "Trek", name: "High valley trek", days: "6 days", price: "₹9,800" },
  { id: "1769541159251-d608e5e9b584", kind: "Weekend", name: "Rafting on the Ganga", days: "1 day", price: "₹1,200" },
  { id: "1772289838487-6b96c57996f7", kind: "Weekend", name: "A night in tents", days: "2 days", price: "₹2,400" },
];
const PLAN = [
  { day: "Day 1", text: "We pick you up in the morning and drive along the river. Night in Guptkashi." },
  { day: "Day 2", text: "Early start, then the walk up to Kedarnath, 16 km. Evening aarti. Night at the top." },
  { day: "Day 3", text: "Morning darshan, then the walk down. Night in Sonprayag." },
  { day: "Day 4", text: "Drive back. You are home by evening." },
];

export default function Travel({ name, place, look }: DesignProps) {
  const c = TRAVEL_LOOKS[look] ?? TRAVEL_LOOKS[0];
  const [kind, setKind] = useState("All");
  const head = travelFont.style;
  const trips = TRIPS.filter((trip) => kind === "All" || trip.kind === kind);
  return (
    <div className="font-['Inter']" style={{ color: c.ink, backgroundColor: "#ffffff" }}>
      <header className="p-3 @3xl:p-5">
        <div className="relative h-[600px] overflow-hidden rounded-[28px] text-white @3xl:h-[680px]">
          <Photo id="1580248363369-c93af5a65315" alt="A green Himalayan valley with snow peaks" sizes="100vw" eager />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${c.ink}B3 0%, ${c.ink}1A 40%, ${c.ink}CC 100%)` }} />
          <div className="relative flex h-full flex-col p-6 @3xl:p-10">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[21px] leading-tight @3xl:text-[25px]" style={head}>{name}</p>
              <button type="button" data-act="phone" className="min-h-[44px] rounded-full bg-white px-5 text-[15px] font-semibold" style={{ color: c.ink }}>Call</button>
            </div>
            <h2 className="mt-auto text-balance text-[50px] leading-[1.02] tracking-tight @3xl:text-[92px]" style={head}>The mountains, without the planning</h2>
            <p className="mt-4 max-w-[520px] text-[18px] leading-relaxed text-white/95 @3xl:text-[20px]">Yatras, treks and weekends from {place}. Car, stay, food and a guide in one price.</p>
          </div>
        </div>
      </header>

      <section className="px-5 py-12 @3xl:px-10 @3xl:py-20">
        <div className="@3xl:flex @3xl:items-end @3xl:justify-between">
          <h3 className="text-[36px] leading-tight tracking-tight @3xl:text-[56px]" style={head}>Where to next?</h3>
          <div role="group" aria-label="Kind of trip" className="mt-5 flex flex-wrap gap-2 @3xl:mt-0">
            {KINDS.map((key) => (
              <button key={key} type="button" aria-pressed={kind === key} onClick={() => setKind(key)} className="min-h-[46px] rounded-full px-5 text-[16px] font-semibold" style={kind === key ? { backgroundColor: c.ink, color: "#fff" } : { backgroundColor: c.ground }}>{key}</button>
            ))}
          </div>
        </div>
        <ul className="mt-7 grid gap-5 @3xl:grid-cols-4">
          {trips.map((trip) => (
            <li key={trip.name} className="flex gap-4 @3xl:block">
              <div className="relative h-[120px] w-[120px] shrink-0 overflow-hidden rounded-2xl @3xl:h-[280px] @3xl:w-auto"><Photo id={trip.id} alt={trip.name} sizes="(max-width: 768px) 130px, 320px" /></div>
              <div className="flex flex-col justify-center @3xl:mt-4">
                <p className="text-[21px] leading-tight" style={head}>{trip.name}</p>
                <p className="mt-1 text-[16px] opacity-80">{trip.days}, all included</p>
                <p className="mt-1 text-[18px] font-semibold">{trip.price} <span className="text-[15px] font-normal opacity-80">a person</span></p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 py-14 @3xl:grid @3xl:grid-cols-[1fr_1.1fr] @3xl:gap-16 @3xl:px-10 @3xl:py-24" style={{ backgroundColor: c.ground }}>
        <div>
          <h3 className="text-[36px] leading-tight tracking-tight @3xl:text-[56px]" style={head}>Kedarnath, day by day</h3>
          <div className="mt-6 grid gap-2.5 text-[17px]">
            {["Car and driver for all four days", "Three nights with dinner and breakfast", "Registration and a guide"].map((t) => <p key={t} className="flex gap-3"><Check size={21} aria-hidden className="shrink-0" />{t}</p>)}
            <p className="flex gap-3 opacity-80"><X size={21} aria-hidden className="shrink-0" />Pony, palki or helicopter</p>
          </div>
        </div>
        <ol className="mt-8 @3xl:mt-0">
          {PLAN.map((step) => (
            <li key={step.day} className="border-t py-4 text-[17px] leading-relaxed @3xl:py-5" style={{ borderColor: `${c.ink}40` }}><b className="block text-[20px]" style={head}>{step.day}</b>{step.text}</li>
          ))}
        </ol>
      </section>

      <footer className="px-5 py-14 text-white @3xl:flex @3xl:items-center @3xl:justify-between @3xl:px-10 @3xl:py-20" style={{ backgroundColor: c.ink }}>
        <div>
          <p className="text-balance text-[36px] leading-tight tracking-tight @3xl:text-[56px]" style={head}>Tell us your dates. We do the rest.</p>
          <p className="mt-3 text-[17px] text-white/90">{name}, {place}. Your phone number and registration number.</p>
        </div>
        <button type="button" data-act="WhatsApp" className="mt-6 min-h-[58px] shrink-0 rounded-full px-8 text-[18px] font-semibold text-[#221003]" style={{ backgroundColor: c.accent }}>Plan my trip</button>
      </footer>
    </div>
  );
}
