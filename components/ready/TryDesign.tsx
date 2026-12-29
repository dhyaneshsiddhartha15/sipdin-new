"use client";

/** TryDesign — type your name and see it on the finished website, on a phone and on a computer. */

import Link from "next/link";
import { useState } from "react";
import { BLUE, BODY, BUTTON, HEAD } from "@/components/shared/styles";
import type { DesignKey } from "@/lib/readySites";
import Design, { looksOf } from "./Design";
import { demoPath, orderChat, tidy } from "./share";

const FIELD = "mt-1.5 block min-h-[56px] w-full rounded-xl border border-fg/35 bg-surface px-4 text-[18px] text-fg outline-none placeholder:text-fg-2/80 focus:border-[#2A3CE8] focus:ring-2 focus:ring-[#2A3CE8]/30";

export default function TryDesign({ design, kind, yours }: { design: DesignKey; kind: string; yours: string }) {
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [look, setLook] = useState(0);
  const looks = looksOf(design);
  const choice = { name, place, look };
  const shown = { name: name.trim() || yours, place: place.trim() || "Rishikesh", look };
  const full = demoPath(design, choice);

  return (
    <div className="lg:grid lg:grid-cols-[330px_1fr] lg:items-start lg:gap-12">
      <form onSubmit={(event) => event.preventDefault()} style={BODY}>
        <label className="block text-[17px] font-semibold text-fg">
          Name of your business
          <input value={name} onChange={(event) => setName(tidy(event.target.value))} placeholder={yours} autoComplete="organization" enterKeyHint="done" className={FIELD} />
        </label>
        <label className="mt-4 block text-[17px] font-semibold text-fg">
          City or area
          <input value={place} onChange={(event) => setPlace(tidy(event.target.value))} placeholder="Rishikesh" autoComplete="address-level2" enterKeyHint="done" className={FIELD} />
        </label>
        <fieldset className="mt-5">
          <legend className="text-[17px] font-semibold text-fg">Colours</legend>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {looks.map((item, index) => (
              <button key={item.label} type="button" aria-pressed={look === index} onClick={() => setLook(index)} className={`flex min-h-[48px] items-center gap-2.5 rounded-full border-2 ps-2 pe-4 text-[16px] font-medium text-fg ${look === index ? "border-[#2A3CE8]" : "border-line"}`}>
                <span aria-hidden className="grid h-8 w-8 overflow-hidden rounded-full border border-black/15" style={{ background: `linear-gradient(135deg, ${item.ink} 50%, ${item.accent} 50%)` }} />
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-7 hidden flex-col gap-3 lg:flex">
          <Link href={full} className={`${BUTTON} ${BLUE}`} style={HEAD}>
            See it full size
          </Link>
          <a href={orderChat(design, kind, looks[look].label, choice)} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
            I want this website
          </a>
        </div>
      </form>

      <div className="relative mt-8 lg:mt-0">
        {/* A look, not the real page: links and buttons inside work in the full-size sample. */}
        <div inert className="relative lg:pe-[150px]">
          <div className="hidden overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_-36px_rgba(10,20,50,0.6)] lg:block">
            <div className="flex h-9 items-center gap-1.5 bg-[#E7E9F0] px-4">
              {[0, 1, 2].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full bg-[#B4B9C8]" />)}
              <span className="ms-3 truncate text-[14px] text-[#3a4050]" style={BODY}>{(name.trim() || yours).toLowerCase().replace(/[^a-z0-9]+/g, "")}.in</span>
            </div>
            <div className="h-[500px] overflow-hidden">
              <div style={{ width: 1200, zoom: 0.52 }}><Design design={design} {...shown} /></div>
            </div>
          </div>
          <div className="mx-auto h-[600px] w-[300px] overflow-hidden rounded-[40px] border-[8px] border-[#14161c] bg-white shadow-[0_30px_60px_-26px_rgba(10,20,50,0.75)] lg:absolute lg:bottom-[-36px] lg:end-0 lg:h-[470px] lg:w-[232px] lg:rounded-[32px] lg:border-[6px]">
            <div className="lg:hidden" style={{ width: 390, zoom: 0.7282 }}><Design design={design} {...shown} /></div>
            <div className="hidden lg:block" style={{ width: 390, zoom: 0.5641 }}><Design design={design} {...shown} /></div>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 lg:hidden">
          <Link href={full} className={`${BUTTON} ${BLUE}`} style={HEAD}>
            See it full size
          </Link>
          <a href={orderChat(design, kind, looks[look].label, choice)} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-fg/35 text-fg`} style={HEAD}>
            I want this website
          </a>
        </div>
      </div>
    </div>
  );
}
