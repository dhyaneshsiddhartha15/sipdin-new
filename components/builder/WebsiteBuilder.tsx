"use client";

/** Start of the builder: pick a design, type a name, or go on with a saved website. */

import { lang, t, to } from "#i18n";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, FolderOpen, Trash2 } from "lucide-react";
import { BODY, HEAD } from "@/components/shared/styles";
import { plain } from "@/lib/sites/util";
import type { Site } from "@/lib/sites/types";
import MiniSite from "./MiniSite";
import type { What } from "./server";

const Builder = dynamic(() => import("./Builder"), { ssr: false, loading: () => <div className="fixed inset-0 z-[90] grid place-items-center bg-[#eceef3] text-[18px] text-[#3c4150]">{t("Opening the builder…")}</div> });

export const DESIGN_NAMES: [string, string, string][] = [
  ["travel", "Yatra and travel", "Trip search, price planner, day plans"],
  ["stay", "Hotel and homestay", "Rooms, dates, a day at your place"],
  ["cafe", "Cafe and restaurant", "Menu with basket, orders on WhatsApp"],
  ["yoga", "Yoga school", "Courses, timetable, teachers"],
  ["gym", "Gym and fitness", "Fees by month, batches, free trial"],
  ["ngo", "NGO and shelter", "A page for each animal, UPI donations"],
  ["shop", "Shop and maker", "Products, basket, UPI payment"],
  ["clinic", "Clinic and doctor", "Doctors, prices, appointments"],
];

type Row = { id: string; name: string; design: string; when: number };

const INPUT = "h-[58px] w-full rounded-2xl border border-[#9aa1b5] bg-white px-4 text-[18px] text-[#14161c] outline-none focus:border-[#2A3CE8] focus:shadow-[0_0_0_3px_rgba(42,60,232,0.2)]";

export default function WebsiteBuilder() {
  const [site, setSite] = useState<Site | null>(null);
  const [wait, setWait] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [bad, setBad] = useState("");
  const [good, setGood] = useState("");
  const [back, setBack] = useState<What>();
  const file = useRef<HTMLInputElement>(null);

  const show = useCallback((next: Site | null, back?: What) => {
    setBack(back);
    setSite(next);
    window.history.replaceState(null, "", to(next ? `/website-builder?site=${next.id}` : "/website-builder"));
    document.documentElement.style.overflow = next ? "hidden" : "";
  }, []);
  const list = useCallback(() => { import("./store").then((s) => s.allSites()).then((all) => setRows(all.map(({ id, name, design, when }) => ({ id, name, design, when })))).catch(() => {}); }, []);

  const begin = useCallback(async (design: string, name: string, place: string) => {
    const { newSite } = await import("@/lib/sites/designs");
    (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event: "builder_start", design });
    show(newSite(design, name.slice(0, 60), place.slice(0, 40)));
  }, [show]);

  /* The address can carry a design with a name, a saved website, or the code that opens a paid one.
     Razorpay comes back with ?paid=, and the link in our messages has #open= with a website that was sent to us. */
  useEffect(() => {
    (async () => {
      const q = new URLSearchParams(window.location.search);
      const sent = /^#open=([\w-]+\.[\w-]+)$/.exec(window.location.hash)?.[1];
      const paid = q.get("paid") ?? "";
      const id = q.get("site") ?? "";
      if (sent) {
        setGood(t("Getting the website…"));
        try {
          const { getSent } = await import("./server");
          const { loadSite, saveSite, unpack } = await import("./store");
          const { text, at } = await getSent(sent);
          const name = plain((JSON.parse(text) as { site: Site }).site.biz.name);
          const mine = await loadSite((JSON.parse(text) as { site: Site }).site.id).catch(() => undefined);
          const day = new Date(at).toLocaleString(lang() === "ar" ? "ar-AE-u-nu-latn" : "en-IN", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" });
          if (mine && mine.when > at && !window.confirm(t("\"{name}\" is already on this device, with newer changes. Replace it with the copy sent on {day}?", { name, day }))) show(mine.site);
          else {
            const next = await unpack(text);
            await saveSite({ id: next.id, name, design: next.design, when: Date.now(), site: next }).catch(() => {});
            show(next);
          }
        } catch (error) {
          setBad(error instanceof Error ? error.message : t("This website could not be opened."));
        }
        setGood("");
        setWait(false);
        return list();
      }
      if (paid) {
        const { markAsked, openLock } = await import("./unlock");
        markAsked(paid);
        const hit = await (await import("./store")).loadSite(paid).catch(() => undefined);
        if (hit) show(hit.site, q.get("for") === "full" ? "full" : "own");
        else {
          window.history.replaceState(null, "", to("/website-builder"));
          setGood(t("Looking for your payment…"));
          const lock = await openLock(paid, true);
          setGood(t("{x} Now open the website on the phone or computer, and in the browser, where you made it. Press Get it online: the downloads are open there.", { x: lock.open ? t("We have your payment. Thank you.") : t("Thank you. The payment for website {paid} is on its way to us.", { paid }) }));
        }
        setWait(false);
        return list();
      }
      const code = q.get("code");
      if (id && code) {
        const { codeFits, keepCode } = await import("./unlock");
        if (await codeFits(code, id)) keepCode(id, code);
      }
      if (id) {
        const hit = await (await import("./store")).loadSite(id).catch(() => undefined);
        if (hit) show(hit.site);
        else setBad(t("This website is not on this device. Open it on the phone or computer where you made it, or open the file you saved."));
      } else if (q.get("design")) await begin(q.get("design")!, q.get("name") ?? "", q.get("place") ?? "");
      setWait(false);
      list();
    })();
    return () => { document.documentElement.style.overflow = ""; };
  }, [begin, list, show]);

  const openFile = async (f: File | undefined) => {
    if (!f) return;
    setBad("");
    try {
      const { unpack, saveSite } = await import("./store");
      const next = await unpack(await f.text());
      await saveSite({ id: next.id, name: plain(next.biz.name), design: next.design, when: Date.now(), site: next }).catch(() => {});
      show(next);
    } catch (error) {
      setBad(error instanceof SyntaxError ? t("This file could not be read. Choose the file that ends with -project.json.") : error instanceof Error ? error.message : t("This file could not be opened."));
    }
  };

  if (site) return <Builder key={site.id} start={site} back={back} onExit={() => { show(null); list(); }} />;

  return (
    <div style={BODY}>
      {rows.length > 0 && (
        <section aria-labelledby="mine" className="mb-10 rounded-3xl border border-line bg-surface p-5 md:p-7">
          <h2 id="mine" className="text-[24px] font-semibold tracking-tight text-fg" style={HEAD}>{t("Your websites on this device")}</h2>
          <ul className="mt-3">
            {rows.map((r) => (
              <li key={r.id} className="flex items-center gap-2 border-t border-line">
                <button type="button" className="flex min-h-[60px] flex-1 items-center justify-between gap-4 text-start text-[18px] font-medium text-fg" onClick={async () => { const hit = await (await import("./store")).loadSite(r.id); if (hit) show(hit.site); }}>
                  <span>{r.name}<span className="block text-[15px] font-normal text-fg-2">{t("Changed {toLocaleDateString}", { toLocaleDateString: new Date(r.when).toLocaleDateString(lang() === "ar" ? "ar-AE-u-nu-latn" : "en-IN", { day: "numeric", month: "long" }) })}</span></span>
                  <ArrowRight size={21} aria-hidden />
                </button>
                <button type="button" aria-label={t("Delete {name}", { name: r.name })} className="grid h-[48px] w-[48px] place-items-center rounded-full text-fg-2 hover:bg-surface-2" onClick={async () => { if (!window.confirm(t("Delete \"{name}\" from this device? This can't be undone.", { name: r.name }))) return; await (await import("./store")).dropSite(r.id); list(); }}><Trash2 size={20} /></button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:max-w-[820px]">
        <label className="block"><span className="mb-2 block text-[17px] font-medium text-fg">{t("Name of your business")}</span><input value={name} maxLength={60} autoComplete="organization" onChange={(e) => setName(e.target.value)} placeholder={t("Shree Yatra")} className={INPUT} /></label>
        <label className="block"><span className="mb-2 block text-[17px] font-medium text-fg">{t("City")}</span><input value={place} maxLength={40} autoComplete="address-level2" onChange={(e) => setPlace(e.target.value)} placeholder={t("Haridwar")} className={INPUT} /></label>
      </div>
      {good && <p role="status" className="mt-5 max-w-[820px] rounded-2xl border border-line bg-surface p-5 text-[18px] leading-relaxed text-fg">{good}</p>}
      {bad && <p role="alert" className="mt-4 text-[17px] text-[#b3261e] dark:text-[#ffb4ab]">{bad}</p>}
      <ul className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 md:mt-10">
        {t(DESIGN_NAMES).map(([key, title, line]) => (
          <li key={key}>
            <button type="button" disabled={wait} onClick={() => begin(key, name, place)} className="group block w-full rounded-[20px] text-start">
              <span className="block overflow-hidden rounded-[20px] shadow-[0_18px_50px_-28px_rgba(12,20,36,.55)] outline outline-1 outline-black/10 transition-transform duration-300 group-hover:-translate-y-1"><MiniSite design={key} name={name} place={place} /></span>
              <span className="mt-4 flex items-center justify-between gap-3 text-[23px] font-semibold leading-tight text-fg" style={HEAD}>{title}<ArrowRight size={22} aria-hidden className="shrink-0 text-[#2A3CE8] transition-transform group-hover:translate-x-1 dark:text-[#8CA6FF]" /></span>
              <span className="mt-1 block text-[17px] text-fg-2">{line}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="mt-9 inline-flex min-h-[52px] items-center gap-3 rounded-full border border-fg/40 px-6 text-[17px] font-semibold text-fg hover:border-fg" onClick={() => file.current?.click()}><FolderOpen size={20} aria-hidden />{" "}{t("Open a saved file")}</button>
      <input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => { openFile(e.target.files?.[0]); e.target.value = ""; }} />
    </div>
  );
}
