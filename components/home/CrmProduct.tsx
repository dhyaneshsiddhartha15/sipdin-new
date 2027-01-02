"use client";

/**
 * CrmProduct — sells one thing a visitor can understand, see and try: Sidpin CRM.
 *
 * Replaces the "AI Solutions & Managed Cloud" section. The screens are the real app
 * with example data (from the Sidpin CRM project). Prices and plan limits repeat
 * sidpin.com/pricing, so change them here when they change there.
 */

import { t } from "#i18n";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AlarmClock, LayoutGrid, ReceiptText } from "lucide-react";
import { buildEnquiry } from "@/lib/enquiry";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const SIGN_UP = "https://sidpin.com/signup?plan=free";
const PRICES = "https://sidpin.com/pricing";

const SCREENS = [
  { key: "yoga", label: "Yoga school", shows: "Batches, students and pending fees" },
  { key: "hotel", label: "Hotel", shows: "Rooms tonight, arrivals and revenue" },
  { key: "cafe", label: "Cafe", shows: "Tables, running orders and today's sales" },
  { key: "tours", label: "Tours", shows: "Departures, seats and money to collect" },
  { key: "gym", label: "Gym", shows: "Check-ins, renewals and fees due" },
  { key: "ecommerce", label: "Online store", shows: "Orders, what to ship and cash on delivery" },
  { key: "realestate", label: "Real estate", shows: "Listings, viewings and commission" },
  { key: "b2b", label: "Wholesale", shows: "Deals, dispatch and payments due" },
];

const REASONS = [
  { icon: AlarmClock, title: "It reminds you", text: "Open the app and see who needs a reply today and who still has to pay." },
  { icon: LayoutGrid, title: "It knows your work", text: "A hotel sees rooms, a yoga school sees batches, a cafe sees tables." },
  { icon: ReceiptText, title: "It makes the bill", text: "A booking or an order becomes a bill without typing it again." },
];

const demo = () => buildEnquiry(t("Hello Sidpin Digital, I would like to see Sidpin CRM for my business.\nMy business: "), {}).chat;

export default function CrmProduct() {
  const [active, setActive] = useState(0);
  const screen = t(SCREENS)[active];

  // Load every screen shortly before the section is reached, so tapping a business is instant.
  const phone = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!phone.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        watcher.disconnect();
      },
      { rootMargin: "700px" },
    );
    watcher.observe(phone.current);
    return () => watcher.disconnect();
  }, []);

  // On a weak connection a picture can fail once. Then ask for the original file instead.
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <section aria-labelledby="crm-title" className="w-full overflow-hidden bg-[#2A3CE8] py-[60px] text-white md:py-[104px]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-[20px] md:px-[40px] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="crm-title" className="text-balance text-[34px] font-semibold leading-[1.1] tracking-tight md:text-[54px]" style={HEAD}>
            {t("Did you forget to reply to a customer today?")}
          </h2>
          <p className="mt-4 max-w-[560px] text-[18px] leading-relaxed text-white md:text-[20px]" style={BODY}>
            {t("Sidpin CRM is our own app for small businesses. Enquiries, bookings, bills and follow-ups stay in one place, on your phone.")}
          </p>

          <ul className="mt-8 space-y-5">
            {t(REASONS).map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#2A3CE8]">
                  <Icon size={22} strokeWidth={1.9} aria-hidden />
                </span>
                <span>
                  <span className="block text-[19px] font-semibold leading-tight" style={HEAD}>
                    {title}
                  </span>
                  <span className="mt-1 block text-[16px] leading-relaxed text-white/90" style={BODY}>
                    {text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* The real app, for the visitor's own kind of business */}
        <div className="lg:row-span-2">
          <p id="crm-pick" className="text-[17px] font-semibold lg:text-center" style={HEAD}>
            {t("See it for your business")}
          </p>
          <div role="group" aria-labelledby="crm-pick" className="mt-3 flex flex-wrap gap-2 lg:justify-center">
            {t(SCREENS).map((s, i) => (
              <button
                key={s.key}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-4 text-[15px] font-semibold transition-colors duration-200 ${
                  i === active ? "border-white bg-white text-[#1A1F4D]" : "border-white/50 text-white hover:border-white"
                }`}
                style={HEAD}
              >
                {s.label}
              </button>
            ))}
          </div>
          <figure className="mt-6">
            <div ref={phone} className="mx-auto w-[256px] rounded-[40px] bg-[#0B0F2E] p-[9px] md:w-[288px]">
              <div className="relative aspect-[640/1312] overflow-hidden rounded-[32px] bg-[#F1F0E4]">
                {t(SCREENS).map((s, i) => {
                  const on = i === active;
                  if (!on && !near) return null;
                  return (
                    <Image
                      key={s.key}
                      src={`/crm/app/${s.key}.webp`}
                      alt={on ? t("Sidpin CRM on a phone for this business: {label}. It shows {shows}.", { label: s.label, shows: s.shows.toLowerCase() }) : ""}
                      aria-hidden={!on}
                      fill
                      sizes="288px"
                      loading={near ? "eager" : "lazy"}
                      unoptimized={failed[s.key]}
                      onError={() => setFailed((f) => (f[s.key] ? f : { ...f, [s.key]: true }))}
                      className={on ? "" : "invisible"}
                    />
                  );
                })}
              </div>
            </div>
            <figcaption className="mt-4 text-center text-[16px] leading-snug" style={BODY} aria-live="polite">
              <span className="block font-semibold">{screen.shows}</span>
              <span className="mt-1 block text-[14px] text-white/85">{t("The real app, with example names and amounts.")}</span>
            </figcaption>
          </figure>
        </div>

        <div className="rounded-3xl bg-white p-6 text-[#14183A] md:p-8">
          <p className="text-[30px] font-semibold leading-tight tracking-tight md:text-[36px]" style={HEAD}>
            {t("Free to start")}
          </p>
          <p className="mt-2 text-[17px] leading-relaxed text-[#3D4263]" style={BODY}>
            {t("One login and 250 customers, with no card and no time limit. When your team grows, plans start at ₹999 a month.")}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SIGN_UP}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full bg-[#2A3CE8] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#1F2DB8]"
              style={HEAD}
            >
              {t("Start free")}
            </a>
            <a
              href={demo()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#14183A]/30 px-5 text-center text-[17px] font-semibold text-[#14183A] transition-colors duration-200 hover:border-[#14183A]"
              style={HEAD}
            >
              {t("Show me on WhatsApp")}
            </a>
          </div>
          <a href={PRICES} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#2A3CE8] underline underline-offset-4" style={BODY}>
            {t("See all plans")}
          </a>
        </div>
      </div>
    </section>
  );
}
