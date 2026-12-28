"use client";

import { useState } from "react";
import { HEAD, MainButton } from "@/components/site/Parts";
import { EXTRAS, JOBS, PAGES, findPrice, type Answers, type Extra } from "@/lib/priceFinder";
import { whatsappUrl } from "@/lib/site";

function Choice({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-[48px] cursor-pointer rounded-full border px-5 text-[16px] font-semibold transition-colors duration-200 ${
        on ? "border-[#2a3ce8] bg-[#2a3ce8] text-white" : "border-line bg-surface text-fg-2 hover:border-fg/40 hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

const label = (list: { key: string; label: string }[], key: string) => list.find((x) => x.key === key)?.label ?? "";

/** Three questions, one price. Every figure comes from lib/websitePrices.ts. */
export default function PriceFinder() {
  const [a, setA] = useState<Answers>({ pages: "6", job: "message", extras: [] });
  const found = findPrice(a);
  const flip = (k: Extra) => setA((p) => ({ ...p, extras: p.extras.includes(k) ? p.extras.filter((x) => x !== k) : [...p.extras, k] }));
  const extras = a.extras.map((e) => label(EXTRAS, e)).join(", ");
  const chat = whatsappUrl(
    `Namaste Sidpin Digital, I checked the website price on your page.\nPages: ${label(PAGES, a.pages)}\nVisitors should: ${label(JOBS, a.job)}${extras ? `\nAlso: ${extras}` : ""}\nPrice shown: ${found.from ? "from " : ""}${found.price}\nBusiness name:\nCity:`,
  );

  return (
    <div className="grid overflow-hidden rounded-[28px] border border-line bg-surface lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-9 p-6 md:p-10">
        <fieldset>
          <legend className="text-[19px] font-semibold" style={HEAD}>How many pages?</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">{PAGES.map((p) => <Choice key={p.key} on={a.pages === p.key} onClick={() => setA({ ...a, pages: p.key })}>{p.label}</Choice>)}</div>
        </fieldset>
        <fieldset>
          <legend className="text-[19px] font-semibold" style={HEAD}>What should visitors do on it?</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">{JOBS.map((j) => <Choice key={j.key} on={a.job === j.key} onClick={() => setA({ ...a, job: j.key })}>{j.label}</Choice>)}</div>
        </fieldset>
        <fieldset>
          <legend className="text-[19px] font-semibold" style={HEAD}>Anything else?</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">{EXTRAS.map((e) => <Choice key={e.key} on={a.extras.includes(e.key)} onClick={() => flip(e.key)}>{e.label}</Choice>)}</div>
        </fieldset>
      </div>
      <div className="flex flex-col bg-[#0d1738] p-6 text-white md:p-10">
        <div aria-live="polite">
          <p className="text-[17px] text-white/80">{found.name}{found.from ? ", from" : ""}</p>
          <p className="mt-2 text-[56px] font-semibold leading-none tracking-[-0.04em] tabular-nums md:text-[68px]" style={HEAD}>{found.price}</p>
          <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-white/85">{found.why}</p>
        </div>
        <ul className="mb-9 mt-7 space-y-2.5 border-t border-white/25 pt-6 text-[16px] leading-snug">
          {found.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
        <div className="mt-auto"><MainButton href={chat} light>Send this on WhatsApp</MainButton></div>
      </div>
    </div>
  );
}
