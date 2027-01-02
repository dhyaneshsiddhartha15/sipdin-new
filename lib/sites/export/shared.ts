/** Things both downloads need: the finished text, the photos and the fonts. */

import { fontFiles } from "../fonts";
import { schema, sheets, type Sheet } from "../page";
import type { Img, Site } from "../types";
import { isArabic } from "../words";
import { esc, plain, slugify } from "../util";
import { file, type Entry } from "./zip";

export type Upload = { id: string; blob: Blob };
export type Progress = (done: number, all: number, what: string) => void;

export const SAMPLE_WORDS = /customer's own words|^Customer name|كلمات عميلك نفسه|^اسم العميل/i;

/** What may not go online: reviews nobody wrote, and empty places. */
export function finished(site: Site): Site {
  const copy = JSON.parse(JSON.stringify(site)) as Site;
  for (const page of copy.pages) {
    page.sections = page.sections.filter((s) => {
      if (s.hide) return false;
      if (s.type === "quotes") s.d.items = (s.d.items ?? []).filter((x: { t: string }) => plain(x.t) && !SAMPLE_WORDS.test(plain(x.t)));
      if (s.type === "gallery") s.d.items = (s.d.items ?? []).filter((x: { img?: Img }) => x.img?.src);
      if (s.type === "logos") s.d.items = (s.d.items ?? []).filter((x: { img?: Img; t?: string }) => x.img?.src || (plain(x.t) && !/^(Partner name|اسم الشريك)$/.test(plain(x.t))));
      return !(["quotes", "gallery", "logos"].includes(s.type) && !s.d.items.length);
    });
  }
  return copy;
}

const SIZES = [500, 1100, 2000];
const KEEP: Record<string, string> = { "image/svg+xml": "svg", "image/png": "png", "image/gif": "gif" };

const canWebp = () => {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  return c.toDataURL("image/webp").startsWith("data:image/webp");
};

/** Collects every photo while the pages are drawn, then gets them all. */
export class Shots {
  private list = new Map<string, { src: string; size: number; name: string }>();
  private webp = typeof document === "undefined" || canWebp();
  constructor(private uploads: Map<string, Blob>, private base: string) {}

  img = (img: Img | undefined, width: number) => {
    if (!img?.src) return "";
    if (/^(https?:|data:)/.test(img.src)) return img.src;
    const own = img.src.startsWith("up:");
    const id = img.src.replace(/^(u|up):/, "");
    const kept = own ? KEEP[this.uploads.get(id)?.type ?? ""] : undefined;
    const size = kept ? 0 : (SIZES.find((s) => width <= s * 1.15) ?? 2000);
    const key = `${img.src}@${size}`;
    let hit = this.list.get(key);
    if (!hit) {
      hit = { src: img.src, size, name: `${slugify(img.alt || "photo").slice(0, 40)}-${id.slice(-4)}${size ? `-${size}` : ""}.${kept ?? (own && !this.webp ? "jpg" : "webp")}` };
      this.list.set(key, hit);
    }
    return `${this.base}${hit.name}`;
  };

  async files(folder: string, step: Progress): Promise<{ files: Entry[]; missing: number }> {
    const all = [...this.list.values()];
    const files: Entry[] = [];
    let missing = 0;
    let done = 0;
    const next = async () => {
      for (let job = all.shift(); job; job = all.shift()) {
        const data = await this.load(job).catch(() => null);
        if (data) files.push({ path: folder + job.name, data });
        else missing++;
        step(++done, this.list.size, "photos");
      }
    };
    await Promise.all([1, 2, 3, 4, 5].map(next));
    return { files, missing };
  }

  private async load({ src, size }: { src: string; size: number }) {
    if (src.startsWith("u:")) {
      const answer = await fetch(`https://images.unsplash.com/photo-${src.slice(2)}?fm=webp&q=74&fit=crop&w=${size}`);
      if (!answer.ok) throw new Error(String(answer.status));
      return new Uint8Array(await answer.arrayBuffer());
    }
    const blob = this.uploads.get(src.slice(3));
    if (!blob) throw new Error("gone");
    if (!size) return new Uint8Array(await blob.arrayBuffer());
    return new Uint8Array(await (await shrink(blob, size, this.webp ? "image/webp" : "image/jpeg")).arrayBuffer());
  }
}

export async function shrink(blob: Blob, width: number, type: string): Promise<Blob> {
  const bitmap = await createImageBitmap(blob, { imageOrientation: "from-image" });
  const scale = Math.min(1, width / bitmap.width, (width * 1.4) / bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("photo"))), type, 0.82));
}

export async function fonts(site: Site, folder: string): Promise<Entry[]> {
  return Promise.all(
    [...fontFiles(site.theme.font, isArabic(site)).map((f) => `${f}.woff2`), "LICENSES.txt"].map(async (name) => {
      const answer = await fetch(`/fonts/sites/${name}`);
      if (!answer.ok) throw new Error("The letters could not be loaded. Please check your connection and try again.");
      return { path: folder + name, data: new Uint8Array(await answer.arrayBuffer()) };
    }),
  );
}

/** A small icon for the browser tab: the first letter on the main colour. */
export function favicon(site: Site, on: string) {
  const letter = [...plain(site.biz.name)][0]?.toUpperCase() ?? "S";
  return file("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${site.theme.accent}"/><text x="32" y="44" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="36" fill="${on}">${esc(letter)}</text></svg>`);
}

const GA = /^G-[A-Z0-9]{4,14}$/i;
const PIXEL = /^\d{10,20}$/;

export function trackers(site: Site) {
  const { ga, pixel } = site.fx;
  return `${GA.test(ga.trim()) ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga.trim()}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${ga.trim()}");</script>` : ""}${PIXEL.test(pixel.trim()) ? `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","${pixel.trim()}");fbq("track","PageView");</script>` : ""}`;
}

export const folderName = (site: Site) => slugify(plain(site.biz.name)).replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "").slice(0, 40) || "my-website";

export { schema, sheets, type Sheet };
