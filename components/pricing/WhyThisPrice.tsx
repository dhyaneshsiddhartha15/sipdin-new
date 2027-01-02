/** WhyThisPrice — says plainly why an app or a custom CRM costs what it does, and when not to buy one. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { PRICE_REASONS, type PricedService } from "@/lib/servicePrices";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

export default function WhyThisPrice({ service, dark = false }: { service: PricedService; dark?: boolean }) {
  const reason = t(PRICE_REASONS)[service];
  if (!reason) return null;
  const line = dark ? "border-white/20" : "border-line";
  const soft = dark ? "text-white/85" : "text-fg-2";
  const link = "flex min-h-[44px] w-fit items-center font-semibold underline underline-offset-4";
  return (
    <div className={`rounded-2xl border p-5 text-start md:p-7 ${line} ${dark ? "bg-[#0c0918] text-white" : "bg-surface text-fg"}`}>
      <h3 className="text-[21px] font-semibold leading-tight md:text-[24px]" style={HEAD}>
        {reason.title}
      </h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3 md:gap-7">
        {reason.points.map((point) => (
          <li key={point} className={`border-t pt-3 text-[16px] leading-relaxed ${line} ${soft}`} style={BODY}>
            {point}
          </li>
        ))}
      </ul>
      <div className={`mt-5 border-t pt-3 text-[16px] leading-relaxed ${line} ${soft}`} style={BODY}>
        {reason.instead.text}
        {reason.instead.href.startsWith("/") ? (
          <Link href={reason.instead.href} className={`${link} ${dark ? "text-white" : "text-fg"}`}>
            {reason.instead.link}
          </Link>
        ) : (
          <a href={reason.instead.href} target="_blank" rel="noopener noreferrer" className={`${link} ${dark ? "text-white" : "text-fg"}`}>
            {reason.instead.link}
          </a>
        )}
      </div>
    </div>
  );
}
