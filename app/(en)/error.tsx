"use client";

import { t, to } from "#i18n";
import { useEffect } from "react";
import FinalStep from "@/components/shared/FinalStep";
import { BLUE, BODY, BUTTON, H1, HEAD, WRAP } from "@/components/shared/styles";

export default function PageError({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="flex-1 bg-bg py-[88px] md:py-[136px]">
      <div className={WRAP}>
        <h1 className={`${H1} max-w-[760px] text-fg`} style={HEAD}>
          {t("This page didn't load properly")}
        </h1>
        <p className="mt-4 text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
          {t("The fault is ours, not yours. Try again, or go back to the home page.")}
        </p>
        <div className="mb-12 mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => unstable_retry()} className={`${BUTTON} ${BLUE}`} style={HEAD}>
            {t("Try again")}
          </button>
          {/* A full reload on purpose: it also clears whatever went wrong. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href={to("/")} className={`${BUTTON} border border-fg/35 text-fg hover:border-fg`} style={HEAD}>
            {t("Home page")}
          </a>
        </div>
        <FinalStep title={t("Need us now?")} text={t("We can help you on WhatsApp or on the phone.")} />
      </div>
    </main>
  );
}
