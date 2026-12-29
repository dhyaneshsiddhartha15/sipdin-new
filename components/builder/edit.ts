/** Reading and changing one place in a website. `at` says where: a section's id, @item:ID, @post:ID, @biz, @words or @fx. */

import { icon } from "@/lib/sites/icons";
import type { Img, Section, Site } from "@/lib/sites/types";
import { getAt, setAt } from "@/lib/sites/util";
import { photos } from "./store";

function root(site: Site, at: string): string | null {
  if (at === "@biz" || at === "@words" || at === "@fx" || at === "@theme") return at.slice(1);
  if (at.startsWith("@item:")) {
    const i = site.items.findIndex((x) => x.id === at.slice(6));
    return i < 0 ? null : `items.${i}`;
  }
  if (at.startsWith("@post:")) {
    const i = site.posts.findIndex((x) => x.id === at.slice(6));
    return i < 0 ? null : `posts.${i}`;
  }
  for (let p = 0; p < site.pages.length; p++) {
    const i = site.pages[p].sections.findIndex((s) => s.id === at);
    if (i >= 0) return `pages.${p}.sections.${i}.d`;
  }
  return null;
}

export const read = (site: Site, at: string, path = ""): unknown => {
  const base = root(site, at);
  return base == null ? undefined : getAt(site, path ? `${base}.${path}` : base);
};

export function write(site: Site, at: string, path: string, value: unknown): Site {
  const base = root(site, at);
  return base == null ? site : setAt(site, path ? `${base}.${path}` : base, value);
}

export function findSection(site: Site, id: string): { page: number; index: number; section: Section } | null {
  for (let page = 0; page < site.pages.length; page++) {
    const index = site.pages[page].sections.findIndex((s) => s.id === id);
    if (index >= 0) return { page, index, section: site.pages[page].sections[index] };
  }
  return null;
}

/** Moves, copies or removes one thing in a list. */
export function shift<T>(list: T[], index: number, op: "back" | "next" | "copy" | "delete" | "up" | "down", copy: (x: T) => T = (x) => JSON.parse(JSON.stringify(x)) as T): T[] {
  const out = [...list];
  if (op === "delete") out.splice(index, 1);
  else if (op === "copy") out.splice(index + 1, 0, copy(list[index]));
  else {
    const to = op === "back" || op === "up" ? index - 1 : index + 1;
    if (to < 0 || to >= list.length) return list;
    [out[index], out[to]] = [out[to], out[index]];
  }
  return out;
}

const NOTHING = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -150 800 600" preserveAspectRatio="xMidYMid slice"><rect x="-200" y="-150" width="800" height="600" fill="#dfe4ee"/><g fill="none" stroke="#5b6680" stroke-width="5"><rect x="150" y="100" width="100" height="76" rx="10"/><circle cx="180" cy="128" r="9"/><path d="m152 168 30-26 22 18 24-28 22 24"/></g><text x="200" y="212" text-anchor="middle" font-family="system-ui" font-size="18" fill="#5b6680">Tap to add a photo</text></svg>')}`;

/** Where a photo is while someone edits. Uploaded photos get their address inside the preview. */
export const framePhoto = (img: Img | undefined, width: number) =>
  !img?.src ? NOTHING : img.src.startsWith("up:") ? "data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" : img.src.startsWith("u:") ? `https://images.unsplash.com/photo-${img.src.slice(2)}?auto=format&fit=crop&q=70&w=${Math.min(2000, Math.round(width * 1.15))}` : img.src;

/** Where a photo is on the builder's own screen. */
export const thumb = (img: Img | undefined, width = 200) => (!img?.src ? "" : img.src.startsWith("up:") ? (photos.get(img.src.slice(3))?.url ?? "") : framePhoto(img, width));

export const svgIcon = (name: string, size = 22) => ({ __html: icon(name, size) });

/** Bold and line breaks become plain text in a normal field. */
export const toField = (value: unknown) => String(value ?? "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
