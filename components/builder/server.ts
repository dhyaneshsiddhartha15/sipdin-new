"use client";

/**
 * The Sidpin CRM server (sidpin.com) takes the payment for a website and receives finished websites.
 * No key and no password is in this code: Razorpay is asked by that server, not by this page.
 */

import { t } from "#i18n";
import type { Site } from "@/lib/sites/types";
import { plain } from "@/lib/sites/util";
import { base64, pack } from "./store";

const SERVER = `${process.env.NEXT_PUBLIC_SIDPIN_CRM ?? "https://sidpin.com"}/api/public?builder=1`;

type Answer<T> = ({ ok: true } & T) | { ok: false; error?: string; message?: string };

/** One question to the server. A lost connection is tried once more. */
async function ask<T>(body: object, again = true): Promise<Answer<T>> {
  try {
    const answer = await fetch(SERVER, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    return (await answer.json()) as Answer<T>;
  } catch {
    if (!again) return { ok: false, error: "offline" };
    await new Promise((ok) => setTimeout(ok, 900));
    return ask<T>(body, false);
  }
}

/** The server sleeps when nobody needs it. Waking it when the window opens saves people a wait after they press Pay. */
export const wake = () => { fetch(SERVER).catch(() => {}); };

/* ---------- Payment ---------- */

export type What = "own" | "full";
export type Money = { what: What; amount: number };

/** What was paid for this website: nothing (null), or the money. "offline" when nobody could be asked. */
export async function paidFor(site: string): Promise<Money | null | "offline"> {
  const answer = await ask<{ paid: boolean; what?: What; amount?: number }>({ do: "check", site });
  if (!answer.ok) return "offline";
  return answer.paid ? { what: answer.what ?? "own", amount: answer.amount ?? 0 } : null;
}

/** The Razorpay page for one website. `price` is the price shown here: the server charges nothing when it knows another one. */
export async function payPage(site: Site, what: What, price: number): Promise<{ url: string } | "paid" | "off"> {
  const answer = await ask<{ url?: string; paid?: boolean }>({ do: "pay", site: site.id, what, price, business: plain(site.biz.name) });
  if (!answer.ok) return "off";
  return answer.paid ? "paid" : answer.url && /^https:\/\//.test(answer.url) ? { url: answer.url } : "off";
}

/* ---------- Sending a website to us ---------- */

const PIECE = 2_250_000;
const MOST = 6;

async function squeeze(text: string): Promise<{ data: Blob; gz: boolean }> {
  const plainText = new Blob([text]);
  if (typeof CompressionStream === "undefined") return { data: plainText, gz: false };
  return { data: await new Response(plainText.stream().pipeThrough(new CompressionStream("gzip"))).blob(), gz: true };
}

/** Sends the whole website with its photos, in pieces. Gives back the link that opens it here. */
export async function sendSite(site: Site, who: { name: string; phone: string; want: string }, step: (done: number, all: number) => void): Promise<string | null> {
  let file = await squeeze(await pack(site));
  if (file.data.size > PIECE * MOST) file = await squeeze(await pack(site, 1600));
  const all = Math.ceil(file.data.size / PIECE);
  if (all > MOST) return null;
  const start = await ask<{ id: string; key: string }>({ do: "start", site: site.id, business: plain(site.biz.name), ...who, gz: file.gz, parts: all });
  if (!start.ok) return null;
  const { id, key } = start;
  for (let n = 0; n < all; n++) {
    step(n, all);
    const sent = await ask({ do: "part", id, key, n, data: await base64(file.data.slice(n * PIECE, (n + 1) * PIECE)) });
    if (!sent.ok) return null;
  }
  const end = await ask<{ link: string }>({ do: "finish", id, key });
  return end.ok ? end.link : null;
}

/** Opens a website somebody sent to us. `ref` is the part after #open= in the link. */
export async function getSent(ref: string): Promise<{ text: string; at: number }> {
  const [id, key] = ref.split(".");
  const pieces: Blob[] = [];
  let gz = false;
  let at = 0;
  for (let n = 0, all = 1; n < all; n++) {
    const got = await ask<{ data: string; parts: number; gz: boolean; at: string }>({ do: "open", id, key, n });
    if (!got.ok) throw new Error(got.message ?? t("This website could not be loaded. Check your internet and open the link again."));
    all = got.parts;
    gz = got.gz;
    at = Date.parse(got.at);
    pieces.push(await (await fetch(`data:application/octet-stream;base64,${got.data}`)).blob());
  }
  const whole = new Blob(pieces);
  return { text: await (gz ? new Response(whole.stream().pipeThrough(new DecompressionStream("gzip"))) : new Response(whole)).text(), at };
}
