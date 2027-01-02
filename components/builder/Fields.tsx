"use client";

/** Form fields of the builder. One field for every kind of thing that can be changed. */

import { lang, t } from "#i18n";
import { useId, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Copy, ImagePlus, Plus, Trash2 } from "lucide-react";
import type { Field } from "@/lib/sites/forms";
import { ICON_NAMES } from "@/lib/sites/icons";
import type { Data, Img, Link, Site } from "@/lib/sites/types";
import { plain } from "@/lib/sites/util";
import { shift, svgIcon, thumb, toField } from "./edit";

export const INPUT = "w-full rounded-[10px] border border-[#c9ccd6] bg-white px-3 text-[16px] text-[#14161c] outline-none transition-shadow focus:border-[#2A3CE8] focus:shadow-[0_0_0_3px_rgba(42,60,232,0.18)]";
export const QUIET = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-[#c9ccd6] bg-white px-4 text-[15px] font-semibold text-[#14161c] transition-colors hover:border-[#14161c] disabled:opacity-40";
export const MAINB = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#2A3CE8] px-5 text-[16px] font-semibold text-white transition-colors hover:bg-[#1F2DB8] disabled:opacity-50";
export const ICONB = "grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[9px] text-[#3c4150] transition-colors hover:bg-[#eceef4] disabled:opacity-30 disabled:hover:bg-transparent";

export type Tools = { site: Site; pickPhoto: (now: Img | undefined, done: (img: Img) => void) => void };

export function Row({ label, hint, children, id }: { label: string; hint?: string; children: ReactNode; id?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">{label}</label>
      {children}
      {hint && <p className="mt-1.5 text-[14px] leading-snug text-[#5b6070]">{hint}</p>}
    </div>
  );
}

export function Text({ label, value, onChange, hint, area, type = "text", max }: { label: string; value: unknown; onChange: (v: string) => void; hint?: string; area?: boolean; type?: string; max?: number }) {
  const id = useId();
  const text = toField(value);
  return (
    <Row label={label} hint={hint} id={id}>
      {area ? (
        <textarea id={id} value={text} rows={Math.min(12, Math.max(3, Math.ceil(text.length / 38) + text.split("\n").length - 1))} onChange={(e) => onChange(e.target.value)} className={`${INPUT} py-2.5 leading-snug`} />
      ) : (
        <input id={id} type={type} value={text} maxLength={max} onChange={(e) => onChange(e.target.value)} className={`${INPUT} h-[46px]`} />
      )}
    </Row>
  );
}

function Num({ label, value, onChange, hint, min }: { label: string; value: unknown; onChange: (v: number | undefined) => void; hint?: string; min?: number }) {
  const id = useId();
  return (
    <Row label={label} hint={hint} id={id}>
      <input id={id} type="number" inputMode="numeric" min={min} value={value == null ? "" : String(value)} onChange={(e) => onChange(e.target.value === "" ? undefined : Math.max(min ?? -Infinity, Number(e.target.value)))} className={`${INPUT} h-[46px]`} />
    </Row>
  );
}

export function Toggle({ label, on, onChange, hint }: { label: string; on: boolean; onChange: (on: boolean) => void; hint?: string }) {
  return (
    <div>
      <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex min-h-[44px] w-full items-center justify-between gap-4 text-start text-[16px] font-medium text-[#14161c]">
        {label}
        <span className={`relative h-[30px] w-[50px] shrink-0 rounded-full transition-colors ${on ? "bg-[#2A3CE8]" : "bg-[#a9aebd]"}`}>
          <span className={`absolute top-[3px] h-[24px] w-[24px] rounded-full bg-white shadow transition-[left] ${on ? "start-[23px]" : "start-[3px]"}`} />
        </span>
      </button>
      {hint && <p className="text-[14px] leading-snug text-[#5b6070]">{hint}</p>}
    </div>
  );
}

export function Pick({ label, value, options, onChange, hint }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void; hint?: string }) {
  const id = useId();
  return (
    <Row label={label} hint={hint} id={id}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${INPUT} h-[46px] pe-8`}>
        {options.map(([v, name]) => <option key={v} value={v}>{name}</option>)}
      </select>
    </Row>
  );
}

/** Where a button goes. */
export function Target({ site, value, onChange, label = t("When tapped") }: { site: Site; value: string; onChange: (to: string) => void; label?: string }) {
  const id = useId();
  const web = /^https?:/i.test(value) || value === "https://";
  const known = web ? "web" : value.startsWith("wa:") ? "wa-text" : value.startsWith("book:") ? "book" : value;
  return (
    <div className="space-y-3">
      <Row label={label} id={id}>
        <select id={id} value={known} onChange={(e) => onChange(e.target.value === "web" ? "https://" : e.target.value === "wa-text" ? `wa:${t("Namaste, ")}` : e.target.value)} className={`${INPUT} h-[46px] pe-8`}>
          <optgroup label={t("People reach you")}>
            <option value="book">{t("Opens the booking form")}</option>
            <option value="wa">{t("Opens WhatsApp")}</option>
            <option value="wa-text">{t("Opens WhatsApp with your text")}</option>
            <option value="tel">{t("Calls you")}</option>
            <option value="mail">{t("Writes an email")}</option>
            <option value="map">{t("Opens Google Maps")}</option>
          </optgroup>
          <optgroup label={t("Pages")}>{site.pages.map((p) => <option key={p.id} value={`page:${p.slug}`}>{plain(p.name)}</option>)}</optgroup>
          {site.items.length > 0 && <optgroup label={plain(site.words.many)}>{site.items.map((x) => <option key={x.id} value={`item:${x.id}`}>{plain(x.name)}</option>)}</optgroup>}
          {site.posts.length > 0 && <optgroup label={t("Articles")}>{site.posts.map((x) => <option key={x.id} value={`post:${x.id}`}>{plain(x.title)}</option>)}</optgroup>}
          <optgroup label={t("Somewhere else")}><option value="web">{t("Another website")}</option></optgroup>
          {known.startsWith("#") && <option value={known}>{t("A place on this page")}</option>}
        </select>
      </Row>
      {web && <Text label={t("Web address")} value={value} type="url" onChange={(v) => onChange(/^https?:/i.test(v) ? v : `https://${v.replace(/^h?t?t?p?s?:?\/*/i, "")}`)} />}
      {value.startsWith("wa:") && <Text label={t("The message people send you")} area value={value.slice(3)} onChange={(v) => onChange(`wa:${v}`)} />}
    </div>
  );
}

function LinkField({ label, value, onChange, site }: { label: string; value: Link | undefined; onChange: (v: Link | undefined) => void; site: Site }) {
  return (
    <div className="rounded-[12px] bg-[#f4f5f8] p-3.5">
      <Toggle label={label} on={!!value} onChange={(on) => onChange(on ? { label: plain(site.words.book), to: "book" } : undefined)} />
      {value && (
        <div className="mt-2 space-y-3">
          <Text label={t("Words on it")} value={value.label} onChange={(v) => onChange({ ...value, label: v })} />
          <Target site={site} value={value.to} onChange={(to) => onChange({ ...value, to })} />
        </div>
      )}
    </div>
  );
}

export function PhotoField({ label, value, onChange, tools }: { label: string; value: Img | undefined; onChange: (v: Img) => void; tools: Tools }) {
  const src = thumb(value, 240);
  return (
    <div>
      <p className="mb-1.5 text-[15px] font-medium text-[#3c4150]">{label}</p>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => tools.pickPhoto(value, onChange)} aria-label={t("{label}: choose a photo", { label })} className="relative grid h-[76px] w-[104px] shrink-0 place-items-center overflow-hidden rounded-[10px] border border-[#c9ccd6] bg-[#eceef4] text-[#5b6070]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {src ? <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <ImagePlus size={24} aria-hidden />}
        </button>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={QUIET} onClick={() => tools.pickPhoto(value, onChange)}>{src ? t("Change") : t("Choose")}</button>
          {src && <button type="button" className={QUIET} onClick={() => onChange({ src: "" })}>{t("Remove")}</button>}
        </div>
      </div>
    </div>
  );
}

const iconName = (name: string) => { const words = name.replace(/-/g, " "); return lang() === "ar" ? t(`icon ${words}`) : words; };

export function IconField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <p className="mb-1.5 text-[15px] font-medium text-[#3c4150]">{label}</p>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`${QUIET} !justify-between min-w-[132px]`}>
        <span dangerouslySetInnerHTML={svgIcon(value || "check")} />
        {open ? t("Close") : t("Change")}
      </button>
      {open && (
        <div className="mt-2 grid max-h-[232px] grid-cols-6 gap-1 overflow-y-auto rounded-[12px] border border-[#dcdfe7] bg-white p-1.5">
          {ICON_NAMES.map((name) => (
            <button key={name} type="button" title={iconName(name)} aria-label={iconName(name)} aria-pressed={name === value} onClick={() => { onChange(name); setOpen(false); }} className={`grid h-[44px] place-items-center rounded-[8px] ${name === value ? "bg-[#2A3CE8] text-white" : "text-[#14161c] hover:bg-[#eceef4]"}`} dangerouslySetInnerHTML={svgIcon(name)} />
          ))}
        </div>
      )}
    </div>
  );
}

export const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Days({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const on = new Set(value ? value.split(",").map(Number) : [0, 1, 2, 3, 4, 5, 6]);
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 text-[15px] font-medium text-[#3c4150]">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {t(DAY).map((d, i) => (
          <button key={d} type="button" aria-pressed={on.has(i)} onClick={() => { const next = new Set(on); if (next.has(i)) next.delete(i); else next.add(i); onChange([...next].sort().join(",") || String(i)); }} className={`h-[42px] rounded-full px-3 text-[15px] font-semibold ${on.has(i) ? "bg-[#14183A] text-white" : "border border-[#c9ccd6] bg-white text-[#3c4150]"}`}>{d}</button>
        ))}
      </div>
    </div>
  );
}

/** Things in a list: open one to change it, move it, copy it or remove it. */
function List({ field, value, onChange, tools, look, root }: { field: Extract<Field, { t: "list" }>; value: Data[]; onChange: (v: Data[]) => void; tools: Tools; look?: string; root: Data }) {
  const [open, setOpen] = useState<number | null>(null);
  const single = field.fields.length === 1 && field.fields[0].k === "";
  return (
    <div>
      <p className="mb-2 text-[17px] font-semibold text-[#14161c]">{field.label}</p>
      <ul className="overflow-hidden rounded-[12px] border border-[#dcdfe7] bg-white">
        {value.map((x, i) => {
          const name = plain(x[field.name]) || plain(x.t) || `${field.one} ${i + 1}`;
          const img = single ? (x as Img) : (x.img as Img | undefined);
          const src = thumb(img, 100);
          return (
            <li key={i} className="border-b border-[#e4e6ec] last:border-0">
              <div className="flex items-center">
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-[52px] min-w-0 flex-1 items-center gap-2.5 py-1.5 ps-3 text-start text-[16px] text-[#14161c]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {src && <img src={src} alt="" className="h-[36px] w-[46px] shrink-0 rounded-[6px] object-cover" />}
                  <span className="truncate">{name}</span>
                  <ChevronDown size={17} aria-hidden className={`ms-auto shrink-0 text-[#5b6070] transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                <button type="button" aria-label={t("Move {name} up", { name })} disabled={!i} className={ICONB} onClick={() => { onChange(shift(value, i, "up")); setOpen(null); }}><ArrowUp size={18} /></button>
                <button type="button" aria-label={t("Move {name} down", { name })} disabled={i === value.length - 1} className={ICONB} onClick={() => { onChange(shift(value, i, "down")); setOpen(null); }}><ArrowDown size={18} /></button>
              </div>
              {open === i && (
                <div className="space-y-4 border-t border-[#e4e6ec] bg-[#fafbfc] p-3.5">
                  {single ? <PhotoField label={field.one} value={x as Img} tools={tools} onChange={(v) => onChange(value.map((o, k) => (k === i ? v : o)))} /> : <Form fields={field.fields} data={x} root={root} look={look} tools={tools} onChange={(k, v) => onChange(value.map((o, n) => (n === i ? { ...o, [k]: v } : o)))} />}
                  <div className="flex gap-2 pt-1">
                    <button type="button" className={QUIET} onClick={() => { onChange(shift(value, i, "copy")); setOpen(i + 1); }}><Copy size={16} aria-hidden />{" "}{t("Copy")}</button>
                    <button type="button" className={`${QUIET} !text-[#b3261e]`} onClick={() => { onChange(shift(value, i, "delete")); setOpen(null); }}><Trash2 size={16} aria-hidden />{" "}{t("Delete")}</button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {value.length < (field.max ?? 24) && (
        <button type="button" className={`${QUIET} mt-2 w-full`} onClick={() => { onChange([...value, JSON.parse(JSON.stringify(field.blank)) as Data]); setOpen(value.length); }}>
          <Plus size={18} aria-hidden />{" "}{t(/^[aeiou]/i.test(field.one) ? "Add an {one}" : "Add a {one}", { one: field.one.toLowerCase() })}
        </button>
      )}
      {field.hint && <p className="mt-1.5 text-[14px] text-[#5b6070]">{field.hint}</p>}
    </div>
  );
}

/** Draws all fields of a section, a card or an item. `look` hides what this look does not use. */
export function Form({ fields, data, onChange, tools, look, root }: { fields: Field[]; data: Data; onChange: (key: string, value: unknown) => void; tools: Tools; look?: string; root?: Data }) {
  return (
    <div className="space-y-5">
      {fields.filter((f) => !f.only || !look || f.only.includes(look)).map((f) => {
        const value = data[f.k];
        const set = (v: unknown) => onChange(f.k, v);
        switch (f.t) {
          case "area": return <Text key={f.k} label={f.label} hint={f.hint} area value={value} onChange={set} />;
          case "code": return <Text key={f.k} label={f.label} hint={f.hint} area value={value} onChange={set} />;
          case "num": return <Num key={f.k} label={f.label} hint={f.hint} min={f.min} value={value} onChange={set} />;
          case "toggle": return <Toggle key={f.k} label={f.label} hint={f.hint} on={f.k === "each" ? value !== false : !!value} onChange={set} />;
          case "select": return <Pick key={f.k} label={f.label} hint={f.hint} value={String(value ?? f.options[0][0])} options={f.options} onChange={set} />;
          case "cat": return <Pick key={f.k} label={f.label} value={String(value ?? "")} options={[["", t("Everything")], ...tools.site.cats.map((c): [string, string] => [c, c])]} onChange={(v) => set(v || undefined)} />;
          case "photo": return <PhotoField key={f.k} label={f.label} value={value as Img | undefined} onChange={set} tools={tools} />;
          case "icon": return <IconField key={f.k} label={f.label} value={String(value ?? "")} onChange={set} />;
          case "link": return typeof value === "string" || f.k === "to" ? <Target key={f.k} label={f.label} site={tools.site} value={String(value ?? "book")} onChange={set} /> : <LinkField key={f.k} label={f.label} value={value as Link | undefined} onChange={set} site={tools.site} />;
          case "datetime": return <Text key={f.k} label={f.label} hint={f.hint} type="datetime-local" value={String(value ?? "").slice(0, 16)} onChange={set} />;
          case "days": return <Days key={f.k} label={f.label} value={String(value ?? "")} onChange={set} />;
          case "lines": return <Text key={f.k} label={f.label} hint={f.hint} area value={((value ?? []) as string[]).join("\n")} onChange={(v) => set(v.split("\n"))} />;
          case "prices": {
            const terms = ((root ?? data)[f.terms] ?? []) as string[];
            const list = (value ?? []) as number[];
            return <div key={f.k} className="grid grid-cols-2 gap-3">{(terms.length ? terms : [t("Price")]).map((term, i) => <Num key={i} label={term || t("Price")} min={0} value={list[i]} onChange={(n) => set((terms.length ? terms : [""]).map((_, k) => (k === i ? (n ?? 0) : (list[k] ?? 0))))} />)}</div>;
          }
          case "list": return <List key={f.k} field={f} value={(value ?? []) as Data[]} onChange={set} tools={tools} look={look} root={root ?? data} />;
          default: return <Text key={f.k} label={f.label} hint={f.hint} value={value} onChange={set} />;
        }
      })}
    </div>
  );
}
