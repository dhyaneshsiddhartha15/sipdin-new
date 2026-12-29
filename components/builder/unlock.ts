"use client";

/**
 * A paid website opens its downloads with a code. Sidpin Digital makes the code for one website number,
 * and this page only checks it. The key that makes codes is not on this website and not in this code.
 */

const KEY = {"kty":"EC","crv":"P-256","x":"NZYkowuxCbyirhVvTZ3Sgg1y_13G3YEnnzwYng94hp0","y":"-SJW1uPgVrQ4rn86-PT8-BvEFQeiB-5UNUuBQZIKCo8"};
const KEEP = "sidpin-website-codes";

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

/** Paid with Razorpay on this website: the server checked it. The payment number is kept, and checked again next time. */
export async function isOpen(site: string): Promise<boolean> {
  const kept = all();
  for (const code of [kept[site], ...Object.values(kept)]) {
    if (!code) continue;
    if (/^pay_/.test(code)) {
      if (code === kept[site] && (await checkPayment(site, code))) return true;
    } else if (await codeFits(code, site)) return true;
  }
  return false;
}

export async function checkPayment(site: string, payment: string, more: { order?: string; signature?: string } = {}) {
  try {
    const answer = await fetch("/api/website-payment", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ do: "check", site, payment, ...more }) });
    return answer.ok && ((await answer.json()) as { ok?: boolean }).ok === true;
  } catch {
    return false;
  }
}

type Checkout = { open: () => void; on: (what: string, then: () => void) => void };

/** Opens Razorpay on this page. Works only when the keys are set on the server. */
export async function payHere(site: string, name: string): Promise<"paid" | "closed" | "off"> {
  const answer = await fetch("/api/website-payment", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ do: "order", site }) }).catch(() => null);
  if (!answer?.ok) return "off";
  const order = (await answer.json()) as { key: string; id: string; amount: number };
  const here = window as unknown as { Razorpay?: new (o: object) => Checkout };
  if (!here.Razorpay) {
    await new Promise<void>((ok, no) => {
      const s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = () => ok();
      s.onerror = () => no(new Error("Razorpay"));
      document.head.append(s);
    });
  }
  return new Promise((done) => {
    new here.Razorpay!({
      key: order.key,
      order_id: order.id,
      amount: order.amount,
      currency: "INR",
      name: "Sidpin Digital",
      description: `Website: ${name}`.slice(0, 200),
      theme: { color: "#2A3CE8" },
      handler: async (r: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
        const fine = await checkPayment(site, r.razorpay_payment_id, { order: r.razorpay_order_id, signature: r.razorpay_signature });
        if (fine) keepCode(site, r.razorpay_payment_id);
        done(fine ? "paid" : "off");
      },
      modal: { ondismiss: () => done("closed") },
    }).open();
  });
}
