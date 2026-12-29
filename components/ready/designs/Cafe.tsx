"use client";

/** Cafe — ready-made design for cafes and restaurants: the name, the menu with prices, the way there. */

import { useState } from "react";
import { cafeFont } from "../fonts";
import Photo from "../Photo";
import type { DesignProps, Look } from "./types";

export const CAFE_LOOKS: Look[] = [
  { label: "Garden", ink: "#23412B", ground: "#FFE08A", accent: "#D8432B" },
  { label: "Night cafe", ink: "#1D1B3A", ground: "#FFB3C1", accent: "#C81E5B" },
  { label: "Coffee", ink: "#3B1F14", ground: "#F5C58B", accent: "#A63A12" },
];

const MENU: Record<string, { name: string; price: number; veg: boolean }[]> = {
  Breakfast: [
    { name: "Pancakes with fresh fruit", price: 260, veg: true },
    { name: "Masala omelette and toast", price: 180, veg: false },
    { name: "Muesli, curd and honey", price: 220, veg: true },
    { name: "Aloo paratha with white butter", price: 160, veg: true },
  ],
  Coffee: [
    { name: "Cappuccino", price: 150, veg: true },
    { name: "Cold coffee with ice cream", price: 210, veg: true },
    { name: "Ginger chai", price: 60, veg: true },
    { name: "Lemon iced tea", price: 140, veg: true },
  ],
  Mains: [
    { name: "Wood-fired margherita", price: 390, veg: true },
    { name: "Creamy mushroom pasta", price: 340, veg: true },
    { name: "Chicken steak and mash", price: 460, veg: false },
    { name: "Buddha bowl", price: 320, veg: true },
  ],
};
const DISHES = [
  { id: "1708430651927-20e2e1f1e8f7", name: "Cappuccino" },
  { id: "1506084868230-bb9d95c24759", name: "Pancakes" },
  { id: "1776810250102-7459c4e0edc9", name: "Margherita" },
];

export default function Cafe({ name, place, look }: DesignProps) {
  const c = CAFE_LOOKS[look] ?? CAFE_LOOKS[0];
  const [part, setPart] = useState("Breakfast");
  const head = cafeFont.style;
  return (
    <div className="font-['Inter']" style={{ color: c.ink, backgroundColor: c.ground }}>
      <header className="px-5 pt-6 @3xl:px-12 @3xl:pt-8">
        <div className="flex items-center justify-between gap-3 text-[16px] font-semibold">
          <span>{place}</span>
          <span>Open 9 am to 10 pm</span>
        </div>
        <h2 className="mt-8 text-balance break-words text-[58px] leading-[0.92] tracking-[-0.03em] @3xl:mt-10 @3xl:text-[128px]" style={head}>{name}</h2>
        <div className="mt-6 @3xl:flex @3xl:items-end @3xl:justify-between">
          <p className="max-w-[420px] text-[19px] leading-snug @3xl:text-[22px]">Slow breakfasts, strong coffee and a table by the window.</p>
          <div className="mt-5 flex gap-3">
            <button type="button" data-act="WhatsApp" className="min-h-[54px] rounded-xl px-6 text-[17px] font-semibold text-white" style={{ backgroundColor: c.accent }}>Order now</button>
            <button type="button" data-act="Google Maps" className="min-h-[54px] rounded-xl border-2 px-6 text-[17px] font-semibold" style={{ borderColor: c.ink }}>Find us</button>
          </div>
        </div>
      </header>

      <div className="mt-9 grid grid-cols-[1.35fr_1fr] gap-3 px-5 @3xl:mt-14 @3xl:grid-cols-[1.6fr_1fr_1fr_1fr] @3xl:px-12">
        <div className="relative row-span-3 min-h-[420px] overflow-hidden rounded-2xl @3xl:row-span-1 @3xl:min-h-[460px]"><Photo id="1633944241961-e511ab23455f" alt="The bright front room of a cafe with plants on the counter" eager /></div>
        {DISHES.map((dish) => (
          <div key={dish.name} className="relative min-h-[130px] overflow-hidden rounded-2xl">
            <Photo id={dish.id} alt={dish.name} sizes="(max-width: 768px) 45vw, 300px" />
          </div>
        ))}
      </div>

      <section className="mt-14 rounded-t-[36px] bg-white px-5 pb-16 pt-12 @3xl:mt-20 @3xl:px-12 @3xl:pb-24 @3xl:pt-20">
        <div className="@3xl:grid @3xl:grid-cols-[1fr_1.5fr] @3xl:gap-16">
          <h3 className="text-[44px] leading-none tracking-[-0.02em] @3xl:text-[72px]" style={head}>The menu</h3>
          <div>
            <div role="group" aria-label="Parts of the menu" className="mt-6 flex gap-2 @3xl:mt-2">
              {Object.keys(MENU).map((key) => (
                <button key={key} type="button" aria-pressed={part === key} onClick={() => setPart(key)} className="min-h-[46px] rounded-full px-5 text-[16px] font-semibold" style={part === key ? { backgroundColor: c.ink, color: "#fff" } : { backgroundColor: `${c.ink}14` }}>
                  {key}
                </button>
              ))}
            </div>
            <ul className="mt-5">
              {MENU[part].map((dish) => (
                <li key={dish.name} className="flex min-h-[62px] items-center gap-3 border-b text-[18px]" style={{ borderColor: `${c.ink}26` }}>
                  <span role="img" aria-label={dish.veg ? "Vegetarian" : "Not vegetarian"} className="grid h-[18px] w-[18px] shrink-0 place-items-center border-2" style={{ borderColor: dish.veg ? "#137A33" : "#A52A1A" }}>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dish.veg ? "#137A33" : "#A52A1A" }} />
                  </span>
                  <span className="flex-1 leading-snug">{dish.name}</span>
                  <b className="font-semibold">₹{dish.price}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="text-white @3xl:grid @3xl:grid-cols-2" style={{ backgroundColor: c.ink }}>
        <div className="px-6 py-14 @3xl:px-12 @3xl:py-24">
          <h3 className="text-[44px] leading-none tracking-[-0.02em] @3xl:text-[72px]" style={{ ...head, color: c.ground }}>Come over</h3>
          <dl className="mt-6 space-y-4 text-[18px]">
            <div><dt className="text-white/75">Where</dt><dd className="font-semibold">Your street, {place}</dd></div>
            <div><dt className="text-white/75">When</dt><dd className="font-semibold">Every day, 9 am to 10 pm</dd></div>
            <div><dt className="text-white/75">Call</dt><dd className="font-semibold">Your phone number</dd></div>
          </dl>
          <button type="button" data-act="WhatsApp" className="mt-7 min-h-[54px] rounded-xl px-6 text-[17px] font-semibold" style={{ backgroundColor: c.ground, color: c.ink }}>Book a table</button>
        </div>
        <div className="relative h-[300px] @3xl:h-auto"><Photo id="1728761390316-935ffeb3fbcc" alt="A wooden table beside a window full of leaves" /></div>
      </section>
    </div>
  );
}
