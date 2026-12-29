"use client";

/**
 * A paid website opens its downloads. After a payment on Razorpay the server says so (server.ts).
 * For every other case Sidpin Digital makes a code for one website number, and this page only checks it.
 * The key that makes codes is not on this website and not in this code.
 */

import { paidFor, type Money } from "./server";

const KEY = {"kty":"EC","crv":"P-256","x":"NZYkowuxCbyirhVvTZ3Sgg1y_13G3YEnnzwYng94hp0","y":"-SJW1uPgVrQ4rn86-PT8-BvEFQeiB-5UNUuBQZIKCo8"};
const KEEP = "sidpin-website-codes";
/** Kept instead of a code: the payment page was opened, or Razorpay said that it is paid. */
const ASKED = "asked";
const PAID = "paid";

const bytes = (text: string) => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

export async function codeFits(code: string, site: string): Promise<boolean> {
  try {
    const sign = bytes(code.trim().replace(/^SD-/i, "").replace(/\s+/g, ""));
    if (sign.length !== 64) return false;
    const key = await crypto.subtle.importKey("jwk", { ...KEY, ext: true }, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    for (const what of [site, "team"]) if (await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, sign, new TextEncoder().encode(`sidpin-website:${what}`))) return true;
  } catch {}
  return false;
}

const all = (): Record<string, string> => {
  try {
    return JSON.parse(localStorage.getItem(KEEP) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
};

export function keepCode(site: string, code: string) {
  try {
    localStorage.setItem(KEEP, JSON.stringify({ ...all(), [site]: code }));
  } catch {}
}

/** The payment page of this website is being opened. Nothing is overwritten that already opens it. */
export const markAsked = (site: string) => { if (!all()[site]) keepCode(site, ASKED); };
export const wasAsked = (site: string) => all()[site] === ASKED;

export type Lock = { open: boolean; money: Money | null };

/** Is this website open for downloads? `look` asks the server even when nothing was started on this device. */
export async function openLock(site: string, look = false): Promise<Lock & { offline?: boolean; now?: boolean }> {
  const kept = all();
  for (const code of new Set([kept[site], ...Object.values(kept)])) if (code && code !== ASKED && code !== PAID && (await codeFits(code, site))) return { open: true, money: null };
  if (!look && kept[site] !== ASKED && kept[site] !== PAID) return { open: false, money: null };
  const money = await paidFor(site);
  if (money === "offline") return { open: kept[site] === PAID, money: null, offline: true };
  if (money) keepCode(site, PAID);
  return { open: !!money, money, now: !!money && kept[site] !== PAID };
}
