"use client";

/**
 * GoogleCheck — the visitor tests their own business on Google. Replaces "Be #1 on Google".
 * We must never promise a position on Google, here or anywhere else.
 */

import { t } from "#i18n";
import { useState } from "react";
import { Search } from "lucide-react";
import { buildEnquiry } from "@/lib/enquiry";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const EXAMPLES = ["yoga school in Rishikesh", "cafe in Tapovan", "hotel near the Ganga", "rafting in Rishikesh"];

export default function GoogleCheck() {
  const [query, setQuery] = useState(t(EXAMPLES)[0]);
  const words = query.trim();
  const chat = buildEnquiry(t("Hello Sidpin Digital, please check my business on Google.\nCustomers search for: {words}\nMy business name: ", { words }), {}).chat;

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (words) window.open(`https://www.google.com/search?q=${encodeURIComponent(words)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section aria-labelledby="google-title" className="w-full border-t border-line bg-surface py-[56px] md:py-[104px]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-[20px] md:px-[40px] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="google-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[50px]" style={HEAD}>
            {t("Does your business come up on Google?")}
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
            {t("Type what your customer would type. Then look for your name.")}
          </p>

          <form onSubmit={search} className="mt-7">
            <label htmlFor="google-words" className="block text-[16px] font-semibold text-fg" style={HEAD}>
              {t("Your customer searches for")}
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <span className="relative flex-1">
                <Search size={20} aria-hidden className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-fg-3" />
                <input
                  id="google-words"
                  type="search"
                  required
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="min-h-[56px] w-full rounded-full border border-fg/30 bg-bg ps-12 pe-4 text-[17px] text-fg outline-none transition-colors hover:border-fg/60 focus-visible:border-[#2A3CE8] focus-visible:ring-2 focus-visible:ring-[#2A3CE8]/40"
                  style={BODY}
                />
              </span>
              <button type="submit" className="min-h-[56px] cursor-pointer rounded-full bg-[#2A3CE8] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#1F2DB8]" style={HEAD}>
                {t("Look on Google")}
              </button>
            </div>
          </form>
          <div className="mt-3 flex flex-wrap gap-2">
            {t(EXAMPLES).slice(1).map((example) => (
              <button key={example} type="button" onClick={() => setQuery(example)} className="min-h-[44px] cursor-pointer rounded-full border border-line px-4 text-[15px] text-fg transition-colors duration-200 hover:border-fg/60" style={BODY}>
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#EEF1FF] p-6 md:p-9 dark:bg-[#121A38]">
          <h3 className="text-[25px] font-semibold leading-tight tracking-tight text-fg md:text-[30px]" style={HEAD}>
            {t("Not there, or too far down?")}
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
            {t("Send us your business name. We look at your Google listing and website for free, and tell you what is missing.")}
          </p>
          <a href={chat} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-fg px-8 text-center text-[17px] font-semibold text-surface transition-opacity duration-200 hover:opacity-90 sm:w-auto dark:text-black" style={HEAD}>
            {t("Check my business")}
          </a>
          <p className="mt-5 border-t border-fg/15 pt-4 text-[15px] leading-relaxed text-fg-2" style={BODY}>
            {t("Nobody can promise you the first place on Google. We fix what holds you back and show you the results.")}
          </p>
        </div>
      </div>
    </section>
  );
}
