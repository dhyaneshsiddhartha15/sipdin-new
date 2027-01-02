"use client";

/** Websites and uploaded photos are kept on this device, in the browser's own database. They leave it only when somebody sends us a website (server.ts). */

import { t } from "#i18n";
import type { Site } from "@/lib/sites/types";

export type Saved = { id: string; name: string; design: string; when: number; site: Site };

const open = () =>
  new Promise<IDBDatabase>((ok, no) => {
    const ask = indexedDB.open("sidpin-websites", 1);
    ask.onupgradeneeded = () => {
      ask.result.createObjectStore("sites", { keyPath: "id" });
      ask.result.createObjectStore("photos", { keyPath: "id" });
    };
    ask.onsuccess = () => ok(ask.result);
    ask.onerror = () => no(ask.error);
  });

async function run<T>(name: "sites" | "photos", mode: IDBTransactionMode, job: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((ok, no) => {
      const deal = db.transaction(name, mode);
      const ask = job(deal.objectStore(name));
      deal.oncomplete = () => ok(ask.result);
      deal.onerror = deal.onabort = () => no(deal.error);
    });
  } finally {
    db.close();
  }
}

export const saveSite = (s: Saved) => run("sites", "readwrite", (t) => t.put(s));
export const loadSite = (id: string) => run<Saved | undefined>("sites", "readonly", (t) => t.get(id));
export const dropSite = (id: string) => run("sites", "readwrite", (t) => t.delete(id));
export const allSites = async () => ((await run<Saved[]>("sites", "readonly", (t) => t.getAll())) ?? []).sort((a, b) => b.when - a.when);

/* ---------- Photos ---------- */

type Photo = { id: string; blob: Blob };

/** Photos that are open now, with an address for showing them on this page. */
export const photos = new Map<string, { blob: Blob; url: string }>();

const show = ({ id, blob }: Photo) => {
  if (!photos.has(id)) photos.set(id, { blob, url: URL.createObjectURL(blob) });
};

export async function loadPhotos(ids: string[]) {
  for (const id of ids) {
    if (photos.has(id)) continue;
    const hit = await run<Photo | undefined>("photos", "readonly", (t) => t.get(id)).catch(() => undefined);
    if (hit) show(hit);
  }
}

export async function addPhoto(blob: Blob, id = Math.random().toString(36).slice(2, 11)) {
  show({ id, blob });
  await run("photos", "readwrite", (t) => t.put({ id, blob })).catch(() => {});
  return id;
}

/** All uploaded photos a website uses. */
export const usedPhotos = (site: Site) => [...new Set([...JSON.stringify(site).matchAll(/"up:([a-z0-9]+)"/g)].map((m) => m[1]))];

/** Makes a big phone photo small enough for a website. Logos and drawings stay as they are. */
export async function prepare(file: File): Promise<Blob> {
  if (file.type === "image/svg+xml" || file.type === "image/gif" || (file.type === "image/png" && file.size < 600_000)) return file;
  const { shrink } = await import("@/lib/sites/export/shared");
  const probe = document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");
  return shrink(file, 2200, probe ? "image/webp" : "image/jpeg");
}

/* ---------- A website as one file ---------- */

const toText = (blob: Blob) =>
  new Promise<string>((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result));
    r.onerror = () => no(r.error);
    r.readAsDataURL(blob);
  });

export const base64 = async (blob: Blob) => { const text = await toText(blob); return text.slice(text.indexOf(",") + 1); };

/** `width` makes big photos smaller, for sending. */
export async function pack(site: Site, width = 0) {
  const { shrink } = await import("@/lib/sites/export/shared");
  const ids = usedPhotos(site);
  await loadPhotos(ids);
  const list: Record<string, string> = {};
  for (const id of ids) {
    const hit = photos.get(id);
    if (hit) list[id] = await toText(width && /jpeg|webp/.test(hit.blob.type) ? await shrink(hit.blob, width, hit.blob.type).catch(() => hit.blob) : hit.blob);
  }
  return JSON.stringify({ sidpinWebsite: 1, site, photos: list });
}

export async function unpack(text: string): Promise<Site> {
  const data = JSON.parse(text) as { sidpinWebsite?: number; site?: Site; photos?: Record<string, string> };
  if (!data.sidpinWebsite || !data.site || !Array.isArray(data.site.pages) || !data.site.theme || !data.site.biz) throw new Error(t("This file is not a website from this builder."));
  for (const [id, address] of Object.entries(data.photos ?? {})) {
    if (!/^data:image\//.test(address) || !/^[a-z0-9]+$/.test(id)) continue;
    await addPhoto(await (await fetch(address)).blob(), id);
  }
  return data.site;
}
