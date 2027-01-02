"use client";

/** WhichWebsite — four short questions, one honest suggestion with its price. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { useState } from "react";
import { BLUE, BODY, BUTTON, HEAD } from "@/components/shared/styles";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";

const QUESTIONS = [
  { key: "sell", ask: "Will people pay on the website?", options: ["No", "Yes, for products", "Yes, for bookings"] },
  { key: "pages", ask: "How much do you have to show?", options: ["One page is enough", "Up to 5 pages", "More than that"] },
  { key: "found", ask: "Who should find you?", options: ["People who know my name", "New people on Google"] },
  { key: "design", ask: "Can another business have the same layout?", options: ["That's fine", "No, only mine"] },
] as const;

type Answers = Record<(typeof QUESTIONS)[number]["key"], number>;

function suggest(a: Answers) {
  if (a.sell === 1) return { name: t("Online store"), price: t("From {planPrice}", { planPrice: planPrice("ecommerce", 0) }), why: t("Products, stock, payment and shipping need a real store. Up to 50 products are in the smallest plan."), href: "/services/ecommerce-development" };
  if (a.sell === 2) return { name: t("Website with bookings"), price: planPrice("website", 2), why: t("Rooms, trips or classes with online payment need more building and more testing."), href: "/services/web-development" };
  if (a.found === 1) return { name: t("Business website, made for you"), price: planPrice("website", 1), why: t("New people find a website through many useful pages. This plan has up to 15 pages, a blog and Google setup."), href: "/services/web-development" };
  if (a.pages === 2) return { name: t("Business website, made for you"), price: planPrice("website", 1), why: t("Up to 15 pages that you can edit yourself."), href: "/services/web-development" };
  if (a.design === 1) return { name: t("Starter website, made for you"), price: planPrice("website", 0), why: t("Up to 6 pages with a design nobody else has."), href: "/services/web-development" };
  if (a.pages === 1) return { name: t("Ready-made website, filled in by us"), price: rupees(READY.full), why: t("A finished design with your name, photos and prices, and your own .in address for the first year."), href: "/website-builder" };
  return { name: t("Your own website, made in our builder"), price: rupees(READY.own), why: t("Pick a design and change every text, photo and price. You pay only when you want to take it with you."), href: "/website-builder" };
}

export default function WhichWebsite() {
  const [answers, setAnswers] = useState<Answers>({ sell: 0, pages: 0, found: 0, design: 0 });
  const plan = suggest(answers);
  const chat = buildEnquiry(t("Namaste Sidpin Digital, I used the website price guide."), { Suggested: `${plan.name}, ${plan.price}`, "My business and city": " " }).chat;
  return (
    <div className="lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-14">
      <div className="space-y-7">
        {t(QUESTIONS).map((question) => (
          <fieldset key={question.key}>
            <legend className="text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
              {question.ask}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5" style={BODY}>
              {question.options.map((option, index) => (
                <button key={option} type="button" aria-pressed={answers[question.key] === index} onClick={() => setAnswers((now) => ({ ...now, [question.key]: index }))} className={`min-h-[50px] rounded-full border-2 px-5 text-[17px] font-medium transition-colors duration-150 ${answers[question.key] === index ? "border-[#2A3CE8] bg-[#2A3CE8] text-white" : "border-line bg-surface text-fg hover:border-fg/50"}`}>
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div aria-live="polite" className="mt-9 rounded-3xl bg-[#0C1424] p-6 text-white md:p-9 lg:sticky lg:top-28 lg:mt-0">
        <p className="text-[17px] text-white/85" style={BODY}>
          {t("We suggest")}
        </p>
        <p className="mt-1 text-[25px] font-semibold leading-tight md:text-[28px]" style={HEAD}>
          {plan.name}
        </p>
        <p className="mt-4 text-[44px] font-semibold leading-none tracking-tight md:text-[54px]" style={HEAD}>
          {plan.price}
        </p>
        <p className="mt-4 text-[17px] leading-relaxed text-white/90" style={BODY}>
          {plan.why}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href={plan.href} className={`${BUTTON} ${BLUE}`} style={HEAD}>
            {t("See what you get")}
          </Link>
          <a href={chat} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-white/60 hover:border-white`} style={HEAD}>
            {t("Ask us on WhatsApp")}
          </a>
        </div>
      </div>
    </div>
  );
}
