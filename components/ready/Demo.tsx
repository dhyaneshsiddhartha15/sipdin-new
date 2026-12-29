"use client";

/** Demo — the full-size sample. The name, place and colours come from the link, so it can be sent to a customer. */

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getNiche, type DesignKey } from "@/lib/readySites";
import Design, { looksOf } from "./Design";
import { orderChat, tidy } from "./share";

export default function Demo({ design }: { design: DesignKey }) {
  const query = useSearchParams();
  const niche = getNiche(design)!;
  const looks = looksOf(design);
  const name = tidy(query.get("name") ?? "");
  const place = tidy(query.get("place") ?? "");
  const wanted = Number(query.get("look"));
  const look = looks[wanted] ? wanted : 0;
  const [note, setNote] = useState("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onTap = (event: React.MouseEvent) => {
    const button = (event.target as Element).closest<HTMLElement>("[data-act]");
    if (!button) return;
    const act = button.dataset.act;
    setNote(act === "Google Maps" ? "Sample. On your website this opens Google Maps at your door." : act === "phone" ? "Sample. On your website this calls you." : "Sample. On your website this opens your WhatsApp.");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNote(""), 3200);
  };

  return (
    <div data-demo className="font-['Inter']">
      <div onClick={onTap} className="pb-[84px]">
        <Design design={design} name={name.trim() || niche.yours} place={place.trim() || "Rishikesh"} look={look} />
        <p className="px-5 py-5 text-center text-[15px] text-fg-2">Sample photos from Unsplash. Yours go in their place.</p>
      </div>
      <p role="status" className={`pointer-events-none fixed inset-x-4 bottom-[96px] z-[80] mx-auto w-fit max-w-[440px] rounded-2xl bg-[#0A0F24] px-5 py-3 text-center text-[16px] font-medium text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] transition-opacity duration-200 ${note ? "opacity-100" : "opacity-0"}`}>
        {note}
      </p>
      <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-black/10 bg-white text-[#0A0F24]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 md:px-8">
          <Link href={niche.path} className="inline-flex min-h-[52px] items-center text-[16px] font-semibold underline underline-offset-4">
            Back<span className="hidden sm:inline">&nbsp;to colours and prices</span>
          </Link>
          <p className="hidden text-[16px] md:block">A sample by Sidpin Digital</p>
          <a href={orderChat(design, niche.name, looks[look].label, { name, place, look })} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center rounded-full bg-[#2A3CE8] px-6 text-[16px] font-semibold text-white">
            I want this website
          </a>
        </div>
      </div>
    </div>
  );
}
