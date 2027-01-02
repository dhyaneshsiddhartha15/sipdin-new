"use client";

import { t } from "#i18n";
import { useState } from "react";

const FEE = 18000;
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Simple sum: how many extra installations cover the monthly cost. */
export default function BreakEven() {
  const [profit, setProfit] = useState("20000");
  const [daily, setDaily] = useState("500");
  const p = Number(profit);
  const d = Number(daily);
  const total = FEE + Math.max(0, d || 0) * 30;
  const jobs = p > 0 ? Math.ceil(total / p) : null;
  const field = "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-[18px] text-fg outline-none focus-visible:ring-2 focus-visible:ring-brand";

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
          {t("Check if it makes sense for you")}
        </h2>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-fg-2">
          {t("Put in your own numbers. If you cannot see yourself closing this many extra jobs a month, do not buy this yet.")}
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <label className="text-[15px] font-medium">
            {t("Your profit on one installation (₹)")}
            <input className={field} type="number" min="0" inputMode="numeric" value={profit} onChange={(e) => setProfit(e.target.value)} />
          </label>
          <label className="text-[15px] font-medium">
            {t("Ad spend per day (₹)")}
            <input className={field} type="number" min="0" inputMode="numeric" value={daily} onChange={(e) => setDaily(e.target.value)} />
          </label>
        </div>
        <p className="mt-3 text-[14px] text-fg-2">{t("₹20,000 is only an example. Use your real figure.")}</p>
      </div>
      <div className="self-center" aria-live="polite">
        <p className="text-[18px] text-fg-2">{t("Total cost each month: {inr}", { inr: inr(total) })}</p>
        <p className="mt-2 text-[40px] font-semibold leading-tight tracking-tight md:text-[52px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
          {jobs === null ? t("Enter your profit per job") : jobs === 1 ? t("1 extra job a month to break even") : t("{jobs} extra jobs a month to break even", { jobs })}
        </p>
      </div>
    </div>
  );
}
