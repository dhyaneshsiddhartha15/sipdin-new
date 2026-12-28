/** ServiceAppDevPricing — app prices on the app service page. Prices come from lib/servicePrices.ts. */

import Link from "next/link";
import { Check } from "lucide-react";
import WhyThisPrice from "@/components/pricing/WhyThisPrice";
import { planPrice } from "@/lib/servicePrices";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const PLANS = [
  { name: "Launch", text: "Your first app, to test the idea with real customers.", time: "Ready in 6–8 weeks", points: ["20+ custom screens", "Android or cross-platform app", "Login, admin dashboard and cloud database", "Help with putting it on the Play Store"] },
  { name: "Growth", text: "A full app with payments and chat, for a growing business.", time: "Ready in 3–4 months", points: ["40+ custom screens", "Android and iPhone", "Payments, live chat, maps and notifications", "We put it on the App Store and Play Store"] },
  { name: "Enterprise", text: "A large app with AI, live video and more.", time: "Dates agreed with you", points: ["Unlimited custom screens", "AI assistant, live video and calls", "Marketplace, wallet, subscriptions or courses", "A specialist who helps your team start"] },
] as const;

export default function ServiceAppDevPricing() {
  return (
    <section dir="ltr" lang="en" aria-labelledby="app-prices" className="bg-surface-2/40 px-[20px] py-[64px] md:px-[40px] md:py-[96px]">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="app-prices" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[50px]" style={HEAD}>
          What a mobile app costs
        </h2>
        <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
          One payment for the whole project, not monthly. You get the exact price in writing before any work starts.
        </p>

        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <div key={plan.name} className="flex flex-col rounded-2xl border border-line bg-surface p-6 md:p-7">
              <h3 className="text-[20px] font-semibold text-fg" style={HEAD}>
                {plan.name}
              </h3>
              <p className="mt-3 text-[32px] font-semibold leading-none tracking-tight text-fg md:text-[36px]" style={HEAD}>
                {planPrice("app", i as 0 | 1 | 2)}
              </p>
              <p className="mt-3 text-[16px] leading-snug text-fg-2" style={BODY}>
                {plan.text}
              </p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {[...plan.points, plan.time].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[16px] leading-snug text-fg" style={BODY}>
                    <Check size={18} aria-hidden className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <WhyThisPrice service="app" />
        </div>
        <Link href="/contact" className="mt-7 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-[#2A3CE8] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#1F2DB8] sm:w-auto" style={HEAD}>
          Tell us about your app
        </Link>
      </div>
    </section>
  );
}
