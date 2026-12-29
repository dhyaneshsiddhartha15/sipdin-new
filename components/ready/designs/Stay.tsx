/** Stay — ready-made design for hotels, homestays and resorts. One long page. */

import { Bath, BedDouble, CarFront, Clock, MapPin, Wifi } from "lucide-react";
import { stayFont } from "../fonts";
import Photo from "../Photo";
import type { DesignProps, Look } from "./types";

export const STAY_LOOKS: Look[] = [
  { label: "Pine", ink: "#1E3A2F", ground: "#ECF1EE", accent: "#E3A13F" },
  { label: "Night sky", ink: "#16294A", ground: "#ECF0F7", accent: "#F0B24A" },
  { label: "Terracotta", ink: "#5B2B20", ground: "#F7EFEB", accent: "#F2A65A" },
];

const ROOMS = [
  { id: "1727706572437-4fcda0cbd66f", name: "Attic room", text: "A big bed under the roof, for two", price: "₹2,800" },
  { id: "1797675889930-bd72b34957b5", name: "Valley room", text: "Glass doors and your own balcony, for two", price: "₹3,600" },
  { id: "1795460024710-9bc66a4258ce", name: "Wooden room", text: "A wide bed and space for an extra one, for three", price: "₹4,200" },
];
const DAY = [
  { time: "6:30 am", text: "Tea on the balcony while the clouds lift" },
  { time: "8:30 am", text: "Breakfast, cooked when you come down" },
  { time: "5 pm", text: "An easy walk through the village" },
  { time: "8 pm", text: "Dinner, then a fire outside" },
];
const FACTS = [
  { Icon: Clock, text: "Check in from 12 noon, check out by 10 am" },
  { Icon: Bath, text: "Hot water all day" },
  { Icon: Wifi, text: "Wi-Fi in every room" },
  { Icon: CarFront, text: "Parking at the door" },
];

export default function Stay({ name, place, look }: DesignProps) {
  const c = STAY_LOOKS[look] ?? STAY_LOOKS[0];
  const head = stayFont.style;
  return (
    <div className="font-['Inter']" style={{ color: c.ink, backgroundColor: "#ffffff" }}>
      <header className="relative h-[620px] overflow-hidden text-white @3xl:h-[720px]">
        <Photo id="1786384618389-0be60f14d73b" alt="A small mountain house with clouds behind it" sizes="100vw" eager />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${c.ink}99 0%, transparent 34%, transparent 46%, ${c.ink}E6 100%)` }} />
        <div className="relative flex h-full flex-col px-6 pb-24 pt-6 @3xl:px-12 @3xl:pt-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[21px] leading-tight @3xl:text-[26px]" style={head}>{name}</p>
            <p className="hidden gap-7 text-[16px] @3xl:flex"><span>Rooms</span><span>Your day</span><span>Find us</span></p>
            <button type="button" data-act="WhatsApp" className="min-h-[44px] rounded-full border border-white/80 px-4 text-[15px] font-medium">Call</button>
          </div>
          <div className="mt-auto">
            <h2 className="max-w-[640px] text-balance text-[44px] leading-[1.05] @3xl:text-[72px]" style={head}>Wake up above the clouds</h2>
            <p className="mt-3 text-[18px] text-white/95 @3xl:text-[20px]">Rooms with a view in {place}</p>
          </div>
        </div>
      </header>

      <div className="relative z-10 -mt-14 px-5 @3xl:px-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#D5DAE0] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] @3xl:grid-cols-[1fr_1fr_1fr_1.2fr]">
          {[["Arrive", "Fri 15 Jan"], ["Leave", "Sun 17 Jan"], ["Guests", "2 adults"]].map(([label, value], i) => (
            <div key={label} className={`bg-white px-5 py-4 ${i === 2 ? "col-span-2 @3xl:col-span-1" : ""}`}>
              <p className="text-[14px] opacity-75">{label}</p>
              <p className="mt-0.5 text-[17px] font-semibold">{value}</p>
            </div>
          ))}
          <button type="button" data-act="WhatsApp" className="col-span-2 min-h-[60px] text-[17px] font-semibold text-[#1a1408] @3xl:col-span-1" style={{ backgroundColor: c.accent }}>Ask for these dates</button>
        </div>
      </div>

      <section className="px-5 pb-14 pt-16 @3xl:px-12 @3xl:pb-24 @3xl:pt-24">
        <h3 className="text-[34px] leading-tight @3xl:text-[48px]" style={head}>Three kinds of rooms</h3>
        <ul className="mt-6 grid gap-8 @3xl:mt-10 @3xl:grid-cols-3 @3xl:gap-6">
          {ROOMS.map((room) => (
            <li key={room.name}>
              <div className="relative h-[230px] overflow-hidden rounded-xl @3xl:h-[320px]"><Photo id={room.id} alt={room.name} sizes="(max-width: 768px) 100vw, 420px" /></div>
              <p className="mt-4 text-[25px] leading-tight" style={head}>{room.name}</p>
              <p className="mt-1 text-[16px] leading-relaxed opacity-80">{room.text}</p>
              <p className="mt-2 flex items-center gap-2 text-[17px]"><BedDouble size={19} aria-hidden /><b className="font-semibold">{room.price}</b> a night, with breakfast</p>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ backgroundColor: c.ground }} className="@3xl:grid @3xl:grid-cols-2">
        <div className="relative h-[280px] @3xl:h-auto"><Photo id="1797398061176-a03762b49d4e" alt="Breakfast on a table beside a wide window" /></div>
        <div className="px-6 py-14 @3xl:px-14 @3xl:py-24">
          <h3 className="text-[34px] leading-tight @3xl:text-[48px]" style={head}>A day at {name}</h3>
          <ol className="mt-6">
            {DAY.map((part) => (
              <li key={part.time} className="grid grid-cols-[84px_1fr] gap-3 border-t py-4 text-[17px]" style={{ borderColor: `${c.ink}33` }}>
                <span className="font-semibold">{part.time}</span>
                <span className="leading-relaxed">{part.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative text-white">
        <div className="absolute inset-0"><Photo id="1539146395724-de109483bdd2" alt="People around a fire at dusk" sizes="100vw" /></div>
        <div className="relative px-6 py-20 @3xl:px-12 @3xl:py-28" style={{ background: `linear-gradient(90deg, ${c.ink}F2, ${c.ink}99)` }}>
          <h3 className="text-[34px] leading-tight @3xl:text-[48px]" style={head}>Good to know</h3>
          <ul className="mt-6 grid gap-4 text-[17px] @3xl:grid-cols-2 @3xl:gap-6">
            {FACTS.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3"><Icon size={22} aria-hidden style={{ color: c.accent }} />{text}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="px-6 py-14 text-white @3xl:flex @3xl:items-end @3xl:justify-between @3xl:px-12" style={{ backgroundColor: c.ink }}>
        <div>
          <p className="text-[34px] leading-tight @3xl:text-[44px]" style={head}>{name}</p>
          <p className="mt-3 flex items-center gap-2 text-[17px] text-white/90"><MapPin size={19} aria-hidden />{place}, Uttarakhand</p>
          <p className="mt-1 text-[17px] text-white/90">Your phone number, your email</p>
        </div>
        <button type="button" data-act="Google Maps" className="mt-6 min-h-[52px] rounded-full px-7 text-[17px] font-semibold text-[#1a1408]" style={{ backgroundColor: c.accent }}>Show me the way</button>
      </footer>
    </div>
  );
}
