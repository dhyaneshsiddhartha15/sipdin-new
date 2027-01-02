"use client";

/** The panels on the left of the builder. */

import { t } from "#i18n";
import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, Copy, Eye, EyeOff, Plus, Settings2, Trash2 } from "lucide-react";
import { HEAD } from "@/components/shared/styles";
import { fieldWords, kindWords } from "@/lib/sites/arabic";
import { DAYS } from "@/lib/sites/core";
import { DESIGNS } from "@/lib/sites/designs";
import { FONTS, fontCss } from "@/lib/sites/fonts";
import { FORMS, ITEM_FORM, newSection, PAGE_KINDS, PALETTES, POST_FORM } from "@/lib/sites/forms";
import { KINDS } from "@/lib/sites/sections";
import type { Bg, Data, Item, Link, Page, Post, Section, Site, Theme } from "@/lib/sites/types";
import { plain, setAt, slugify, uid } from "@/lib/sites/util";
import { findSection, read, shift, svgIcon, thumb, write } from "./edit";
import { DAY, Form, ICONB, IconField, MAINB, PhotoField, Pick, QUIET, Target, Text, Toggle, type Tools } from "./Fields";
import Window from "./Window";

export type View = { kind: "page" | "item" | "post"; id: string };
export type Chosen = { kind: string; at: string; path: string; id: string } | null;
export type Change = (fn: (s: Site) => Site, key?: string) => void;
type Props = { site: Site; change: Change; tools: Tools; go: (view: View) => void };

const TITLE = "text-[22px] font-semibold leading-tight tracking-tight text-[#14161c]";
const HINT = "text-[15px] leading-snug text-[#5b6070]";
const ROW = "flex min-h-[54px] min-w-0 flex-1 items-center gap-3 py-1.5 ps-3.5 text-start text-[16px] text-[#14161c]";
const LIST = "overflow-hidden rounded-[14px] border border-[#dcdfe7] bg-white";

const Head = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="mb-4">
    <h2 className={TITLE} style={HEAD}>{title}</h2>
    {children && <p className={`${HINT} mt-1`}>{children}</p>}
  </div>
);

const Back = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button type="button" onClick={onClick} className="-ms-1.5 mb-2 inline-flex min-h-[40px] items-center gap-1 text-[16px] font-medium text-[#2A3CE8]"><ChevronLeft size={19} aria-hidden /> {label}</button>
);

/* ---------- Sections of this page ---------- */

export function SectionsPanel({ site, change, page, onChoose, onAdd }: { site: Site; change: Change; page: Page; onChoose: (id: string) => void; onAdd: () => void }) {
  const set = (sections: Section[]) => change((s) => ({ ...s, pages: s.pages.map((p) => (p.id === page.id ? { ...p, sections } : p)) }));
  return (
    <div>
      <Head title={plain(page.name)}>{t("Tap a section to change it, or click any text or photo on the website.")}</Head>
      <ul className={LIST}>
        {page.sections.map((s, i) => {
          const kind = kindWords(KINDS[s.type]);
          return (
            <li key={s.id} className="flex items-center border-b border-[#e4e6ec] last:border-0">
              <button type="button" className={`${ROW} ${s.hide ? "opacity-45" : ""}`} onClick={() => onChoose(s.id)}>
                <span className="text-[#2A3CE8]" dangerouslySetInnerHTML={svgIcon(kind?.icon ?? "check", 20)} />
                <span className="min-w-0"><span className="block truncate font-medium">{kind?.name}</span>{plain(s.d.title) && <span className="block truncate text-[14px] text-[#5b6070]">{plain(s.d.title)}</span>}</span>
              </button>
              <button type="button" aria-label={t("Move up")} disabled={!i} className={ICONB} onClick={() => set(shift(page.sections, i, "up"))}><ArrowUp size={18} /></button>
              <button type="button" aria-label={t("Move down")} disabled={i === page.sections.length - 1} className={ICONB} onClick={() => set(shift(page.sections, i, "down"))}><ArrowDown size={18} /></button>
              <button type="button" aria-label={s.hide ? t("Show") : t("Hide")} className={ICONB} onClick={() => set(page.sections.map((x) => (x.id === s.id ? { ...x, hide: !x.hide } : x)))}>{s.hide ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </li>
          );
        })}
      </ul>
      <button type="button" className={`${MAINB} mt-4 w-full`} onClick={onAdd}><Plus size={19} aria-hidden />{" "}{t("Add a section")}</button>
      <span className="sr-only">{t("{length} pages", { length: site.pages.length })}</span>
    </div>
  );
}

const GROUPS = ["Start", "Sell", "Tell", "Trust", "Show", "Finish"];

export function AddSection({ site, onAdd, onClose }: { site: Site; onAdd: (type: string, look?: string) => void; onClose: () => void }) {
  return (
    <Window title={t("Add a section")} wide onClose={onClose}>
      {t(GROUPS).map((g) => (
        <div key={g} className="mb-6 last:mb-0">
          <h3 className="mb-2.5 text-[17px] font-semibold">{g}</h3>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(KINDS).map(([type, k]) => [type, kindWords(k)] as const).filter(([, k]) => k.group === g).map(([type, k]) => (
              <li key={type}>
                <button type="button" onClick={() => onAdd(type)} className="flex min-h-[62px] w-full items-center gap-3 rounded-[12px] border border-[#dcdfe7] px-4 py-2.5 text-start text-[16px] font-medium hover:border-[#2A3CE8]">
                  <span className="text-[#2A3CE8]" dangerouslySetInnerHTML={svgIcon(k.icon, 24)} />
                  <span>{type === "items" ? t("{many}, with search and filters", { many: plain(site.words.many) }) : k.name}{k.looks && <span className="block text-[14px] font-normal text-[#5b6070]">{t("{length} looks", { length: Object.keys(k.looks).length })}</span>}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Window>
  );
}

/* ---------- One section, photo or button ---------- */

const swatch = (theme: Theme): [Bg, string, string][] => [["plain", t("Light"), theme.ground], ["tint", t("Soft"), theme.tint], ["dark", t("Dark"), theme.dark], ["accent", t("Colour"), theme.accent]];

export function Inspector({ site, change, tools, chosen, choose, act, go }: Props & { chosen: NonNullable<Chosen>; choose: (c: Chosen) => void; act: (op: string, id: string) => void }) {
  const hit = findSection(site, chosen.id || chosen.at);
  const set = (path: string, value: unknown) => change((s) => write(s, chosen.at, path, value), `${chosen.at}|${path}`);
  const value = read(site, chosen.at, chosen.path);
  const parent = chosen.path.split(".").slice(0, -1).join(".");
  const around = parent ? (read(site, chosen.at, parent) as Data | undefined) : undefined;
  const toSection = () => (hit ? choose({ kind: "section", at: hit.section.id, path: "", id: hit.section.id }) : choose(null));

  if (chosen.kind === "photo") {
    return (
      <div>
        <Back label={hit ? t("This section") : t("Back")} onClick={toSection} />
        <Head title={t("Photo")} />
        <div className="space-y-5">
          <PhotoField label={t("Photo")} value={value as never} tools={tools} onChange={(v) => set(chosen.path, v)} />
          {around && typeof around.to === "string" && <Target site={site} value={around.to} onChange={(to) => set(`${parent}.to`, to)} />}
        </div>
      </div>
    );
  }
  if (chosen.kind === "button") {
    const link = value as Link | undefined;
    return (
      <div>
        <Back label={hit ? t("This section") : t("Back")} onClick={toSection} />
        <Head title={t("Button")} />
        {link ? (
          <div className="space-y-5">
            <Text label={t("Words on it")} value={link.label} onChange={(v) => set(`${chosen.path}.label`, v)} />
            <Target site={site} value={link.to} onChange={(to) => set(`${chosen.path}.to`, to)} />
            <button type="button" className={`${QUIET} w-full !text-[#b3261e]`} onClick={() => { set(chosen.path, undefined); toSection(); }}><Trash2 size={17} aria-hidden />{" "}{t("Remove this button")}</button>
          </div>
        ) : <p className={HINT}>{t("This button was removed.")}</p>}
      </div>
    );
  }
  if (chosen.kind === "icon") {
    return <div><Back label={t("This section")} onClick={toSection} /><Head title={t("Icon")} /><IconField label={t("Icon")} value={String(value ?? "")} onChange={(v) => set(chosen.path, v)} /></div>;
  }
  if (!hit) return null;

  const s = hit.section;
  const kind = kindWords(KINDS[s.type]);
  const look = s.v ?? Object.keys(kind.looks ?? { a: 1 })[0];
  const patch = (p: Partial<Section>) => change((x) => ({ ...x, pages: x.pages.map((pg, i) => (i === hit.page ? { ...pg, sections: pg.sections.map((y) => (y.id === s.id ? { ...y, ...p } : y)) } : pg)) }));
  return (
    <div>
      <Back label={t("All sections")} onClick={() => choose(null)} />
      <Head title={kind.name} />
      <div className="space-y-6">
        {kind.looks && (
          <div role="group" aria-label={t("Look")}>
            <p className="mb-2 text-[17px] font-semibold">{t("Look")}</p>
            <div className="flex flex-wrap gap-2">{Object.entries(kind.looks).map(([v, name]) => <button key={v} type="button" aria-pressed={look === v} onClick={() => patch({ v })} className={`min-h-[42px] rounded-full px-4 text-[15px] font-semibold ${look === v ? "bg-[#14183A] text-white" : "border border-[#c9ccd6] bg-white"}`}>{name}</button>)}</div>
          </div>
        )}
        <div role="group" aria-label={t("Background")}>
          <p className="mb-2 text-[17px] font-semibold">{t("Background")}</p>
          <div className="grid grid-cols-4 gap-2">{swatch(site.theme).map(([bg, name, colour]) => { const on = (s.bg ?? "plain") === bg; return <button key={bg} type="button" aria-pressed={on} onClick={() => patch({ bg })} className="text-[14px] font-medium"><span className={`mb-1 block h-[44px] rounded-[10px] border border-black/15 ${on ? "outline outline-[3px] outline-offset-2 outline-[#2A3CE8]" : ""}`} style={{ background: colour }} />{name}</button>; })}</div>
        </div>
        {s.type === "items" || s.type === "menu" ? <button type="button" className={`${QUIET} w-full`} onClick={() => choose({ kind: "list", at: "", path: "", id: "" })}>{t("Change the {toLowerCase} and prices", { toLowerCase: plain(site.words.many).toLowerCase() })}</button> : null}
        {s.type === "contact" || s.type === "form" ? <button type="button" className={`${QUIET} w-full`} onClick={() => choose({ kind: "business", at: "", path: "", id: "" })}>{t("Change phone, address and hours")}</button> : null}
        {s.type === "news" ? <button type="button" className={`${QUIET} w-full`} onClick={() => choose({ kind: "news", at: "", path: "", id: "" })}>{t("Change the articles")}</button> : null}
        <Form fields={fieldWords(FORMS[s.type])} data={s.d} look={look} tools={tools} onChange={(k, v) => change((x) => write(x, s.id, k, v), `${s.id}|${k}`)} />
        <Pick label={t("Space above and below")} value={s.gap ?? ""} options={[["s", t("Small")], ["", t("Normal")], ["l", t("Large")]]} onChange={(v) => patch({ gap: (v || undefined) as Section["gap"] })} />
        <div className="grid grid-cols-3 gap-2 border-t border-[#e4e6ec] pt-5">
          <button type="button" className={`${QUIET} !px-2`} onClick={() => act("copy", s.id)}><Copy size={16} aria-hidden />{" "}{t("Copy")}</button>
          <button type="button" className={`${QUIET} !px-2`} onClick={() => act("hide", s.id)}>{s.hide ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />} {s.hide ? t("Show") : t("Hide")}</button>
          <button type="button" className={`${QUIET} !px-2 !text-[#b3261e]`} onClick={() => act("delete", s.id)}><Trash2 size={16} aria-hidden />{" "}{t("Delete")}</button>
        </div>
        <button type="button" className="sr-only" onClick={() => go({ kind: "page", id: site.pages[hit.page].id })}>{t("Show it on its page")}</button>
      </div>
    </div>
  );
}

/* ---------- Pages ---------- */

const freeSlug = (site: Site, want: string, except = "") => {
  const base = ["home", "index", "404", "site"].includes(slugify(want)) ? `${slugify(want)}-page` : slugify(want);
  const used = new Set(site.pages.filter((p) => p.id !== except).map((p) => p.slug));
  let slug = base;
  for (let i = 2; used.has(slug); i++) slug = `${base}-${i}`;
  return slug;
};

/** A new address for a page, and every button that led to the old one. */
const moveLinks = (site: Site, from: string, to: string): Site => (from === to ? site : (JSON.parse(JSON.stringify(site).split(`"page:${from}"`).join(`"page:${to}"`)) as Site));

export function PagesPanel({ site, change, go, view }: Props & { view: View }) {
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const page = site.pages.find((p) => p.id === open);
  const patch = (p: Partial<Page>, key: string) => change((s) => ({ ...s, pages: s.pages.map((x) => (x.id === open ? { ...x, ...p } : x)) }), `page|${open}|${key}`);

  if (page) {
    const home = page.slug === "home";
    const title = page.title ?? "";
    return (
      <div>
        <Back label={t("All pages")} onClick={() => setOpen(null)} />
        <Head title={plain(page.name)} />
        <div className="space-y-5">
          <Text label={t("Name in the menu")} value={page.name} onChange={(v) => patch({ name: v }, "name")} />
          {!home && <Toggle label={t("Show it in the menu")} on={page.menu} onChange={(on) => patch({ menu: on }, "menu")} />}
          {!home && (
            <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">{t("Address")}</span>
              <span className="flex items-center overflow-hidden rounded-[10px] border border-[#c9ccd6] bg-white"><span className="border-e border-[#e4e6ec] bg-[#f4f5f8] px-2.5 py-2.5 text-[15px] text-[#5b6070]">/</span>
                <input key={page.slug} defaultValue={page.slug} onBlur={(e) => { const slug = freeSlug(site, e.target.value || page.name, page.id); change((s) => moveLinks({ ...s, pages: s.pages.map((x) => (x.id === page.id ? { ...x, slug } : x)) }, page.slug, slug)); }} className="h-[44px] w-full px-2.5 text-[16px] outline-none" /></span></label>
          )}
          <div className="rounded-[12px] bg-[#f4f5f8] p-3.5">
            <p className="text-[17px] font-semibold">{t("On Google")}</p>
            <div className="mt-3 space-y-4">
              <Text label={t("Title")} value={title} max={90} hint={t("{length} letters. Google shows about 60.", { length: title.length })} onChange={(v) => patch({ title: v }, "title")} />
              <Text label={t("Description")} area value={page.about ?? ""} hint={t("{length} letters. Google shows about 155.", { length: (page.about ?? "").length })} onChange={(v) => patch({ about: v }, "about")} />
            </div>
          </div>
          {!home && (
            <button type="button" className={`${QUIET} w-full !text-[#b3261e]`} onClick={() => { change((s) => ({ ...moveLinks(s, page.slug, "home"), pages: moveLinks(s, page.slug, "home").pages.filter((x) => x.id !== page.id) })); setOpen(null); go({ kind: "page", id: site.pages[0].id }); }}><Trash2 size={17} aria-hidden />{" "}{t("Delete this page")}</button>
          )}
        </div>
      </div>
    );
  }
  return (
    <div>
      <Head title={t("Pages")}>{t("The order here is the order in your menu.")}</Head>
      <ul className={LIST}>
        {site.pages.map((p, i) => (
          <li key={p.id} className={`flex items-center border-b border-[#e4e6ec] last:border-0 ${view.kind === "page" && view.id === p.id ? "bg-[#eef0fe]" : ""}`}>
            <button type="button" className={ROW} aria-current={view.id === p.id ? "page" : undefined} onClick={() => go({ kind: "page", id: p.id })}><span className="min-w-0"><span className="block truncate font-medium">{plain(p.name)}</span>{!p.menu && p.slug !== "home" && <span className="block text-[14px] text-[#5b6070]">{t("Not in the menu")}</span>}</span></button>
            <button type="button" aria-label={t("Move up")} disabled={i < 2} className={ICONB} onClick={() => change((s) => ({ ...s, pages: shift(s.pages, i, "up") }))}><ArrowUp size={18} /></button>
            <button type="button" aria-label={t("Move down")} disabled={!i || i === site.pages.length - 1} className={ICONB} onClick={() => change((s) => ({ ...s, pages: shift(s.pages, i, "down") }))}><ArrowDown size={18} /></button>
            <button type="button" aria-label={t("Settings of {plain}", { plain: plain(p.name) })} className={ICONB} onClick={() => { setOpen(p.id); go({ kind: "page", id: p.id }); }}><Settings2 size={18} /></button>
          </li>
        ))}
      </ul>
      <button type="button" className={`${MAINB} mt-4 w-full`} onClick={() => setAdding(true)}><Plus size={19} aria-hidden />{" "}{t("Add a page")}</button>
      {adding && (
        <Window title={t("Add a page")} onClose={() => setAdding(false)}>
          <ul className="grid grid-cols-2 gap-2.5">
            {PAGE_KINDS.map(([name, slug, kinds]) => (
              <li key={name}><button type="button" className={`${QUIET} min-h-[58px] w-full`} onClick={() => { const id = uid(); change((s) => ({ ...s, pages: [...s.pages, { id, slug: freeSlug(s, slug), name: slug === "page" ? t("New page") : t(name), menu: true, sections: kinds.map((k) => newSection(s, k)) }] })); setAdding(false); go({ kind: "page", id }); }}>{t(name)}</button></li>
            ))}
          </ul>
        </Window>
      )}
    </div>
  );
}

/* ---------- Look ---------- */

const LOOKS: [string, string][] = [["travel", "Yatra"], ["stay", "Homestay"], ["cafe", "Cafe"], ["yoga", "Yoga"], ["gym", "Gym"], ["ngo", "Shelter"], ["shop", "Shop"], ["clinic", "Clinic"]];

function Colour({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[#e4e6ec] text-[16px] last:border-0">
      {label}
      <span className="flex items-center gap-2.5"><code className="text-[14px] uppercase text-[#5b6070]">{value}</code><input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-[36px] w-[46px] cursor-pointer rounded-[8px] border border-[#c9ccd6] bg-white p-[3px]" /></span>
    </label>
  );
}

export function LookPanel({ site, change }: Props) {
  const theme = site.theme;
  const set = (p: Partial<Theme>, key = "") => change((s) => ({ ...s, theme: { ...s.theme, ...p } }), key && `theme|${key}`);
  const chips = <K extends keyof Theme>(label: string, key: K, options: [Theme[K], string][]) => (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-[17px] font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">{options.map(([v, name]) => <button key={String(v)} type="button" aria-pressed={theme[key] === v} onClick={() => set({ [key]: v } as Partial<Theme>)} className={`min-h-[42px] rounded-full px-4 text-[15px] font-semibold ${theme[key] === v ? "bg-[#14183A] text-white" : "border border-[#c9ccd6] bg-white"}`}>{name}</button>)}</div>
    </div>
  );
  return (
    <div>
      <style>{Object.keys(FONTS).map((k) => fontCss(k, "/fonts/sites/")).join("")}</style>
      <Head title={t("Look")}>{t("Letters stay easy to read on every colour. The builder takes care of that.")}</Head>
      <div className="space-y-7">
        <div>
          <p className="mb-2 text-[17px] font-semibold">{t("Colours")}</p>
          <ul className="grid grid-cols-3 gap-2.5">
            {PALETTES.map(([name, [ink, ground, tint, dark, accent, second]]) => {
              const on = accent.toLowerCase() === theme.accent.toLowerCase() && dark.toLowerCase() === theme.dark.toLowerCase();
              return <li key={name}><button type="button" aria-pressed={on} onClick={() => set({ ink, ground, tint, dark, accent, second })} className="w-full text-[14px] font-medium"><span className={`mb-1 flex h-[46px] overflow-hidden rounded-[10px] border border-black/15 ${on ? "outline outline-[3px] outline-offset-2 outline-[#2A3CE8]" : ""}`}>{[dark, accent, second, tint].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</span>{t(name)}</button></li>;
            })}
          </ul>
          <details className="mt-3 rounded-[12px] border border-[#dcdfe7] bg-white px-3.5"><summary className="min-h-[48px] cursor-pointer py-3 text-[16px] font-medium">{t("Your own colours")}</summary>
            <Colour label={t("Main colour, buttons")} value={theme.accent} onChange={(accent) => set({ accent }, "accent")} />
            <Colour label={t("Second colour, labels")} value={theme.second} onChange={(second) => set({ second }, "second")} />
            <Colour label={t("Background")} value={theme.ground} onChange={(ground) => set({ ground }, "ground")} />
            <Colour label={t("Soft background")} value={theme.tint} onChange={(tint) => set({ tint }, "tint")} />
            <Colour label={t("Dark parts")} value={theme.dark} onChange={(dark) => set({ dark }, "dark")} />
            <Colour label={t("Letters")} value={theme.ink} onChange={(ink) => set({ ink }, "ink")} />
          </details>
        </div>
        <div>
          <p className="mb-2 text-[17px] font-semibold">{t("Letters")}</p>
          <ul className={LIST}>
            {Object.entries(FONTS).map(([key, f]) => (
              <li key={key} className="border-b border-[#e4e6ec] last:border-0"><button type="button" aria-pressed={theme.font === key} onClick={() => set({ font: key })} className={`flex min-h-[60px] w-full items-center justify-between gap-3 px-3.5 text-start ${theme.font === key ? "bg-[#eef0fe]" : ""}`}><span className="truncate text-[23px] leading-tight" style={{ fontFamily: `"${f.head}"`, fontWeight: f.weight, textTransform: f.upper ? "uppercase" : undefined }}>{key === "hindi" ? t("नमस्ते Hello") : plain(site.biz.name).slice(0, 16)}</span><span className="shrink-0 text-[14px] text-[#5b6070]">{t(f.name)}</span></button></li>
            ))}
          </ul>
        </div>
        <label className="block"><span className="mb-2 block text-[17px] font-semibold">{t("Round corners")}</span><input type="range" min={0} max={36} value={theme.radius} onChange={(e) => set({ radius: Number(e.target.value) }, "radius")} className="h-[40px] w-full accent-[#2A3CE8]" /></label>
        {chips(t("Buttons"), "btn", [["pill", t("Round")], ["soft", t("Soft")], ["square", t("Square")]])}
        {chips(t("Cards"), "card", [["line", t("Thin line")], ["shadow", t("Shadow")], ["flat", t("Flat")]])}
        {chips(t("Menu bar"), "bar", [["solid", t("Simple")], ["float", t("Floating")], ["over", t("On the photo")]])}
        {chips(t("Edge between colours"), "edge", [["none", t("Straight")], ["ridge", t("Mountains")], ["wave", t("Waves")], ["scallop", t("Scallops")], ["slant", t("Slant")]])}
        <div>
          <p className="mb-1 text-[17px] font-semibold">{t("Borrow a whole look")}</p>
          <p className={`${HINT} mb-2.5`}>{t("Your words and photos stay. Colours, letters and shapes change.")}</p>
          <div className="grid grid-cols-4 gap-2">{LOOKS.map(([key, name]) => <button key={key} type="button" className={`${QUIET} !px-1 !text-[14px]`} onClick={() => change((s) => ({ ...s, theme: { ...DESIGNS[key].theme } }))}>{t(name)}</button>)}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Trips, rooms, dishes, products ---------- */

const BLANK: Omit<Item, "id" | "cat"> = { name: "New one", price: undefined, img: { src: "" }, short: "One sentence that makes people want it.", facts: [] };

export function ItemsPanel({ site, change, tools, go, openId, setOpen }: Props & { openId: string | null; setOpen: (id: string | null) => void }) {
  const item = site.items.find((x) => x.id === openId);
  const { words } = site;
  if (item) {
    const i = site.items.indexOf(item);
    const set = (k: string, v: unknown) => change((s) => setAt(s, `items.${i}.${k}`, v), `item|${item.id}|${k}`);
    return (
      <div>
        <Back label={plain(words.many)} onClick={() => setOpen(null)} />
        <Head title={plain(item.name)} />
        <div className="space-y-5">
          <button type="button" className={`${QUIET} w-full`} onClick={() => go({ kind: "item", id: item.id })}>{t("Open its own page")}</button>
          <Pick label={t("Group")} value={item.cat} options={site.cats.map((c): [string, string] => [c, c])} onChange={(v) => set("cat", v)} />
          {(site.design === "cafe" || item.veg != null) && <Pick label={t("Food mark")} value={item.veg == null ? "" : item.veg ? "veg" : "non"} options={[["", t("No mark")], ["veg", t("Vegetarian")], ["non", t("Not vegetarian")]]} onChange={(v) => set("veg", v === "" ? undefined : v === "veg")} />}
          <Form fields={fieldWords(ITEM_FORM)} data={item as unknown as Data} tools={tools} onChange={set} />
          <div className="grid grid-cols-2 gap-2 border-t border-[#e4e6ec] pt-5">
            <button type="button" className={QUIET} onClick={() => { const id = uid(); change((s) => ({ ...s, items: shift(s.items, i, "copy", (x) => ({ ...(JSON.parse(JSON.stringify(x)) as Item), id, name: t("{name} (copy)", { name: plain(x.name) }) })) })); setOpen(id); }}><Copy size={16} aria-hidden />{" "}{t("Copy")}</button>
            <button type="button" className={`${QUIET} !text-[#b3261e]`} onClick={() => { change((s) => ({ ...s, items: s.items.filter((x) => x.id !== item.id) })); setOpen(null); go({ kind: "page", id: site.pages[0].id }); }}><Trash2 size={16} aria-hidden />{" "}{t("Delete")}</button>
          </div>
        </div>
      </div>
    );
  }
  const renameCat = (from: string, to: string) => change((s) => ({ ...s, cats: s.cats.map((c) => (c === from ? to : c)), items: s.items.map((x) => (x.cat === from ? { ...x, cat: to } : x)), pages: JSON.parse(JSON.stringify(s.pages).split(`"cat":${JSON.stringify(from)}`).join(`"cat":${JSON.stringify(to)}`)) as Page[] }));
  return (
    <div>
      <Head title={plain(words.many)}>{t("Every one gets its own page, with photos and a booking form.")}</Head>
      {site.cats.map((cat) => (
        <div key={cat} className="mb-5">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <input aria-label={t("Name of this group")} key={cat} defaultValue={cat} onBlur={(e) => { const to = e.target.value.trim(); if (to && to !== cat && !site.cats.includes(to)) renameCat(cat, to); else e.target.value = cat; }} className="min-w-0 flex-1 rounded-[8px] border border-transparent bg-transparent px-1 py-1.5 text-[17px] font-semibold hover:border-[#c9ccd6] focus:border-[#2A3CE8] focus:bg-white focus:outline-none" />
            {!site.items.some((x) => x.cat === cat) && site.cats.length > 1 && <button type="button" aria-label={t("Delete the group {cat}", { cat })} className={ICONB} onClick={() => change((s) => ({ ...s, cats: s.cats.filter((c) => c !== cat) }))}><Trash2 size={18} /></button>}
          </div>
          <ul className={LIST}>
            {site.items.map((x, i) => x.cat === cat && (
              <li key={x.id} className="flex items-center border-b border-[#e4e6ec] last:border-0">
                <button type="button" className={ROW} onClick={() => setOpen(x.id)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {thumb(x.img, 100) ? <img src={thumb(x.img, 100)} alt="" className="h-[38px] w-[48px] shrink-0 rounded-[7px] object-cover" /> : <span className="h-[38px] w-[48px] shrink-0 rounded-[7px] bg-[#e6e8ee]" />}
                  <span className="min-w-0"><span className="block truncate font-medium">{plain(x.name)}</span><span className="block text-[14px] text-[#5b6070]">{x.price == null ? t("Ask us") : `₹${x.price.toLocaleString("en-IN")}`}{x.out ? t(", sold out") : ""}</span></span>
                </button>
                <button type="button" aria-label={t("Move up")} className={ICONB} disabled={!site.items.slice(0, i).some((y) => y.cat === cat)} onClick={() => change((s) => { const to = s.items.findLastIndex((y, k) => k < i && y.cat === cat); const items = [...s.items]; items.splice(to, 0, items.splice(i, 1)[0]); return { ...s, items }; })}><ArrowUp size={18} /></button>
              </li>
            ))}
            <li><button type="button" className="flex min-h-[48px] w-full items-center gap-2 px-3.5 text-[16px] font-semibold text-[#2A3CE8]" onClick={() => { const id = uid(); change((s) => ({ ...s, items: [...s.items, { ...t(BLANK), id, cat, name: t("New {toLowerCase}", { toLowerCase: plain(words.one).toLowerCase() }) }] })); setOpen(id); }}><Plus size={18} aria-hidden />{" "}{t("Add here")}</button></li>
          </ul>
        </div>
      ))}
      <button type="button" className={`${QUIET} w-full`} onClick={() => change((s) => { let name = t("New group"); for (let i = 2; s.cats.includes(name); i++) name = t("New group {i}", { i }); return { ...s, cats: [...s.cats, name] }; })}><Plus size={18} aria-hidden />{" "}{t("Add a group")}</button>
      <details className="mt-6 rounded-[12px] border border-[#dcdfe7] bg-white px-3.5 pb-1"><summary className="min-h-[48px] cursor-pointer py-3 text-[16px] font-medium">{t("Words and booking form")}</summary>
        <div className="space-y-4 pb-4">
          <Pick label={t("What the form asks")} value={words.ask} options={[["trip", t("Date, travellers, pickup")], ["stay", t("Check-in, check-out, guests")], ["visit", t("Day and time")], ["order", t("How many")], ["sponsor", t("How to help")]]} onChange={(v) => change((s) => ({ ...s, words: { ...s.words, ask: v as never } }))} />
          {([["one", t("One of them")], ["many", t("Many of them")], ["per", t("Small text after the price")], ["book", t("Main button, everywhere")], ["list", t("Title above the steps")]] as const).map(([k, label]) => <Text key={k} label={label} value={words[k]} onChange={(v) => change((s) => ({ ...s, words: { ...s.words, [k]: v } }), `words|${k}`)} />)}
        </div>
      </details>
    </div>
  );
}

/* ---------- Articles ---------- */

export function NewsPanel({ site, change, tools, go, openId, setOpen }: Props & { openId: string | null; setOpen: (id: string | null) => void }) {
  const post = site.posts.find((x) => x.id === openId);
  if (post) {
    const i = site.posts.indexOf(post);
    return (
      <div>
        <Back label={t("Articles")} onClick={() => setOpen(null)} />
        <Head title={plain(post.title)} />
        <div className="space-y-5">
          <button type="button" className={`${QUIET} w-full`} onClick={() => go({ kind: "post", id: post.id })}>{t("Open it")}</button>
          <Form fields={fieldWords(POST_FORM)} data={post as unknown as Data} tools={tools} onChange={(k, v) => change((s) => setAt(s, `posts.${i}.${k}`, v), `post|${post.id}|${k}`)} />
          <button type="button" className={`${QUIET} w-full !text-[#b3261e]`} onClick={() => { change((s) => ({ ...s, posts: s.posts.filter((x) => x.id !== post.id) })); setOpen(null); go({ kind: "page", id: site.pages[0].id }); }}><Trash2 size={16} aria-hidden />{" "}{t("Delete this article")}</button>
        </div>
      </div>
    );
  }
  const shown = site.pages.some((p) => p.sections.some((s) => s.type === "news" && !s.hide));
  return (
    <div>
      <Head title={t("Articles")}>{t("Useful answers bring people from Google who don't know you yet.")}</Head>
      {site.posts.length > 0 && <ul className={LIST}>{site.posts.map((x) => <li key={x.id} className="border-b border-[#e4e6ec] last:border-0"><button type="button" className={`${ROW} w-full pe-3`} onClick={() => setOpen(x.id)}><span className="min-w-0"><span className="block truncate font-medium">{plain(x.title)}</span><span className="block text-[14px] text-[#5b6070]">{x.date}</span></span></button></li>)}</ul>}
      <button type="button" className={`${MAINB} mt-4 w-full`} onClick={() => { const id = uid(); change((s) => ({ ...s, posts: [{ id, title: t("New article"), date: new Date().toISOString().slice(0, 10), img: { src: "" }, short: t("What people learn in one sentence."), body: t("Write here.\n\nLeave an empty line between paragraphs.") } as Post, ...s.posts] })); setOpen(id); }}><Plus size={19} aria-hidden />{" "}{t("Write an article")}</button>
      {!shown && site.posts.length > 0 && <p className={`${HINT} mt-4`}>{t("No page shows your articles yet. Add the section \"News and articles\" to a page.")}</p>}
    </div>
  );
}

/* ---------- The business ---------- */

export function BusinessPanel({ site, change, tools, rename }: Props & { rename: (name: string) => void }) {
  const { biz } = site;
  const set = (k: string, v: unknown) => change((s) => setAt(s, `biz.${k}`, v), `biz|${k}`);
  const same = biz.hours.every((h) => h.o === biz.hours[0].o && h.c === biz.hours[0].c && !h.off);
  return (
    <div>
      <Head title={t("Your business")}>{t("These details appear on every page, in the forms and on Google.")}</Head>
      <div className="space-y-5">
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">{t("Name")}</span><input key={biz.name} defaultValue={plain(biz.name)} onBlur={(e) => rename(e.target.value)} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()} className="h-[46px] w-full rounded-[10px] border border-[#c9ccd6] bg-white px-3 text-[16px] outline-none focus:border-[#2A3CE8]" /><span className="mt-1.5 block text-[14px] text-[#5b6070]">{t("Changes everywhere on the website")}</span></label>
        <PhotoField label={t("Logo (instead of the name)")} value={biz.logo} tools={tools} onChange={(v) => set("logo", v.src ? v : undefined)} />
        <Text label={t("One line about you")} value={biz.line} onChange={(v) => set("line", v)} />
        <Text label={t("Phone")} type="tel" value={biz.phone} onChange={(v) => change((s) => ({ ...s, biz: { ...s.biz, phone: v, wa: s.biz.wa === s.biz.phone || !s.biz.wa ? v : s.biz.wa } }), "biz|phone")} />
        <Text label={t("WhatsApp number")} type="tel" value={biz.wa} hint={t("All forms and orders come here")} onChange={(v) => set("wa", v)} />
        <Text label={t("Email")} type="email" value={biz.email} onChange={(v) => set("email", v)} />
        <Text label={t("Address")} area value={biz.address} hint={t("The map uses your name and this address")} onChange={(v) => set("address", v)} />
        <Text label={t("City")} value={biz.city} onChange={(v) => set("city", v)} />
        <div>
          <p className="mb-2 text-[17px] font-semibold">{t("Opening hours")}</p>
          <ul className={`${LIST} px-3`}>
            {biz.hours.map((h, i) => (
              <li key={i} className="flex min-h-[54px] items-center gap-2 border-b border-[#e4e6ec] text-[15px] last:border-0">
                <button type="button" role="switch" aria-checked={!h.off} aria-label={t("{day} open", { day: t(DAYS)[i] })} onClick={() => set(`hours.${i}.off`, !h.off)} className={`w-[52px] rounded-full py-1.5 text-[14px] font-semibold ${h.off ? "bg-[#e4e6ec] text-[#3c4150]" : "bg-[#14183A] text-white"}`}>{t(DAY)[i]}</button>
                {h.off ? <span className="ms-2 text-[#5b6070]">{t("Closed")}</span> : <><input type="time" aria-label={t("{day}, from", { day: t(DAYS)[i] })} value={h.o} onChange={(e) => set(`hours.${i}.o`, e.target.value)} className="min-w-0 flex-1 rounded-[8px] border border-[#c9ccd6] px-1.5 py-1.5" /><span>{t("to")}</span><input type="time" aria-label={t("{day}, till", { day: t(DAYS)[i] })} value={h.c} onChange={(e) => set(`hours.${i}.c`, e.target.value)} className="min-w-0 flex-1 rounded-[8px] border border-[#c9ccd6] px-1.5 py-1.5" /></>}
              </li>
            ))}
          </ul>
          {!same && <button type="button" className={`${QUIET} mt-2 w-full`} onClick={() => change((s) => ({ ...s, biz: { ...s.biz, hours: s.biz.hours.map((h) => ({ ...h, o: s.biz.hours[0].o, c: s.biz.hours[0].c })) } }))}>{t("Use Monday's time for all days")}</button>}
        </div>
        <Text label={t("UPI ID")} value={biz.upi} hint={t("Makes the QR code for payments and donations")} onChange={(v) => set("upi", v.trim())} />
        <Text label={t("Instagram")} type="url" value={biz.insta} onChange={(v) => set("insta", v)} />
        <Text label={t("Facebook")} type="url" value={biz.fb} onChange={(v) => set("fb", v)} />
        <Text label={t("YouTube")} type="url" value={biz.yt} onChange={(v) => set("yt", v)} />
        <Text label={t("Registration, licence or GST line")} value={biz.reg} hint={t("Shown at the bottom of every page")} onChange={(v) => set("reg", v)} />
      </div>
    </div>
  );
}

/* ---------- Extras ---------- */

export function ExtrasPanel({ site, change }: Props) {
  const { fx } = site;
  const set = (k: string, v: unknown) => change((s) => setAt(s, `fx.${k}`, v), `fx|${k}`);
  const card = "rounded-[14px] border border-[#dcdfe7] bg-white p-3.5";
  return (
    <div>
      <Head title={t("Extras")}>{t("Switch on what you need. You can switch it off again.")}</Head>
      <div className="space-y-4">
        <div className={card}><Toggle label={t("Line at the very top")} hint={t("For offers, dates and news")} on={fx.notice.on} onChange={(v) => set("notice.on", v)} />{fx.notice.on && <div className="mt-3 space-y-4"><Text label={t("Text")} value={fx.notice.text} onChange={(v) => set("notice.text", v)} /><Target site={site} value={fx.notice.to || "book"} onChange={(v) => set("notice.to", v)} /></div>}</div>
        <div className={card}><Toggle label={t("Call and WhatsApp bar on phones")} hint={t("Always at the bottom of the screen")} on={fx.bar} onChange={(v) => set("bar", v)} /></div>
        <div className={card}><Toggle label={t("Basket")} hint={t("People collect things and send one order on WhatsApp")} on={fx.basket} onChange={(v) => change((s) => ({ ...s, fx: { ...s.fx, basket: v }, words: v ? { ...s.words, ask: "order" } : s.words }))} /></div>
        <div className={card}><Toggle label={t("Welcome window")} hint={t("Opens once for each visitor")} on={fx.popup.on} onChange={(v) => change((s) => ({ ...s, fx: { ...s.fx, popup: { ...s.fx.popup, on: v, title: s.fx.popup.title || t("Before you go"), text: s.fx.popup.text || t("Write to us, and we answer today."), label: s.fx.popup.label || t("Open WhatsApp") } } }))} />{fx.popup.on && <div className="mt-3 space-y-4"><Text label={t("Title")} value={fx.popup.title} onChange={(v) => set("popup.title", v)} /><Text label={t("Text")} area value={fx.popup.text} onChange={(v) => set("popup.text", v)} /><Text label={t("Words on the button")} value={fx.popup.label} onChange={(v) => set("popup.label", v)} /><Target site={site} value={fx.popup.to} onChange={(v) => set("popup.to", v)} /><Text label={t("Opens after how many seconds")} type="number" value={fx.popup.after} onChange={(v) => set("popup.after", Math.max(2, Number(v) || 8))} /></div>}</div>
        <div className={card}><p className="mb-3 text-[16px] font-medium">{t("Measure your visitors")}</p><div className="space-y-4"><Text label={t("Google Analytics ID")} value={fx.ga} hint={t("Looks like G-XXXXXXX")} onChange={(v) => set("ga", v)} /><Text label={t("Meta Pixel ID")} value={fx.pixel} hint={t("Only numbers, from Meta Events Manager")} onChange={(v) => set("pixel", v)} /></div></div>
        <Pick label={t("Language of the website")} value={site.lang} hint={t("Helps Google and screen readers. It does not translate your text")} options={[["en", t("English")], ["hi", t("Hindi")], ["mr", t("Marathi")], ["gu", t("Gujarati")], ["bn", t("Bengali")], ["ta", t("Tamil")], ["ar", t("Arabic")], ["fr", t("French")], ["de", t("German")]]} onChange={(v) => change((s) => ({ ...s, lang: v }))} />
      </div>
    </div>
  );
}
