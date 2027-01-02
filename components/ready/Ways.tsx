/** Ways — three ways to get a website, from the cheapest to the one made only for you. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { BLUE, BODY, BUTTON, HEAD } from "@/components/shared/styles";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";

const CARD = "flex flex-col rounded-3xl border border-line bg-surface p-6 md:p-8";
const LIST = "mb-7 mt-5 space-y-3 border-t border-line pt-5 text-[17px] leading-snug text-fg";
const PRICE = "mt-3 text-[44px] font-semibold leading-none tracking-tight text-fg";

export default function Ways({ builder, ask, bigger = [t("Online payment or live booking"), t("A customer login")] }: { builder: string; ask: string; bigger?: string[] }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      <li className={`${CARD} border-2 !border-[#2A3CE8]`}>
        <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>{t("You make it in our builder")}</h3>
        <p className={PRICE} style={HEAD}>{rupees(READY.own)}</p>
        <p className="mt-2 text-[16px] text-fg-2" style={BODY}>{t("Once. Trying it is free")}</p>
        <ul className={LIST} style={BODY}>
          <li>{t("Every text, photo, price, page and colour is yours to change")}</li>
          <li>{t("Download it as code and as a WordPress theme")}</li>
          <li>{t("Or we host it for the first year, then {rupees} a year", { rupees: rupees(READY.ownYear) })}</li>
          <li>{t("Ready as soon as you are")}</li>
        </ul>
        <Link href={builder} className={`${BUTTON} ${BLUE} mt-auto w-full`} style={HEAD}>{t("Start now")}</Link>
      </li>
      <li className={CARD}>
        <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>{t("We fill it in for you")}</h3>
        <p className={PRICE} style={HEAD}>{rupees(READY.full)}</p>
        <p className="mt-2 text-[16px] text-fg-2" style={BODY}>{t("Then {rupees} a year from the second year", { rupees: rupees(READY.fullYear) })}</p>
        <ul className={LIST} style={BODY}>
          <li>{t("You send photos, prices and text on WhatsApp")}</li>
          <li>{t("Up to 5 pages and 40 photos")}</li>
          <li>{t("Your own .in address, hosting and Google setup for the first year")}</li>
          <li>{t("Ready 7 working days after we have everything")}</li>
        </ul>
        <Link href="/buy/ready-full-website" className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`} style={HEAD}>{t("See everything included")}</Link>
      </li>
      <li className={CARD}>
        <h3 className="text-[19px] font-semibold text-fg" style={HEAD}>{t("Made only for you")}</h3>
        <p className={PRICE} style={HEAD}>{planPrice("website", 1)}</p>
        <p className="mt-2 text-[16px] text-fg-2" style={BODY}>{t("Or a smaller one from {planPrice}", { planPrice: planPrice("website", 0) })}</p>
        <ul className={LIST} style={BODY}>
          <li>{t("A design nobody else has, up to 15 pages")}</li>
          {bigger.slice(0, 2).map((line) => <li key={line}>{t("{line}, if you need it", { line })}</li>)}
          <li>{t("We help with the words, and work on your place in Google")}</li>
        </ul>
        <a href={ask} target="_blank" rel="noopener noreferrer" className={`${BUTTON} mt-auto w-full border border-fg/40 text-fg hover:border-fg`} style={HEAD}>{t("Talk to us first")}</a>
      </li>
    </ul>
  );
}
