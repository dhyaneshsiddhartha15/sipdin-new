"use client";

/** Choosing a photo: from the phone or computer, or from free photos. Also what stays visible when it is cut. */

import { lang, rich, t } from "#i18n";
import { useMemo, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { inThisLanguage } from "@/lib/sites/arabic";
import { PHOTO_LIBRARY } from "@/lib/sites/photos";
import type { Img, Site } from "@/lib/sites/types";
import { thumb } from "./edit";
import { INPUT, MAINB, QUIET, Text } from "./Fields";
import { addPhoto, prepare, usedPhotos } from "./store";
import Window from "./Window";

const SPOTS = ["0% 0%", "50% 0%", "100% 0%", "0% 50%", "50% 50%", "100% 50%", "0% 100%", "50% 100%", "100% 100%"];
const SPOT_NAMES = ["top left", "top", "top right", "left", "middle", "right", "bottom left", "bottom", "bottom right"];

export default function Photos({ site, now, onPick, onClose }: { site: Site; now: Img | undefined; onPick: (img: Img) => void; onClose: () => void }) {
  const [img, setImg] = useState<Img>(now ?? { src: "" });
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState("");
  const [find, setFind] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const mine = useMemo(() => usedPhotos(site), [site]);
  const words = find.toLowerCase().split(/\s+/).filter(Boolean);
  const free = inThisLanguage(PHOTO_LIBRARY).filter((p) => words.every((w) => p.alt?.toLowerCase().includes(w)));

  const choose = (next: Img) => { setImg(next); onPick(next); };

  const upload = async (files: FileList | File[] | null) => {
    const file = files?.[0];
    if (!file) return;
    setBad("");
    if (!/^image\//.test(file.type) && !/\.(heic|heif)$/i.test(file.name)) return setBad(t("This is not a photo. Choose a JPG, PNG or WebP file."));
    setBusy(true);
    try {
      choose({ src: `up:${await addPhoto(await prepare(file))}`, alt: "" });
    } catch {
      setBad(t("This photo could not be opened. If it is a HEIC file from an iPhone, save it as JPG first."));
    }
    setBusy(false);
  };

  const tile = (p: Img) => (
    <li key={p.src}>
      <button type="button" aria-label={p.alt || t("Your photo")} aria-pressed={img.src === p.src} onClick={() => choose({ src: p.src, alt: p.alt })} className={`relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#e6e8ee] ${img.src === p.src ? "outline outline-[3px] outline-offset-2 outline-[#2A3CE8]" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(p, 260)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </button>
    </li>
  );

  return (
    <Window title={t("Choose a photo")} wide onClose={onClose} foot={<button type="button" className={`${MAINB} w-full sm:float-end sm:w-auto`} onClick={onClose}>{t("Done")}</button>}>
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <div>
          <button type="button" disabled={busy} onClick={() => input.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files); }} className="grid min-h-[112px] w-full place-items-center rounded-[14px] border-2 border-dashed border-[#9aa1b5] bg-[#f7f8fa] p-4 text-[16px] font-semibold text-[#14161c] hover:border-[#2A3CE8]">
            <span className="grid justify-items-center gap-2"><Upload size={24} aria-hidden />{busy ? t("Preparing your photo…") : t("Upload your photo")}</span>
          </button>
          <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
          {bad && <p role="alert" className="mt-2 text-[15px] text-[#b3261e]">{bad}</p>}
          {img.src && (
            <div className="mt-5">
              <p className="mb-2 text-[15px] font-medium text-[#3c4150]">{t("What must stay visible?")}</p>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#e6e8ee]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(img, 600)} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: img.pos }} />
                <div className="absolute inset-0 grid grid-cols-3" role="group" aria-label={t("What must stay visible")}>
                  {SPOTS.map((s, i) => {
                    const on = (img.pos ?? "50% 50%") === s;
                    return <button key={s} type="button" aria-label={lang() === "ar" ? t(`spot ${SPOT_NAMES[i]}`) : SPOT_NAMES[i]} aria-pressed={on} onClick={() => choose({ ...img, pos: s === "50% 50%" ? undefined : s })} className="group grid place-items-center"><span className={`h-[18px] w-[18px] rounded-full border-2 border-white shadow-[0_0_4px_rgba(0,0,0,.6)] ${on ? "scale-150 bg-[#2A3CE8]" : "bg-white/35 group-hover:bg-white"}`} /></button>;
                  })}
                </div>
              </div>
              <div className="mt-4"><Text label={t("What is on the photo?")} hint={t("For Google, and for people who can't see it")} value={img.alt} onChange={(alt) => choose({ ...img, alt })} /></div>
            </div>
          )}
        </div>
        <div>
          {mine.length > 0 && (
            <>
              <h3 className="mb-2 text-[17px] font-semibold">{t("Your photos")}</h3>
              <ul className="mb-6 grid grid-cols-3 gap-2.5 sm:grid-cols-4">{mine.map((id) => tile({ src: `up:${id}` }))}</ul>
            </>
          )}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[17px] font-semibold">{t("Free photos")}</h3>
            <input type="search" aria-label={t("Search free photos")} placeholder={t("Search: temple, room, burger")} value={find} onChange={(e) => setFind(e.target.value)} className={`${INPUT} h-[42px] sm:max-w-[250px]`} />
          </div>
          {free.length ? <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">{free.map(tile)}</ul> : <p className="text-[16px] text-[#5b6070]">{rich("Nothing found. Try another word. {0}", [<button key="0" type="button" className={`${QUIET} mt-2`} onClick={() => setFind("")}>{t("Show all")}</button>])}</p>}
          <p className="mt-4 text-[14px] text-[#5b6070]">{rich("Free for business use, from {0}. Your own photos sell better.", [<a key="0" className="underline" href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">{t("Unsplash")}</a>])}</p>
        </div>
      </div>
    </Window>
  );
}
