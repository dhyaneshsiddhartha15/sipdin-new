"use client";

import { useState, useSyncExternalStore } from "react";
import { HEAD } from "@/components/site/Parts";
import { APP_PRICE, CUSTOM_CRM_PRICE, STORE_PRICE, WEBSITE_PLANS, type Market } from "@/lib/websitePrices";

const GULF_ZONES = ["Asia/Dubai", "Asia/Qatar", "Asia/Riyadh", "Asia/Kuwait", "Asia/Bahrain", "Asia/Muscat"];
const never = () => () => {};
const deviceIsInGulf = () => GULF_ZONES.includes(Intl.DateTimeFormat().resolvedOptions().timeZone);

const MARKETS: { key: Market; label: string }[] = [
  { key: "india", label: "India" },
  { key: "gulf", label: "Dubai and Qatar" },
];

/** Website prices in rupees or dirhams. `only` fixes the page to one market. */
export default function WebsitePrices({ only }: { only?: Market }) {
  const inGulf = useSyncExternalStore(never, deviceIsInGulf, () => false);
  const [chosen, setChosen] = useState<Market | null>(null);
  const market: Market = only ?? chosen ?? (inGulf ? "gulf" : "india");

  return (
    <div>
      {!only && (
        <div role="group" aria-label="Show prices for" className="mb-8 inline-flex rounded-full border border-line bg-surface p-1">
          {MARKETS.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={market === m.key}
              onClick={() => setChosen(m.key)}
              className={`min-h-[44px] cursor-pointer rounded-full px-5 text-[16px] font-semibold transition-colors duration-200 ${
                market === m.key ? "bg-[#2a3ce8] text-white" : "text-fg-2 hover:text-fg"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-3">
        {WEBSITE_PLANS.map((p) => (
          <div key={p.name} className="flex flex-col rounded-3xl border border-line bg-surface p-7">
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]" style={HEAD}>{p.name}</h3>
            <p className="mt-1 text-[16px] leading-snug text-fg-2 md:min-h-[44px]">{p.forWhom}</p>
            <p className="mt-6 h-6 text-[16px] text-fg-2">{p.from ? "From" : ""}</p>
            <p className="whitespace-nowrap text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums lg:text-[42px]" style={HEAD}>
              {p.price[market]}
            </p>
            <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[16px] leading-snug">
              {p.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-7 max-w-[64ch] text-[16px] leading-relaxed text-fg-2">
        One-time prices. Online stores start at <span className="font-semibold text-fg">{STORE_PRICE[market]}</span>, mobile apps at <span className="font-semibold text-fg">{APP_PRICE[market]}</span> and a CRM built only for you at <span className="font-semibold text-fg">{CUSTOM_CRM_PRICE[market]}</span>.
        {market === "gulf" && " For Qatar we can write the quote in Qatari riyals."}
      </p>
    </div>
  );
}
