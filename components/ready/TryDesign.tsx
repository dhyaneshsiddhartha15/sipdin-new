"use client";

/** TryDesign — type your name and see it on the finished website, on a computer and on a phone. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { useState } from "react";
import MiniSite from "@/components/builder/MiniSite";
import { BLUE, BODY, BUTTON, HEAD } from "@/components/shared/styles";
import type { DesignKey } from "@/lib/readySites";
import { builderPath, samplePath, tidy } from "./share";

const FIELD = "mt-1.5 block min-h-[56px] w-full rounded-xl border border-fg/35 bg-surface px-4 text-[18px] text-fg outline-none placeholder:text-fg-2/80 focus:border-[#2A3CE8] focus:ring-2 focus:ring-[#2A3CE8]/30";

export default function TryDesign({ design, yours }: { design: DesignKey; yours: string }) {
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const shown = name.trim() || yours;
  const buttons = (
    <>
      <Link href={samplePath(design, name || yours, place)} className={`${BUTTON} ${BLUE}`} style={HEAD}>{t("Open the whole website")}</Link>
      <Link href={builderPath(design, name || yours, place)} className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>{t("Change it and make it yours")}</Link>
    </>
  );
  return (
    <div className="lg:grid lg:grid-cols-[320px_1fr] lg:items-start lg:gap-12">
      <form onSubmit={(event) => event.preventDefault()} style={BODY}>
        <label className="block text-[17px] font-semibold text-fg">{t("Name of your business")}
          <input value={name} onChange={(event) => setName(tidy(event.target.value))} placeholder={yours} autoComplete="organization" enterKeyHint="done" className={FIELD} />
        </label>
        <label className="mt-4 block text-[17px] font-semibold text-fg">{t("City")}
          <input value={place} onChange={(event) => setPlace(tidy(event.target.value))} placeholder={t("Rishikesh")} autoComplete="address-level2" enterKeyHint="done" className={FIELD} />
        </label>
        <div className="mt-7 hidden flex-col gap-3 lg:flex">{buttons}</div>
        <p className="mt-4 hidden text-[16px] leading-relaxed text-fg-2 lg:block">{t("Free to try. No sign-up.")}</p>
      </form>

      <div className="relative mt-8 pb-[70px] sm:pe-[120px] lg:mt-0 lg:pb-[40px] lg:pe-[130px]">
        <Link href={samplePath(design, name || yours, place)} aria-label={t("Open the sample website of {shown}", { shown })} className="block overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_-36px_rgba(10,20,50,0.6)]">
          <span className="flex h-9 items-center gap-1.5 bg-[#E7E9F0] px-4">
            {[0, 1, 2].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full bg-[#B4B9C8]" />)}
            <span className="ms-3 truncate text-[14px] text-[#3a4050]" style={BODY}>{t("{x}.in", { x: shown.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourbusiness" })}</span>
          </span>
          <MiniSite design={design} name={shown} place={place} ratio={0.62} />
        </Link>
        <div className="absolute bottom-0 end-3 w-[136px] overflow-hidden rounded-[24px] border-[5px] border-[#14161c] bg-white shadow-[0_30px_60px_-26px_rgba(10,20,50,0.75)] sm:end-0 sm:w-[190px] sm:rounded-[32px] sm:border-[6px] lg:w-[210px]">
          <MiniSite design={design} name={shown} place={place} ratio={2.05} phone />
        </div>
      </div>
      <div className="mt-7 flex flex-col gap-3 lg:hidden">{buttons}</div>
    </div>
  );
}
