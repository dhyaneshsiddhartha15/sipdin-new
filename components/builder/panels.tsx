"use client";

/** The panels on the left of the builder. */

import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, Copy, Eye, EyeOff, Plus, Settings2, Trash2 } from "lucide-react";
import { HEAD } from "@/components/shared/styles";
import { DAYS } from "@/lib/sites/core";
import { DESIGNS } from "@/lib/sites/designs";
import { FONTS, fontCss } from "@/lib/sites/fonts";
import { FORMS, ITEM_FORM, newSection, PAGE_KINDS, PALETTES, POST_FORM } from "@/lib/sites/forms";
import { KINDS } from "@/lib/sites/sections";
import type { Bg, Data, Item, Link, Page, Post, Section, Site, Theme } from "@/lib/sites/types";
import { plain, setAt, slugify, uid } from "@/lib/sites/util";
import { findSection, read, shift, svgIcon, thumb, write } from "./edit";
import { Form, ICONB, IconField, MAINB, PhotoField, Pick, QUIET, Target, Text, Toggle, type Tools } from "./Fields";
import Window from "./Window";

export type View = { kind: "page" | "item" | "post"; id: string };
export type Chosen = { kind: string; at: string; path: string; id: string } | null;
export type Change = (fn: (s: Site) => Site, key?: string) => void;
type Props = { site: Site; change: Change; tools: Tools; go: (view: View) => void };

const TITLE = "text-[22px] font-semibold leading-tight tracking-tight text-[#14161c]";
const HINT = "text-[15px] leading-snug text-[#5b6070]";
const ROW = "flex min-h-[54px] min-w-0 flex-1 items-center gap-3 py-1.5 pl-3.5 text-left text-[16px] text-[#14161c]";
const LIST = "overflow-hidden rounded-[14px] border border-[#dcdfe7] bg-white";

const Head = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="mb-4">
    <h2 className={TITLE} style={HEAD}>{title}</h2>
    {children && <p className={`${HINT} mt-1`}>{children}</p>}
  </div>
);

const Back = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button type="button" onClick={onClick} className="-ml-1.5 mb-2 inline-flex min-h-[40px] items-center gap-1 text-[16px] font-medium text-[#2A3CE8]"><ChevronLeft size={19} aria-hidden /> {label}</button>
);

/* ---------- Sections of this page ---------- */

export function SectionsPanel({ site, change, page, onChoose, onAdd }: { site: Site; change: Change; page: Page; onChoose: (id: string) => void; onAdd: () => void }) {
  const set = (sections: Section[]) => change((s) => ({ ...s, pages: s.pages.map((p) => (p.id === page.id ? { ...p, sections } : p)) }));
  return (
    <div>
      <Head title={plain(page.name)}>Tap a section to change it, or click any text or photo on the website.</Head>
      <ul className={LIST}>
        {page.sections.map((s, i) => {
          const kind = KINDS[s.type];
          return (
            <li key={s.id} className="flex items-center border-b border-[#e4e6ec] last:border-0">
              <button type="button" className={`${ROW} ${s.hide ? "opacity-45" : ""}`} onClick={() => onChoose(s.id)}>
                <span className="text-[#2A3CE8]" dangerouslySetInnerHTML={svgIcon(kind?.icon ?? "check", 20)} />
                <span className="min-w-0"><span className="block truncate font-medium">{kind?.name}</span>{plain(s.d.title) && <span className="block truncate text-[14px] text-[#5b6070]">{plain(s.d.title)}</span>}</span>
              </button>
              <button type="button" aria-label="Move up" disabled={!i} className={ICONB} onClick={() => set(shift(page.sections, i, "up"))}><ArrowUp size={18} /></button>
              <button type="button" aria-label="Move down" disabled={i === page.sections.length - 1} className={ICONB} onClick={() => set(shift(page.sections, i, "down"))}><ArrowDown size={18} /></button>
              <button type="button" aria-label={s.hide ? "Show" : "Hide"} className={ICONB} onClick={() => set(page.sections.map((x) => (x.id === s.id ? { ...x, hide: !x.hide } : x)))}>{s.hide ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </li>
          );
        })}
      </ul>
      <button type="button" className={`${MAINB} mt-4 w-full`} onClick={onAdd}><Plus size={19} aria-hidden /> Add a section</button>
      <span className="sr-only">{site.pages.length} pages</span>
    </div>
  );
}

const GROUPS = ["Start", "Sell", "Tell", "Trust", "Show", "Finish"];

export function AddSection({ site, onAdd, onClose }: { site: Site; onAdd: (type: string, look?: string) => void; onClose: () => void }) {
  return (
    <Window title="Add a section" wide onClose={onClose}>
      {GROUPS.map((g) => (
        <div key={g} className="mb-6 last:mb-0">
          <h3 className="mb-2.5 text-[17px] font-semibold">{g}</h3>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(KINDS).filter(([, k]) => k.group === g).map(([type, k]) => (
              <li key={type}>
                <button type="button" onClick={() => onAdd(type)} className="flex min-h-[62px] w-full items-center gap-3 rounded-[12px] border border-[#dcdfe7] px-4 py-2.5 text-left text-[16px] font-medium hover:border-[#2A3CE8]">
                  <span className="text-[#2A3CE8]" dangerouslySetInnerHTML={svgIcon(k.icon, 24)} />
                  <span>{type === "items" ? `${plain(site.words.many)}, with search and filters` : k.name}{k.looks && <span className="block text-[14px] font-normal text-[#5b6070]">{Object.keys(k.looks).length} looks</span>}</span>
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

const swatch = (t: Theme): [Bg, string, string][] => [["plain", "Light", t.ground], ["tint", "Soft", t.tint], ["dark", "Dark", t.dark], ["accent", "Colour", t.accent]];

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
        <Back label={hit ? "This section" : "Back"} onClick={toSection} />
        <Head title="Photo" />
        <div className="space-y-5">
          <PhotoField label="Photo" value={value as never} tools={tools} onChange={(v) => set(chosen.path, v)} />
          {around && typeof around.to === "string" && <Target site={site} value={around.to} onChange={(to) => set(`${parent}.to`, to)} />}
        </div>
      </div>
    );
  }
  if (chosen.kind === "button") {
    const link = value as Link | undefined;
    return (
      <div>
        <Back label={hit ? "This section" : "Back"} onClick={toSection} />
        <Head title="Button" />
        {link ? (
          <div className="space-y-5">
            <Text label="Words on it" value={link.label} onChange={(v) => set(`${chosen.path}.label`, v)} />
            <Target site={site} value={link.to} onChange={(to) => set(`${chosen.path}.to`, to)} />
            <button type="button" className={`${QUIET} w-full !text-[#b3261e]`} onClick={() => { set(chosen.path, undefined); toSection(); }}><Trash2 size={17} aria-hidden /> Remove this button</button>
          </div>
        ) : <p className={HINT}>This button was removed.</p>}
      </div>
    );
  }
  if (chosen.kind === "icon") {
    return <div><Back label="This section" onClick={toSection} /><Head title="Icon" /><IconField label="Icon" value={String(value ?? "")} onChange={(v) => set(chosen.path, v)} /></div>;
  }
  if (!hit) return null;

  const s = hit.section;
  const kind = KINDS[s.type];
  const look = s.v ?? Object.keys(kind.looks ?? { a: 1 })[0];
  const patch = (p: Partial<Section>) => change((x) => ({ ...x, pages: x.pages.map((pg, i) => (i === hit.page ? { ...pg, sections: pg.sections.map((y) => (y.id === s.id ? { ...y, ...p } : y)) } : pg)) }));
  return (
    <div>
      <Back label="All sections" onClick={() => choose(null)} />
      <Head title={kind.name} />
      <div className="space-y-6">
        {kind.looks && (
          <div role="group" aria-label="Look">
            <p className="mb-2 text-[17px] font-semibold">Look</p>
            <div className="flex flex-wrap gap-2">{Object.entries(kind.looks).map(([v, name]) => <button key={v} type="button" aria-pressed={look === v} onClick={() => patch({ v })} className={`min-h-[42px] rounded-full px-4 text-[15px] font-semibold ${look === v ? "bg-[#14183A] text-white" : "border border-[#c9ccd6] bg-white"}`}>{name}</button>)}</div>
          </div>
        )}
        <div role="group" aria-label="Background">
          <p className="mb-2 text-[17px] font-semibold">Background</p>
          <div className="grid grid-cols-4 gap-2">{swatch(site.theme).map(([bg, name, colour]) => { const on = (s.bg ?? "plain") === bg; return <button key={bg} type="button" aria-pressed={on} onClick={() => patch({ bg })} className="text-[14px] font-medium"><span className={`mb-1 block h-[44px] rounded-[10px] border border-black/15 ${on ? "outline outline-[3px] outline-offset-2 outline-[#2A3CE8]" : ""}`} style={{ background: colour }} />{name}</button>; })}</div>
        </div>
        {s.type === "items" || s.type === "menu" ? <button type="button" className={`${QUIET} w-full`} onClick={() => choose({ kind: "list", at: "", path: "", id: "" })}>Change the {plain(site.words.many).toLowerCase()} and prices</button> : null}
        {s.type === "contact" || s.type === "form" ? <button type="button" className={`${QUIET} w-full`} onClick={() => choose({ kind: "business", at: "", path: "", id: "" })}>Change phone, address and hours</button> : null}
        {s.type === "news" ? <button type="button" className={`${QUIET} w-full`} onClick={() => choose({ kind: "news", at: "", path: "", id: "" })}>Change the articles</button> : null}
        <Form fields={FORMS[s.type] ?? []} data={s.d} look={look} tools={tools} onChange={(k, v) => change((x) => write(x, s.id, k, v), `${s.id}|${k}`)} />
        <Pick label="Space above and below" value={s.gap ?? ""} options={[["s", "Small"], ["", "Normal"], ["l", "Large"]]} onChange={(v) => patch({ gap: (v || undefined) as Section["gap"] })} />
        <div className="grid grid-cols-3 gap-2 border-t border-[#e4e6ec] pt-5">
          <button type="button" className={`${QUIET} !px-2`} onClick={() => act("copy", s.id)}><Copy size={16} aria-hidden /> Copy</button>
          <button type="button" className={`${QUIET} !px-2`} onClick={() => act("hide", s.id)}>{s.hide ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />} {s.hide ? "Show" : "Hide"}</button>
          <button type="button" className={`${QUIET} !px-2 !text-[#b3261e]`} onClick={() => act("delete", s.id)}><Trash2 size={16} aria-hidden /> Delete</button>
        </div>
        <button type="button" className="sr-only" onClick={() => go({ kind: "page", id: site.pages[hit.page].id })}>Show it on its page</button>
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
        <Back label="All pages" onClick={() => setOpen(null)} />
        <Head title={plain(page.name)} />
        <div className="space-y-5">
          <Text label="Name in the menu" value={page.name} onChange={(v) => patch({ name: v }, "name")} />
          {!home && <Toggle label="Show it in the menu" on={page.menu} onChange={(on) => patch({ menu: on }, "menu")} />}
          {!home && (
            <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">Address</span>
              <span className="flex items-center overflow-hidden rounded-[10px] border border-[#c9ccd6] bg-white"><span className="border-r border-[#e4e6ec] bg-[#f4f5f8] px-2.5 py-2.5 text-[15px] text-[#5b6070]">/</span>
                <input key={page.slug} defaultValue={page.slug} onBlur={(e) => { const slug = freeSlug(site, e.target.value || page.name, page.id); change((s) => moveLinks({ ...s, pages: s.pages.map((x) => (x.id === page.id ? { ...x, slug } : x)) }, page.slug, slug)); }} className="h-[44px] w-full px-2.5 text-[16px] outline-none" /></span></label>
          )}
          <div className="rounded-[12px] bg-[#f4f5f8] p-3.5">
            <p className="text-[17px] font-semibold">On Google</p>
            <div className="mt-3 space-y-4">
              <Text label="Title" value={title} max={90} hint={`${title.length} letters. Google shows about 60.`} onChange={(v) => patch({ title: v }, "title")} />
              <Text label="Description" area value={page.about ?? ""} hint={`${(page.about ?? "").length} letters. Google shows about 155.`} onChange={(v) => patch({ about: v }, "about")} />
            </div>
          </div>
          {!home && (
            <button type="button" className={`${QUIET} w-full !text-[#b3261e]`} onClick={() => { change((s) => ({ ...moveLinks(s, page.slug, "home"), pages: moveLinks(s, page.slug, "home").pages.filter((x) => x.id !== page.id) })); setOpen(null); go({ kind: "page", id: site.pages[0].id }); }}><Trash2 size={17} aria-hidden /> Delete this page</button>
          )}
        </div>
      </div>
    );
  }
  return (
    <div>
      <Head title="Pages">The order here is the order in your menu.</Head>
      <ul className={LIST}>
        {site.pages.map((p, i) => (
          <li key={p.id} className={`flex items-center border-b border-[#e4e6ec] last:border-0 ${view.kind === "page" && view.id === p.id ? "bg-[#eef0fe]" : ""}`}>
            <button type="button" className={ROW} aria-current={view.id === p.id ? "page" : undefined} onClick={() => go({ kind: "page", id: p.id })}><span className="min-w-0"><span className="block truncate font-medium">{plain(p.name)}</span>{!p.menu && p.slug !== "home" && <span className="block text-[14px] text-[#5b6070]">Not in the menu</span>}</span></button>
            <button type="button" aria-label="Move up" disabled={i < 2} className={ICONB} onClick={() => change((s) => ({ ...s, pages: shift(s.pages, i, "up") }))}><ArrowUp size={18} /></button>
            <button type="button" aria-label="Move down" disabled={!i || i === site.pages.length - 1} className={ICONB} onClick={() => change((s) => ({ ...s, pages: shift(s.pages, i, "down") }))}><ArrowDown size={18} /></button>
            <button type="button" aria-label={`Settings of ${plain(p.name)}`} className={ICONB} onClick={() => { setOpen(p.id); go({ kind: "page", id: p.id }); }}><Settings2 size={18} /></button>
          </li>
        ))}
      </ul>
      <button type="button" className={`${MAINB} mt-4 w-full`} onClick={() => setAdding(true)}><Plus size={19} aria-hidden /> Add a page</button>
      {adding && (
        <Window title="Add a page" onClose={() => setAdding(false)}>
          <ul className="grid grid-cols-2 gap-2.5">
            {PAGE_KINDS.map(([name, slug, kinds]) => (
              <li key={name}><button type="button" className={`${QUIET} min-h-[58px] w-full`} onClick={() => { const id = uid(); change((s) => ({ ...s, pages: [...s.pages, { id, slug: freeSlug(s, slug), name: name === "Empty page" ? "New page" : name, menu: true, sections: kinds.map((k) => newSection(s, k)) }] })); setAdding(false); go({ kind: "page", id }); }}>{name}</button></li>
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
  const t = site.theme;
  const set = (p: Partial<Theme>, key = "") => change((s) => ({ ...s, theme: { ...s.theme, ...p } }), key && `theme|${key}`);
  const chips = <K extends keyof Theme>(label: string, key: K, options: [Theme[K], string][]) => (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-[17px] font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">{options.map(([v, name]) => <button key={String(v)} type="button" aria-pressed={t[key] === v} onClick={() => set({ [key]: v } as Partial<Theme>)} className={`min-h-[42px] rounded-full px-4 text-[15px] font-semibold ${t[key] === v ? "bg-[#14183A] text-white" : "border border-[#c9ccd6] bg-white"}`}>{name}</button>)}</div>
    </div>
  );
  return (
    <div>
      <style>{Object.keys(FONTS).map((k) => fontCss(k, "/fonts/sites/")).join("")}</style>
      <Head title="Look">Letters stay easy to read on every colour. The builder takes care of that.</Head>
      <div className="space-y-7">
        <div>
          <p className="mb-2 text-[17px] font-semibold">Colours</p>
          <ul className="grid grid-cols-3 gap-2.5">
            {PALETTES.map(([name, [ink, ground, tint, dark, accent, second]]) => {
              const on = accent.toLowerCase() === t.accent.toLowerCase() && dark.toLowerCase() === t.dark.toLowerCase();
              return <li key={name}><button type="button" aria-pressed={on} onClick={() => set({ ink, ground, tint, dark, accent, second })} className="w-full text-[14px] font-medium"><span className={`mb-1 flex h-[46px] overflow-hidden rounded-[10px] border border-black/15 ${on ? "outline outline-[3px] outline-offset-2 outline-[#2A3CE8]" : ""}`}>{[dark, accent, second, tint].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</span>{name}</button></li>;
            })}
          </ul>
          <details className="mt-3 rounded-[12px] border border-[#dcdfe7] bg-white px-3.5"><summary className="min-h-[48px] cursor-pointer py-3 text-[16px] font-medium">Your own colours</summary>
            <Colour label="Main colour, buttons" value={t.accent} onChange={(accent) => set({ accent }, "accent")} />
            <Colour label="Second colour, labels" value={t.second} onChange={(second) => set({ second }, "second")} />
            <Colour label="Background" value={t.ground} onChange={(ground) => set({ ground }, "ground")} />
            <Colour label="Soft background" value={t.tint} onChange={(tint) => set({ tint }, "tint")} />
            <Colour label="Dark parts" value={t.dark} onChange={(dark) => set({ dark }, "dark")} />
            <Colour label="Letters" value={t.ink} onChange={(ink) => set({ ink }, "ink")} />
          </details>
        </div>
        <div>
          <p className="mb-2 text-[17px] font-semibold">Letters</p>
          <ul className={LIST}>
            {Object.entries(FONTS).map(([key, f]) => (
              <li key={key} className="border-b border-[#e4e6ec] last:border-0"><button type="button" aria-pressed={t.font === key} onClick={() => set({ font: key })} className={`flex min-h-[60px] w-full items-center justify-between gap-3 px-3.5 text-left ${t.font === key ? "bg-[#eef0fe]" : ""}`}><span className="truncate text-[23px] leading-tight" style={{ fontFamily: `"${f.head}"`, fontWeight: f.weight, textTransform: f.upper ? "uppercase" : undefined }}>{key === "hindi" ? "नमस्ते Hello" : plain(site.biz.name).slice(0, 16)}</span><span className="shrink-0 text-[14px] text-[#5b6070]">{f.name}</span></button></li>
            ))}
          </ul>
        </div>
        <label className="block"><span className="mb-2 block text-[17px] font-semibold">Round corners</span><input type="range" min={0} max={36} value={t.radius} onChange={(e) => set({ radius: Number(e.target.value) }, "radius")} className="h-[40px] w-full accent-[#2A3CE8]" /></label>
        {chips("Buttons", "btn", [["pill", "Round"], ["soft", "Soft"], ["square", "Square"]])}
        {chips("Cards", "card", [["line", "Thin line"], ["shadow", "Shadow"], ["flat", "Flat"]])}
        {chips("Menu bar", "bar", [["solid", "Simple"], ["float", "Floating"], ["over", "On the photo"]])}
        {chips("Edge between colours", "edge", [["none", "Straight"], ["ridge", "Mountains"], ["wave", "Waves"], ["scallop", "Scallops"], ["slant", "Slant"]])}
        <div>
          <p className="mb-1 text-[17px] font-semibold">Borrow a whole look</p>
          <p className={`${HINT} mb-2.5`}>Your words and photos stay. Colours, letters and shapes change.</p>
          <div className="grid grid-cols-4 gap-2">{LOOKS.map(([key, name]) => <button key={key} type="button" className={`${QUIET} !px-1 !text-[14px]`} onClick={() => change((s) => ({ ...s, theme: { ...DESIGNS[key].theme } }))}>{name}</button>)}</div>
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
          <button type="button" className={`${QUIET} w-full`} onClick={() => go({ kind: "item", id: item.id })}>Open its own page</button>
          <Pick label="Group" value={item.cat} options={site.cats.map((c): [string, string] => [c, c])} onChange={(v) => set("cat", v)} />
          {(site.design === "cafe" || item.veg != null) && <Pick label="Food mark" value={item.veg == null ? "" : item.veg ? "veg" : "non"} options={[["", "No mark"], ["veg", "Vegetarian"], ["non", "Not vegetarian"]]} onChange={(v) => set("veg", v === "" ? undefined : v === "veg")} />}
          <Form fields={ITEM_FORM} data={item as unknown as Data} tools={tools} onChange={set} />
          <div className="grid grid-cols-2 gap-2 border-t border-[#e4e6ec] pt-5">
            <button type="button" className={QUIET} onClick={() => { const id = uid(); change((s) => ({ ...s, items: shift(s.items, i, "copy", (x) => ({ ...(JSON.parse(JSON.stringify(x)) as Item), id, name: `${plain(x.name)} (copy)` })) })); setOpen(id); }}><Copy size={16} aria-hidden /> Copy</button>
            <button type="button" className={`${QUIET} !text-[#b3261e]`} onClick={() => { change((s) => ({ ...s, items: s.items.filter((x) => x.id !== item.id) })); setOpen(null); go({ kind: "page", id: site.pages[0].id }); }}><Trash2 size={16} aria-hidden /> Delete</button>
          </div>
        </div>
      </div>
    );
  }
  const renameCat = (from: string, to: string) => change((s) => ({ ...s, cats: s.cats.map((c) => (c === from ? to : c)), items: s.items.map((x) => (x.cat === from ? { ...x, cat: to } : x)), pages: JSON.parse(JSON.stringify(s.pages).split(`"cat":${JSON.stringify(from)}`).join(`"cat":${JSON.stringify(to)}`)) as Page[] }));
  return (
    <div>
      <Head title={plain(words.many)}>Every one gets its own page, with photos and a booking form.</Head>
      {site.cats.map((cat) => (
        <div key={cat} className="mb-5">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <input aria-label="Name of this group" key={cat} defaultValue={cat} onBlur={(e) => { const to = e.target.value.trim(); if (to && to !== cat && !site.cats.includes(to)) renameCat(cat, to); else e.target.value = cat; }} className="min-w-0 flex-1 rounded-[8px] border border-transparent bg-transparent px-1 py-1.5 text-[17px] font-semibold hover:border-[#c9ccd6] focus:border-[#2A3CE8] focus:bg-white focus:outline-none" />
            {!site.items.some((x) => x.cat === cat) && site.cats.length > 1 && <button type="button" aria-label={`Delete the group ${cat}`} className={ICONB} onClick={() => change((s) => ({ ...s, cats: s.cats.filter((c) => c !== cat) }))}><Trash2 size={18} /></button>}
          </div>
          <ul className={LIST}>
            {site.items.map((x, i) => x.cat === cat && (
              <li key={x.id} className="flex items-center border-b border-[#e4e6ec] last:border-0">
                <button type="button" className={ROW} onClick={() => setOpen(x.id)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {thumb(x.img, 100) ? <img src={thumb(x.img, 100)} alt="" className="h-[38px] w-[48px] shrink-0 rounded-[7px] object-cover" /> : <span className="h-[38px] w-[48px] shrink-0 rounded-[7px] bg-[#e6e8ee]" />}
                  <span className="min-w-0"><span className="block truncate font-medium">{plain(x.name)}</span><span className="block text-[14px] text-[#5b6070]">{x.price == null ? "Ask us" : `₹${x.price.toLocaleString("en-IN")}`}{x.out ? ", sold out" : ""}</span></span>
                </button>
                <button type="button" aria-label="Move up" className={ICONB} disabled={!site.items.slice(0, i).some((y) => y.cat === cat)} onClick={() => change((s) => { const to = s.items.findLastIndex((y, k) => k < i && y.cat === cat); const items = [...s.items]; items.splice(to, 0, items.splice(i, 1)[0]); return { ...s, items }; })}><ArrowUp size={18} /></button>
              </li>
            ))}
            <li><button type="button" className="flex min-h-[48px] w-full items-center gap-2 px-3.5 text-[16px] font-semibold text-[#2A3CE8]" onClick={() => { const id = uid(); change((s) => ({ ...s, items: [...s.items, { ...BLANK, id, cat, name: `New ${plain(words.one).toLowerCase()}` }] })); setOpen(id); }}><Plus size={18} aria-hidden /> Add here</button></li>
          </ul>
        </div>
      ))}
      <button type="button" className={`${QUIET} w-full`} onClick={() => change((s) => { let name = "New group"; for (let i = 2; s.cats.includes(name); i++) name = `New group ${i}`; return { ...s, cats: [...s.cats, name] }; })}><Plus size={18} aria-hidden /> Add a group</button>
      <details className="mt-6 rounded-[12px] border border-[#dcdfe7] bg-white px-3.5 pb-1"><summary className="min-h-[48px] cursor-pointer py-3 text-[16px] font-medium">Words and booking form</summary>
        <div className="space-y-4 pb-4">
          <Pick label="What the form asks" value={words.ask} options={[["trip", "Date, travellers, pickup"], ["stay", "Check-in, check-out, guests"], ["visit", "Day and time"], ["order", "How many"], ["sponsor", "How to help"]]} onChange={(v) => change((s) => ({ ...s, words: { ...s.words, ask: v as never } }))} />
          {([["one", "One of them"], ["many", "Many of them"], ["per", "Small text after the price"], ["book", "Main button, everywhere"], ["list", "Title above the steps"]] as const).map(([k, label]) => <Text key={k} label={label} value={words[k]} onChange={(v) => change((s) => ({ ...s, words: { ...s.words, [k]: v } }), `words|${k}`)} />)}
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
        <Back label="Articles" onClick={() => setOpen(null)} />
        <Head title={plain(post.title)} />
        <div className="space-y-5">
          <button type="button" className={`${QUIET} w-full`} onClick={() => go({ kind: "post", id: post.id })}>Open it</button>
          <Form fields={POST_FORM} data={post as unknown as Data} tools={tools} onChange={(k, v) => change((s) => setAt(s, `posts.${i}.${k}`, v), `post|${post.id}|${k}`)} />
          <button type="button" className={`${QUIET} w-full !text-[#b3261e]`} onClick={() => { change((s) => ({ ...s, posts: s.posts.filter((x) => x.id !== post.id) })); setOpen(null); go({ kind: "page", id: site.pages[0].id }); }}><Trash2 size={16} aria-hidden /> Delete this article</button>
        </div>
      </div>
    );
  }
  const shown = site.pages.some((p) => p.sections.some((s) => s.type === "news" && !s.hide));
  return (
    <div>
      <Head title="Articles">Useful answers bring people from Google who don&apos;t know you yet.</Head>
      {site.posts.length > 0 && <ul className={LIST}>{site.posts.map((x) => <li key={x.id} className="border-b border-[#e4e6ec] last:border-0"><button type="button" className={`${ROW} w-full pr-3`} onClick={() => setOpen(x.id)}><span className="min-w-0"><span className="block truncate font-medium">{plain(x.title)}</span><span className="block text-[14px] text-[#5b6070]">{x.date}</span></span></button></li>)}</ul>}
      <button type="button" className={`${MAINB} mt-4 w-full`} onClick={() => { const id = uid(); change((s) => ({ ...s, posts: [{ id, title: "New article", date: new Date().toISOString().slice(0, 10), img: { src: "" }, short: "What people learn in one sentence.", body: "Write here.\n\nLeave an empty line between paragraphs." } as Post, ...s.posts] })); setOpen(id); }}><Plus size={19} aria-hidden /> Write an article</button>
      {!shown && site.posts.length > 0 && <p className={`${HINT} mt-4`}>No page shows your articles yet. Add the section &quot;News and articles&quot; to a page.</p>}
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
      <Head title="Your business">These details appear on every page, in the forms and on Google.</Head>
      <div className="space-y-5">
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">Name</span><input key={biz.name} defaultValue={plain(biz.name)} onBlur={(e) => rename(e.target.value)} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()} className="h-[46px] w-full rounded-[10px] border border-[#c9ccd6] bg-white px-3 text-[16px] outline-none focus:border-[#2A3CE8]" /><span className="mt-1.5 block text-[14px] text-[#5b6070]">Changes everywhere on the website</span></label>
        <PhotoField label="Logo (instead of the name)" value={biz.logo} tools={tools} onChange={(v) => set("logo", v.src ? v : undefined)} />
        <Text label="One line about you" value={biz.line} onChange={(v) => set("line", v)} />
        <Text label="Phone" type="tel" value={biz.phone} onChange={(v) => change((s) => ({ ...s, biz: { ...s.biz, phone: v, wa: s.biz.wa === s.biz.phone || !s.biz.wa ? v : s.biz.wa } }), "biz|phone")} />
        <Text label="WhatsApp number" type="tel" value={biz.wa} hint="All forms and orders come here" onChange={(v) => set("wa", v)} />
        <Text label="Email" type="email" value={biz.email} onChange={(v) => set("email", v)} />
        <Text label="Address" area value={biz.address} hint="The map uses your name and this address" onChange={(v) => set("address", v)} />
        <Text label="City" value={biz.city} onChange={(v) => set("city", v)} />
        <div>
          <p className="mb-2 text-[17px] font-semibold">Opening hours</p>
          <ul className={`${LIST} px-3`}>
            {biz.hours.map((h, i) => (
              <li key={i} className="flex min-h-[54px] items-center gap-2 border-b border-[#e4e6ec] text-[15px] last:border-0">
                <button type="button" role="switch" aria-checked={!h.off} aria-label={`${DAYS[i]} open`} onClick={() => set(`hours.${i}.off`, !h.off)} className={`w-[52px] rounded-full py-1.5 text-[14px] font-semibold ${h.off ? "bg-[#e4e6ec] text-[#3c4150]" : "bg-[#14183A] text-white"}`}>{DAYS[i].slice(0, 3)}</button>
                {h.off ? <span className="ml-2 text-[#5b6070]">Closed</span> : <><input type="time" aria-label={`${DAYS[i]}, from`} value={h.o} onChange={(e) => set(`hours.${i}.o`, e.target.value)} className="min-w-0 flex-1 rounded-[8px] border border-[#c9ccd6] px-1.5 py-1.5" /><span>to</span><input type="time" aria-label={`${DAYS[i]}, till`} value={h.c} onChange={(e) => set(`hours.${i}.c`, e.target.value)} className="min-w-0 flex-1 rounded-[8px] border border-[#c9ccd6] px-1.5 py-1.5" /></>}
              </li>
            ))}
          </ul>
          {!same && <button type="button" className={`${QUIET} mt-2 w-full`} onClick={() => change((s) => ({ ...s, biz: { ...s.biz, hours: s.biz.hours.map((h) => ({ ...h, o: s.biz.hours[0].o, c: s.biz.hours[0].c })) } }))}>Use Monday&apos;s time for all days</button>}
        </div>
        <Text label="UPI ID" value={biz.upi} hint="Makes the QR code for payments and donations" onChange={(v) => set("upi", v.trim())} />
        <Text label="Instagram" type="url" value={biz.insta} onChange={(v) => set("insta", v)} />
        <Text label="Facebook" type="url" value={biz.fb} onChange={(v) => set("fb", v)} />
        <Text label="YouTube" type="url" value={biz.yt} onChange={(v) => set("yt", v)} />
        <Text label="Registration, licence or GST line" value={biz.reg} hint="Shown at the bottom of every page" onChange={(v) => set("reg", v)} />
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
      <Head title="Extras">Switch on what you need. You can switch it off again.</Head>
      <div className="space-y-4">
        <div className={card}><Toggle label="Line at the very top" hint="For offers, dates and news" on={fx.notice.on} onChange={(v) => set("notice.on", v)} />{fx.notice.on && <div className="mt-3 space-y-4"><Text label="Text" value={fx.notice.text} onChange={(v) => set("notice.text", v)} /><Target site={site} value={fx.notice.to || "book"} onChange={(v) => set("notice.to", v)} /></div>}</div>
        <div className={card}><Toggle label="Call and WhatsApp bar on phones" hint="Always at the bottom of the screen" on={fx.bar} onChange={(v) => set("bar", v)} /></div>
        <div className={card}><Toggle label="Basket" hint="People collect things and send one order on WhatsApp" on={fx.basket} onChange={(v) => change((s) => ({ ...s, fx: { ...s.fx, basket: v }, words: v ? { ...s.words, ask: "order" } : s.words }))} /></div>
        <div className={card}><Toggle label="Welcome window" hint="Opens once for each visitor" on={fx.popup.on} onChange={(v) => change((s) => ({ ...s, fx: { ...s.fx, popup: { ...s.fx.popup, on: v, title: s.fx.popup.title || "Before you go", text: s.fx.popup.text || "Write to us, and we answer today.", label: s.fx.popup.label || "Open WhatsApp" } } }))} />{fx.popup.on && <div className="mt-3 space-y-4"><Text label="Title" value={fx.popup.title} onChange={(v) => set("popup.title", v)} /><Text label="Text" area value={fx.popup.text} onChange={(v) => set("popup.text", v)} /><Text label="Words on the button" value={fx.popup.label} onChange={(v) => set("popup.label", v)} /><Target site={site} value={fx.popup.to} onChange={(v) => set("popup.to", v)} /><Text label="Opens after how many seconds" type="number" value={fx.popup.after} onChange={(v) => set("popup.after", Math.max(2, Number(v) || 8))} /></div>}</div>
        <div className={card}><p className="mb-3 text-[16px] font-medium">Measure your visitors</p><div className="space-y-4"><Text label="Google Analytics ID" value={fx.ga} hint="Looks like G-XXXXXXX" onChange={(v) => set("ga", v)} /><Text label="Meta Pixel ID" value={fx.pixel} hint="Only numbers, from Meta Events Manager" onChange={(v) => set("pixel", v)} /></div></div>
        <Pick label="Language of the website" value={site.lang} hint="Helps Google and screen readers. It does not translate your text" options={[["en", "English"], ["hi", "Hindi"], ["mr", "Marathi"], ["gu", "Gujarati"], ["bn", "Bengali"], ["ta", "Tamil"], ["ar", "Arabic"], ["fr", "French"], ["de", "German"]]} onChange={(v) => change((s) => ({ ...s, lang: v }))} />
      </div>
    </div>
  );
}
