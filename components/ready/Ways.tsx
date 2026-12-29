/** Ways — three ways to get a website, from the cheapest to the one made only for you. */

import Link from "next/link";
import { BLUE, BODY, BUTTON, HEAD } from "@/components/shared/styles";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";

const CARD = "flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8";
const LIST = "mb-7 mt-5 space-y-3 border-t border-line pt-5 text-[17px] leading-snug text-fg";
const PRICE = "mt-3 text-[44px] font-semibold leading-none tracking-tight text-fg";

export default function Ways({ builder, ask, bigger = ["Online payment or live booking", "A customer login"] }: { builder: string; ask: string; bigger?: string[] }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      <li className={`${CARD} border-2 !border-[#2A3CE8]`}>
        <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>You make it in our builder</h3>
        <p className={PRICE} style={HEAD}>{rupees(READY.own)}</p>
        <p className="mt-2 text-[16px] text-fg-2" style={BODY}>Once. Trying it is free</p>
        <ul className={LIST} style={BODY}>
          <li>Every text, photo, price, page and colour is yours to change</li>
          <li>Download it as code and as a WordPress theme</li>
          <li>Or we host it for the first year, then {rupees(READY.ownYear)} a year</li>
          <li>Ready as soon as you are</li>
        </ul>
        <Link href={builder} className={`${BUTTON} ${BLUE} mt-auto w-full`} style={HEAD}>Start now</Link>
      </li>
      <li className={CARD}>
        <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>We fill it in for you</h3>
        <p className={PRICE} style={HEAD}>{rupees(READY.full)}</p>
        <p className="mt-2 text-[16px] text-fg-2" style={BODY}>Then {rupees(READY.fullYear)} a year from the second year</p>
        <ul className={LIST} style={BODY}>
          <li>You send photos, prices and text on WhatsApp</li>
          <li>Up to 5 pages and 40 photos</li>
          <li>Your own .in address, hosting and Google setup for the first year</li>
          <li>Ready 7 working days after we have everything</li>
        </ul>
        <Link href="/buy/ready-full-website" className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`} style={HEAD}>See everything included</Link>
      </li>
      <li className={CARD}>
        <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>Made only for you</h3>
        <p className={PRICE} style={HEAD}>{planPrice("website", 1)}</p>
        <p className="mt-2 text-[16px] text-fg-2" style={BODY}>Or a smaller one from {planPrice("website", 0)}</p>
        <ul className={LIST} style={BODY}>
          <li>A design nobody else has, up to 15 pages</li>
          {bigger.slice(0, 2).map((line) => <li key={line}>{line}, if you need it</li>)}
          <li>We help with the words, and work on your place in Google</li>
        </ul>
        <a href={ask} target="_blank" rel="noopener noreferrer" className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`} style={HEAD}>Talk to us first</a>
      </li>
    </ul>
  );
}
