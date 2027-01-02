"use client";

/** Sample — a whole finished website with the name from the link. Every page and every function can be tried. */

import { t } from "#i18n";
import Link from "@/i18n/Link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { framePhoto } from "@/components/builder/edit";
import { getSample, type DesignKey } from "@/lib/readySites";
import { newSite } from "@/lib/sites/designs";
import { frame } from "@/lib/sites/frame";
import { drawSheet, pageData, siteCss } from "@/lib/sites/page";
import { builderPath, tidy } from "./share";

export default function Sample({ design }: { design: DesignKey }) {
  const query = useSearchParams();
  const sample = t(getSample(design)!);
  const name = tidy(query.get("name") ?? "").trim();
  const place = tidy(query.get("place") ?? "").trim();
  const site = useMemo(() => newSite(design, name || sample.yours, place), [design, name, place, sample.yours]);
  const box = useRef<HTMLIFrameElement>(null);
  const font = site.theme.font;
  const [slug, setSlug] = useState("home");
  const [ready, setReady] = useState(false);
  const find = useRef<object | undefined>(undefined);
  /* The window opens only when this page already listens to it. */
  const [here, setHere] = useState(false);
  const doc = useMemo(() => (here ? frame(false, font, `${location.origin}/fonts/sites/`) : ""), [font, here]);

  useEffect(() => {
    const hear = (event: MessageEvent) => {
      if (event.source !== box.current?.contentWindow) return;
      const m = (event.data ?? {}) as { site?: string; to?: string; find?: object };
      if (m.site === "ready") setReady(true);
      if (m.site === "go" && m.to) {
        find.current = m.find;
        setSlug(m.to);
        window.history.pushState({ slug: m.to }, "");
      }
    };
    const back = (event: PopStateEvent) => setSlug((event.state as { slug?: string } | null)?.slug ?? "home");
    window.addEventListener("message", hear);
    window.addEventListener("popstate", back);
    document.documentElement.classList.add("builder-open");
    setHere(true);
    return () => { document.documentElement.classList.remove("builder-open"); window.removeEventListener("message", hear); window.removeEventListener("popstate", back); };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const page = drawSheet(site, slug, "view", framePhoto) ?? drawSheet(site, "home", "view", framePhoto)!;
    box.current?.contentWindow?.postMessage({ type: "doc", keep: false, lang: site.lang, cls: page.bodyClass, css: siteCss(site, `${location.origin}/fonts/sites/`).join(""), html: `${page.body}<script id="site-data" type="application/json">${pageData({ site, mode: "view", page: slug, img: framePhoto, at: "" })}</script>`, find: find.current }, "*");
    find.current = undefined;
  }, [ready, site, slug]);

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-white">
      {!ready && <p className="absolute inset-x-0 top-[40%] text-center text-[18px] text-[#3c4150]">{t("Opening the sample…")}</p>}
      {here ? <iframe ref={box} title={t("Sample website: {x}", { x: name || sample.yours })} sandbox="allow-scripts allow-popups allow-forms allow-modals allow-popups-to-escape-sandbox" srcDoc={doc} className="min-h-0 w-full flex-1 border-0" /> : <div className="flex-1" />}
      <div className="border-t border-black/10 bg-white text-[#0A0F24]" style={{ fontFamily: "Inter, sans-serif" }}>
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-2.5 md:px-8">
          <Link href={sample.path} className="inline-flex min-h-[50px] items-center text-[16px] font-semibold underline underline-offset-4">{t("Back")}<span className="hidden sm:inline">{" "}{t("to prices")}</span></Link>
          <p className="hidden text-[16px] md:block">{t("A sample by Sidpin Digital. The text and prices are invented.")}</p>
          <Link href={builderPath(design, name || sample.yours, place)} className="inline-flex min-h-[50px] items-center rounded-full bg-[#2A3CE8] px-6 text-[16px] font-semibold text-white">{t("Make it yours")}</Link>
        </div>
      </div>
    </div>
  );
}
