import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { GULF_PRICE, MONTHLY_INCLUDES, MONTHLY_PRICE, START_INCLUDES, START_PRICE } from "@/lib/offer";
import { H2, HEAD, WRAP } from "./Parts";

function Offer({ title, price, note, items }: { title: string; price: string; note: string; items: string[] }) {
  return (
    <div className="border-t border-white/25 pt-7">
      <h3 className="text-[22px] font-semibold" style={HEAD}>{title}</h3>
      <p className="mt-3 text-[52px] font-semibold leading-none tracking-[-0.04em] md:text-[76px]" style={HEAD}>{price}</p>
      <p className="mt-3 text-[17px] text-white/85">{note}</p>
      <ul className="mt-7 space-y-3.5">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-[18px] leading-snug"><Check size={20} aria-hidden className="mt-0.5 shrink-0" />{i}</li>
        ))}
      </ul>
    </div>
  );
}

/** The way every wellness or travel brand starts. Used on the homepage, pricing and industry pages. */
export default function OfferBand({ title = "Start once. Grow every month.", children }: { title?: string; children?: ReactNode }) {
  return (
    <section className="bg-[#2a3ce8] text-white" aria-labelledby="start">
      <div className={`${WRAP} py-20 md:py-32`}>
        <h2 id="start" className={`${H2} max-w-[14ch] md:!text-[72px] md:!leading-[1]`} style={HEAD}>{title}</h2>
        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-2 lg:gap-20">
          <Offer title="To start" price={START_PRICE} note="From this price, paid once" items={START_INCLUDES} />
          <Offer title="Every month" price={MONTHLY_PRICE} note="A month, plus your ad budget" items={MONTHLY_INCLUDES} />
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-white/25 pt-8">
          <p className="max-w-[54ch] text-[18px] leading-relaxed">For brands in Dubai and Qatar, a full project like this starts from {GULF_PRICE}. You get one fixed price in writing before any work begins.</p>
          {children}
        </div>
      </div>
    </section>
  );
}
