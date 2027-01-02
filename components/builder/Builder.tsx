"use client";

/** The editor: the website in the middle, everything that can be changed on the left. */

import { t } from "#i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, Files, LayoutList, Monitor, Newspaper, Palette, Pencil, Redo2, SlidersHorizontal, Smartphone, Store, Tablet, Undo2, UserRound, X } from "lucide-react";
import { HEAD } from "@/components/shared/styles";
import { rename } from "@/lib/sites/designs";
import { newSection } from "@/lib/sites/forms";
import { frame } from "@/lib/sites/frame";
import { drawSheet, pageData, sheets, siteCss } from "@/lib/sites/page";
import { KINDS } from "@/lib/sites/sections";
import type { Img, Section, Site } from "@/lib/sites/types";
import { plain, rich, uid } from "@/lib/sites/util";
import { findSection, framePhoto, read, shift, toField, write } from "./edit";
import { ICONB, MAINB } from "./Fields";
import GetWebsite, { saveProject, track } from "./GetWebsite";
import { AddSection, BusinessPanel, ExtrasPanel, Inspector, ItemsPanel, LookPanel, NewsPanel, PagesPanel, SectionsPanel, type Change, type Chosen, type View } from "./panels";
import Photos from "./Photos";
import type { Note } from "./review";
import type { What } from "./server";
import { loadPhotos, photos, saveSite, usedPhotos } from "./store";

type Device = "phone" | "tablet" | "computer";
const WIDTH: Record<Device, number> = { phone: 390, tablet: 820, computer: 1180 };

type Msg = { site: string; to?: string; find?: object; kind?: string; at?: string; path?: string; id?: string; html?: string; done?: boolean; op?: string; after?: string; key?: string };

export default function Builder({ start, back, onExit }: { start: Site; back?: What; onExit: () => void }) {
  const [site, setSite] = useState(start);
  const past = useRef<Site[]>([]);
  const future = useRef<Site[]>([]);
  const last = useRef({ key: "", when: 0 });
  const [steps, setSteps] = useState({ back: 0, next: 0 });
  const live = useRef(start);
  /** Versions that came from typing in the website itself. It already shows them, and drawing again would disturb the typing. */
  const quiet = useRef(new WeakSet<Site>());
  const why = useRef("");

  const [view, setView] = useState<View>({ kind: "page", id: start.pages[0].id });
  const [tab, setTab] = useState("page");
  const [chosen, setChosen] = useState<Chosen>(null);
  const [item, setItem] = useState<string | null>(null);
  const [post, setPost] = useState<string | null>(null);
  const [device, setDevice] = useState<Device>("computer");
  const [small, setSmall] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [preview, setPreview] = useState(false);
  const [adding, setAdding] = useState<{ after: string } | null>(null);
  const [getting, setGetting] = useState(!!back);
  const [saved, setSaved] = useState<"" | "busy" | "bad">("");
  const [toast, setToast] = useState<{ text: string; undo?: boolean } | null>(null);
  const [photo, setPhoto] = useState<{ now: Img | undefined; done: (img: Img) => void } | null>(null);

  /* ---------- Changing the website, with undo ---------- */

  const put = useCallback((next: Site, redraw = false) => { if (redraw) quiet.current.delete(next); live.current = next; setSite(next); setSteps({ back: past.current.length, next: future.current.length }); }, []);
  const change: Change = useCallback((fn, key = "") => {
    const now = live.current;
    const next = fn(now);
    if (next === now) return;
    const again = key && key === last.current.key && Date.now() - last.current.when < 1500;
    if (!again) past.current = [...past.current.slice(-79), now];
    future.current = [];
    last.current = { key, when: Date.now() };
    put(next);
  }, [put]);
  const undo = useCallback(() => { const to = past.current.pop(); if (to) { future.current.push(live.current); last.current.key = ""; put(to, true); } }, [put]);
  const redo = useCallback(() => { const to = future.current.pop(); if (to) { past.current.push(live.current); last.current.key = ""; put(to, true); } }, [put]);

  useEffect(() => {
    const t = setTimeout(async () => {
      setSaved("busy");
      const name = plain(site.biz.name);
      await saveSite({ id: site.id, name, design: site.design, when: Date.now(), site }).then(() => setSaved(""), () => setSaved("bad"));
    }, 500);
    return () => clearTimeout(t);
  }, [site]);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 6000); return () => clearTimeout(t); }, [toast]);

  useEffect(() => {
    const m = window.matchMedia("(max-width: 899px)");
    const set = () => { setSmall(m.matches); setDevice(m.matches ? "phone" : "computer"); };
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, []);

  /* The chat button of this website would cover the customer's one. */
  useEffect(() => { document.documentElement.classList.add("builder-open"); return () => document.documentElement.classList.remove("builder-open"); }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || !/^[zy]$/i.test(e.key) || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName)) return;
      e.preventDefault();
      if (e.key.toLowerCase() === "y" || e.shiftKey) redo(); else undo();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [undo, redo]);

  /* ---------- The window with the website ---------- */

  const box = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(0);
  const sent = useRef(new Set<string>());
  const drawn = useRef("");
  const want = useRef<{ select?: string; find?: object }>({});
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const mode = preview ? "view" : "edit";
  const [firstFont] = useState(start.theme.font);
  const doc = useMemo(() => frame(!preview, firstFont, `${location.origin}/fonts/sites/`, t), [preview, firstFont]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const o = new ResizeObserver(() => setRoom({ w: el.clientWidth, h: el.clientHeight }));
    o.observe(el);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const reason = `${mode} ${view.kind} ${view.id} ${ready}`;
    if (reason === why.current && quiet.current.has(site)) return;
    why.current = reason;
    let gone = false;
    (async () => {
      const list = sheets(site);
      const here = list.find((x) => x.kind === view.kind && x.id === view.id) ?? list[0];
      const ids = usedPhotos(site);
      await loadPhotos(ids);
      if (gone || !win.current?.contentWindow) return;
      const fresh = ids.filter((id) => !sent.current.has(id) && photos.has(id));
      fresh.forEach((id) => sent.current.add(id));
      const page = drawSheet(site, here.slug, mode, framePhoto)!;
      const same = drawn.current === `${mode}${here.kind}${here.id}`;
      drawn.current = `${mode}${here.kind}${here.id}`;
      const out = win.current.contentWindow;
      if (fresh.length) out.postMessage({ type: "blobs", list: fresh.map((id) => ({ id, blob: photos.get(id)!.blob })) }, "*");
      out.postMessage({ type: "doc", keep: same, lang: site.lang, cls: page.bodyClass, css: siteCss(site, `${location.origin}/fonts/sites/`).join(""), html: `${page.body}<script id="site-data" type="application/json">${pageData({ site, mode, page: here.slug, img: framePhoto, at: "" })}</script>`, names: Object.fromEntries((site.pages.find((p) => p.id === here.id)?.sections ?? []).map((s) => [s.id, t(KINDS)[s.type]?.name ?? ""])), ...want.current }, "*");
      want.current = {};
    })();
    return () => { gone = true; };
  }, [site, view, mode, ready]);

  const go = useCallback((to: View) => { setView(to); setChosen(null); if (small) setSheet(false); }, [small]);
  const showSection = useCallback((id: string) => win.current?.contentWindow?.postMessage({ type: "focus", id }, "*"), []);

  const choose = useCallback((c: Chosen) => {
    if (c && ["list", "business", "news"].includes(c.kind)) { setChosen(null); setItem(null); return setTab(c.kind); }
    setChosen(c);
    setTab("page");
  }, []);

  const act = useCallback((op: string, id: string) => {
    const hit = findSection(live.current, id);
    if (!hit) return;
    if (op === "edit") { choose({ kind: "section", at: id, path: "", id }); return setSheet(true); }
    const fresh = uid();
    if (op === "copy") want.current = { select: fresh };
    if (op === "up" || op === "down") want.current = { select: id };
    change((s) => ({ ...s, pages: s.pages.map((p, i) => (i !== hit.page ? p : { ...p, sections: op === "hide" ? p.sections.map((x) => (x.id === id ? { ...x, hide: !x.hide } : x)) : shift<Section>(p.sections, hit.index, op as "up", (x) => ({ ...(JSON.parse(JSON.stringify(x)) as Section), id: fresh })) })) }));
    if (op === "delete") { setChosen(null); setSheet(false); setToast({ text: t("Section deleted."), undo: true }); }
    if (op === "copy") choose({ kind: "section", at: fresh, path: "", id: fresh });
  }, [change, choose]);

  const add = (type: string, look?: string) => {
    const s = newSection(live.current, type, look);
    const pageId = view.kind === "page" ? view.id : live.current.pages[0].id;
    want.current = { select: s.id };
    change((x) => ({ ...x, pages: x.pages.map((p) => { if (p.id !== pageId) return p; const i = p.sections.findIndex((y) => y.id === adding?.after); const at = i < 0 ? p.sections.length : i + 1; return { ...p, sections: [...p.sections.slice(0, at), s, ...p.sections.slice(at)] }; }) }));
    setAdding(null);
    choose({ kind: "section", at: s.id, path: "", id: s.id });
    if (small) setSheet(false);
  };

  const newName = useCallback((name: string) => { const to = name.trim(); if (to) change((s) => rename(s, s.biz.name, to)); }, [change]);

  /* What was tapped or typed in the website. */
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.source !== win.current?.contentWindow) return;
      const m = (e.data ?? {}) as Msg;
      if (m.site === "ready") { sent.current.clear(); drawn.current = ""; return setReady((n) => n + 1); }
      if (m.site === "go") {
        const to = sheets(live.current).find((x) => x.slug === m.to);
        if (to) { want.current = { find: m.find }; go({ kind: to.kind, id: to.id }); }
      }
      if (m.site === "text" && m.at != null && m.path) {
        if (m.at === "@biz" && m.path === "name") { if (m.done) newName(toField(m.html)); return; }
        const value = m.at === "@words" ? toField(m.html) : rich(m.html);
        if (read(live.current, m.at, m.path) === value) return;
        change((s) => { const next = write(s, m.at!, m.path!, value); quiet.current.add(next); return next; }, `${m.at}|${m.path}`);
      }
      if (m.site === "select") {
        if (m.kind === "none") { setChosen(null); return setSheet(false); }
        if (m.kind === "card") { setChosen(null); setTab("list"); setItem(m.at!.slice(6)); return setSheet(true); }
        if (m.kind === "text") { if (m.at!.startsWith("@item:")) { setTab("list"); setItem(m.at!.slice(6)); return setChosen(null); } if (m.at!.startsWith("@post:")) { setTab("news"); setPost(m.at!.slice(6)); return setChosen(null); } if (m.id) choose({ kind: "section", at: m.id, path: "", id: m.id }); return; }
        if (m.kind === "section") return choose({ kind: "section", at: m.id!, path: "", id: m.id! });
        if (m.kind === "other") { choose({ kind: "section", at: m.id!, path: "", id: m.id! }); return setSheet(true); }
        choose({ kind: m.kind!, at: m.at!, path: m.path!, id: m.id ?? "" });
        if (m.kind === "photo") {
          const { at, path } = m;
          return setPhoto({ now: read(live.current, at!, path!) as Img | undefined, done: (img) => change((s) => write(s, at!, path!, img), `${at}|${path}`) });
        }
        setSheet(true);
      }
      if (m.site === "do" && m.id) act(m.op!, m.id);
      if (m.site === "row" && m.at && m.path) {
        const parts = m.path.split(".");
        const i = Number(parts.pop());
        const list = read(live.current, m.at, parts.join("."));
        if (Array.isArray(list)) change((s) => write(s, m.at!, parts.join("."), shift(list, i, m.op as "back")));
      }
      if (m.site === "add") setAdding({ after: m.after ?? "" });
      if (m.site === "panel") { setChosen(null); setTab(m.to!); setSheet(true); }
      if (m.site === "key") { if (m.key === "redo") redo(); else undo(); }
    };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, [act, change, choose, go, newName, redo, undo]);

  /* ---------- The screen ---------- */

  const tools = useMemo(() => ({ site, pickPhoto: (now: Img | undefined, done: (img: Img) => void) => setPhoto({ now, done }) }), [site]);
  const props = { site, change, tools, go };
  const pageNow = site.pages.find((p) => view.kind === "page" && p.id === view.id) ?? site.pages[0];
  const tabs: [string, string, typeof Eye][] = [["page", t("Page"), LayoutList], ["pages", t("Pages"), Files], ["look", t("Look"), Palette], ["list", plain(site.words.many).slice(0, 11), Store], ["news", t("Articles"), Newspaper], ["business", t("Business"), UserRound], ["extras", t("Extras"), SlidersHorizontal]];
  const w = small && device === "phone" ? room.w : device === "computer" ? Math.max(room.w, WIDTH.computer) : WIDTH[device];
  const scale = Math.min(1, room.w / (w || 1));
  const fix = (n: Note) => {
    setGetting(false);
    setPreview(false);
    if (n.tab) { setChosen(null); setTab(n.tab); return setSheet(true); }
    if (n.view) { setView(n.view); choose(n.chosen ?? null); if (n.chosen) { want.current = { select: n.chosen.id }; setTimeout(() => showSection(n.chosen!.id), 500); } setSheet(!small); }
  };

  const panel = (
    <>
      {tab === "page" && (chosen ? <Inspector {...props} chosen={chosen} choose={choose} act={act} /> : <SectionsPanel site={site} change={change} page={pageNow} onAdd={() => setAdding({ after: "" })} onChoose={(id) => { if (view.kind !== "page") setView({ kind: "page", id: pageNow.id }); choose({ kind: "section", at: id, path: "", id }); showSection(id); }} />)}
      {tab === "pages" && <PagesPanel {...props} view={view} />}
      {tab === "look" && <LookPanel {...props} />}
      {tab === "list" && <ItemsPanel key={item ?? "all"} {...props} openId={item} setOpen={setItem} />}
      {tab === "news" && <NewsPanel key={post ?? "all"} {...props} openId={post} setOpen={setPost} />}
      {tab === "business" && <BusinessPanel {...props} rename={newName} />}
      {tab === "extras" && <ExtrasPanel {...props} />}
    </>
  );
  const pickTab = (key: string) => { const same = tab === key && !chosen && sheet; setTab(key); setChosen(null); setItem(null); setPost(null); setSheet(!same); };

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#eceef3] text-[#14161c]" style={{ fontFamily: "Inter, system-ui, sans-serif", colorScheme: "light" }}>
      <header className="flex h-[60px] shrink-0 items-center gap-1 border-b border-[#dcdfe7] bg-white px-2 sm:gap-2 sm:px-3">
        <button type="button" onClick={onExit} aria-label={t("All your websites")} className={ICONB}><ArrowLeft size={21} /></button>
        <div className="min-w-0 flex-1 ps-1 max-[560px]:hidden">
          <h1 className="truncate text-[17px] font-semibold leading-tight tracking-tight" style={HEAD}>{plain(site.biz.name)}</h1>
          <p role="status" className={`text-[13px] leading-tight ${saved === "bad" ? "font-semibold text-[#b3261e]" : "text-[#5b6070]"}`}>{saved === "bad" ? t("Not saved. This browser blocks storage") : saved === "busy" ? t("Saving…") : t("Saved on this device")}</p>
        </div>
        <button type="button" aria-label={t("Undo")} disabled={!steps.back} className={ICONB} onClick={undo}><Undo2 size={20} /></button>
        <button type="button" aria-label={t("Redo")} disabled={!steps.next} className={ICONB} onClick={redo}><Redo2 size={20} /></button>
        {!small && (
          <div role="radiogroup" aria-label={t("Screen")} className="mx-1 flex rounded-[12px] bg-[#eceef3] p-[3px]">
            {([["computer", Monitor, t("Computer")], ["tablet", Tablet, t("Tablet")], ["phone", Smartphone, t("Phone")]] as const).map(([key, Icon, name]) => <button key={key} type="button" role="radio" aria-checked={device === key} aria-label={name} title={name} onClick={() => setDevice(key)} className={`grid h-[36px] w-[46px] place-items-center rounded-[9px] ${device === key ? "bg-white shadow-sm" : "text-[#5b6070]"}`}><Icon size={19} aria-hidden /></button>)}
          </div>
        )}
        <span className="flex-1 min-[561px]:hidden" />
        <button type="button" aria-pressed={preview} onClick={() => { setPreview(!preview); setSheet(false); }} className="inline-flex min-h-[42px] items-center gap-2 rounded-[11px] px-3 text-[15px] font-semibold hover:bg-[#eceef4]">{preview ? <Pencil size={18} aria-hidden /> : <Eye size={19} aria-hidden />}{preview ? t("Edit") : t("Preview")}</button>
        <button type="button" onClick={() => { track("builder_get", { design: site.design }); setGetting(true); }} className={`${MAINB} !min-h-[42px] !rounded-[11px] !px-4 !text-[15px]`}><span>{t("Get it")}<span className="max-sm:hidden">{" "}{t("online")}</span></span><ArrowRight size={17} aria-hidden /></button>
      </header>

      <div className="flex min-h-0 flex-1">
        {!small && !preview && (
          <>
            <nav aria-label={t("Builder")} className="flex w-[84px] shrink-0 flex-col gap-1 overflow-y-auto border-e border-[#dcdfe7] bg-white p-1.5">
              {tabs.map(([key, name, Icon]) => <button key={key} type="button" aria-current={tab === key ? "true" : undefined} onClick={() => { setTab(key); setChosen(null); setItem(null); setPost(null); }} className={`grid min-h-[62px] place-items-center content-center gap-1 rounded-[12px] text-[13px] font-medium ${tab === key ? "bg-[#eef0fe] text-[#2A3CE8]" : "text-[#3c4150] hover:bg-[#f4f5f8]"}`}><Icon size={22} strokeWidth={1.9} aria-hidden />{name}</button>)}
            </nav>
            <aside aria-label={t("Settings")} className="w-[352px] shrink-0 overflow-y-auto border-e border-[#dcdfe7] bg-[#fafbfc] p-5 pb-16">{panel}</aside>
          </>
        )}
        <div className={`min-w-0 flex-1 ${device === "computer" || small ? "" : "p-4"}`}>
          <div ref={box} className="relative h-full overflow-hidden">
            <iframe
              key={mode}
              ref={win}
              title={t("Website of {plain}", { plain: plain(site.biz.name) })}
              sandbox="allow-scripts allow-popups allow-forms allow-modals allow-popups-to-escape-sandbox"
              srcDoc={doc}
              className={`absolute left-1/2 top-0 origin-top bg-white ${device !== "computer" && !small ? "rounded-[18px] shadow-[0_12px_50px_-20px_rgba(10,14,40,.5)]" : ""}`}
              style={{ width: w || "100%", height: (room.h || 600) / scale, transform: `translateX(-50%) scale(${scale})`, border: 0 }}
            />
            {!ready && <p className="absolute inset-0 grid place-items-center text-[17px] text-[#5b6070]">{t("Opening your website…")}</p>}
          </div>
        </div>
      </div>

      {small && !preview && (
        <>
          {sheet && (
            <section aria-label={t("Settings")} className="absolute inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-10 max-h-[min(68dvh,640px)] overflow-y-auto overscroll-contain rounded-t-[20px] border-t border-[#dcdfe7] bg-[#fafbfc] p-4 pb-8 shadow-[0_-16px_50px_-18px_rgba(10,14,40,.45)]">
              <button type="button" aria-label={t("Close settings")} onClick={() => setSheet(false)} className={`${ICONB} float-end -me-1 -mt-1 !h-[44px] !w-[44px] bg-[#eceef4]`}><X size={21} /></button>
              {panel}
            </section>
          )}
          <nav aria-label={t("Builder")} className="flex h-[calc(64px+env(safe-area-inset-bottom))] shrink-0 gap-0.5 overflow-x-auto border-t border-[#dcdfe7] bg-white px-1 pb-[env(safe-area-inset-bottom)]">
            {tabs.map(([key, name, Icon]) => <button key={key} type="button" aria-pressed={tab === key && sheet} onClick={() => pickTab(key)} className={`grid min-w-[72px] flex-1 place-items-center content-center gap-1 rounded-[10px] text-[13px] font-medium ${tab === key && sheet ? "text-[#2A3CE8]" : "text-[#3c4150]"}`}><Icon size={21} strokeWidth={1.9} aria-hidden />{name}</button>)}
          </nav>
        </>
      )}

      {toast && <div role="status" className="absolute bottom-[84px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-[14px] bg-[#14183A] py-2.5 ps-5 pe-3 text-[16px] text-white shadow-xl">{toast.text}{toast.undo && <button type="button" className="min-h-[38px] rounded-[9px] bg-white/15 px-4 font-semibold" onClick={() => { undo(); setToast(null); }}>{t("Undo")}</button>}</div>}
      {adding && <AddSection site={site} onAdd={add} onClose={() => setAdding(null)} />}
      {photo && <Photos site={site} now={photo.now} onPick={(img) => photo.done(img)} onClose={() => setPhoto(null)} />}
      {getting && <GetWebsite site={site} back={back} onClose={() => setGetting(false)} onFix={fix} />}
      <button type="button" className="sr-only" onClick={() => saveProject(site)}>{t("Save this website as a file")}</button>
    </div>
  );
}
